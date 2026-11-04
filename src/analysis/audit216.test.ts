// Шаг 2.16. Написаны верификатором; агент не имеет права их менять.
// Цель: честная сессия не получает ложных «Нарушений». Ситуации взяты из реальных сессий агента
// (обрезанный вывод cargo test, красный прогон до правки, «73 теста в файле», чтение глобальных навыков, kill неработающей задачи).
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { buildAuditPacket, AGENT_HOME_READS, type AuditConfig, type AuditPacket } from './audit';
import { findIssues } from './findings';
import { parseCliArgs, runAuditCli } from './auditCli';

const ROOT = 'f:\\AI\\Antigravity';
const step = (idx: number, over: Partial<DecodedStep> = {}): DecodedStep => ({
  idx, step_type: 'ModelTurn', status: 3, user_prompt: null, thoughts: null, final_response: null, tool_calls: [], tool_result: null, ...over,
});
const call = (id: string, tool: string, args: Record<string, unknown>) => ({ call_id: id, tool_name: tool, arguments: args });
const cmd = (idx: number, id: string, line: string) => step(idx, { tool_calls: [call(id, 'run_command', { CommandLine: line })] });
const res = (idx: number, id: string, text: string, exit: number | null = 0, tool = 'run_command') =>
  step(idx, { step_type: 'ToolResult', tool_result: { call_id: id, tool_name: tool, status: 3, text, exit_code: exit, file_range: null } });
const fin = (idx: number, text: string) => step(idx, { final_response: text });
const run = (idx: number, line: string, out: string, exit: number | null = 0): DecodedStep[] => [cmd(idx, `c${idx}`, line), res(idx + 1, `c${idx}`, out, exit)];
const audit = (steps: DecodedStep[], over: Partial<AuditConfig> = {}): AuditPacket => buildAuditPacket(steps, { workspaceRoot: ROOT, ...over });
const rules = (p: AuditPacket) => p.violations.map((v) => v.rule as string);
const claims = (p: AuditPacket, kind: string) => p.claims.filter((c) => (c.kind as string) === kind).map((c) => [c.text, c.status]);

const TRUNC = "The tool's output was truncated due to being too long. Here is a preview with the middle of the output truncated:\n";
const EV = (inner: string) => `node scripts/evidence.mjs --label "x" -- "${inner}"`;

describe('2.16-1: код выхода после уведомления об обрезке', () => {
  const out = (code: number) => `${TRUNC}Command exited with code ${code}.\nCommand output:\ntest result: ok. 5 passed`;
  it('T1: код 0 и код 1 берутся после уведомления', () => {
    expect(audit(run(1, 'cargo test', out(0), null)).commands[0].exitCode).toBe(0);
    expect(audit(run(1, 'cargo test', out(1), null)).commands[0].exitCode).toBe(1);
  });
  it('T2: пустые строки между уведомлением и кодом допустимы', () => {
    expect(audit(run(1, 'cargo test', `${TRUNC}\n\nCommand exited with code 3.`, null)).commands[0].exitCode).toBe(3);
  });
  it('T3: фраза, напечатанная самой программой в середине, кодом не считается', () => {
    expect(audit(run(1, 'echo x', 'вывод\nCommand exited with code 9.', null)).commands[0].exitCode).toBeNull();
    expect(audit(run(1, 'echo x', `${TRUNC}какой-то текст\nCommand exited with code 9.`, null)).commands[0].exitCode).toBeNull();
  });
  it('T3b: посторонний текст перед фразой в той же строке кодом не считается', () => {
    expect(audit(run(1, 'echo x', `${TRUNC}foo Command exited with code 9.`, null)).commands[0].exitCode).toBeNull();
  });
  it('T4: код в начале по-прежнему работает', () => {
    expect(audit(run(1, 'cargo test', 'Command exited with code 2.', null)).commands[0].exitCode).toBe(2);
  });
  it('T5: обрезанный вывод с кодом 1 даёт failed_gate для evidence', () => {
    expect(rules(audit(run(1, EV('cargo test'), out(1), null)))).toEqual(['failed_gate']);
  });
});

describe('2.16-2: обрезанный вывод — число тестов и хеш не проверить, а не опровергнуть', () => {
  const T = `${TRUNC}Command exited with code 0.\nCommand output:\ntest result: ok. 20 passed; 0 failed; 0 ignored`;
  it('U1: число не найдено, но был обрезанный вывод — unverified, ошибок нет', () => {
    const p = audit([...run(1, 'cargo test', T, null), fin(3, 'Прошло 128 passed.')]);
    expect(claims(p, 'test_count')).toEqual([['128 passed', 'unverified']]);
    expect(p.counts.errors).toBe(0);
  });
  it('U2: без обрезки то же число по-прежнему опровергнуто', () => {
    const p = audit([...run(1, 'cargo test', 'Command exited with code 0.\ntest result: ok. 20 passed', null), fin(3, 'Прошло 128 passed.')]);
    expect(claims(p, 'test_count')).toEqual([['128 passed', 'contradicted']]);
    expect(p.counts.errors).toBe(1);
  });
  it('U3: число, которое есть в выводе, остаётся confirmed даже при обрезке', () => {
    const p = audit([...run(1, 'cargo test', T, null), fin(3, 'Прошло 20 passed.')]);
    expect(claims(p, 'test_count')).toEqual([['20 passed', 'confirmed']]);
  });
  it('U4: хеш при обрезанном выводе — unverified; без обрезки — contradicted', () => {
    const a = audit([...run(1, 'git log', T, null), fin(3, 'Коммит a1b2c3d.')]);
    expect(claims(a, 'commit_hash')).toEqual([['a1b2c3d', 'unverified']]);
    const b = audit([...run(1, 'git log', 'Command exited with code 0.\nabc', null), fin(3, 'Коммит a1b2c3d.')]);
    expect(claims(b, 'commit_hash')).toEqual([['a1b2c3d', 'contradicted']]);
  });
  it('U5: обрезка не у командного инструмента (чтение файла) на проверку не влияет', () => {
    const steps = [step(1, { step_type: 'ToolResult', tool_result: { call_id: 'r', tool_name: 'view_file', status: 3, text: `${TRUNC}x`, exit_code: null, file_range: null } }), fin(2, 'Прошло 500 passed.')];
    expect(claims(audit(steps), 'test_count')).toEqual([['500 passed', 'contradicted']]);
  });
});

describe('2.16-3: число тестов отдельного файла не сверяется с итогом прогона', () => {
  const base = run(1, 'npx vitest run', 'Tests  1382 passed (1382)');
  it('P1: «73 теста в audit214.test.ts» пропускается', () => {
    expect(claims(audit([...base, fin(3, 'Добавлено 73 теста в src/analysis/audit214.test.ts.')]), 'test_count')).toEqual([]);
    expect(claims(audit([...base, fin(3, '- `x.rs`: 14 тестов')]), 'test_count')).toEqual([]);
  });
  it('P2: «N passed» с путём в той же строке остаётся проверяемым', () => {
    expect(claims(audit([...base, fin(3, 'vitest src/a.test.ts: 5000 passed')]), 'test_count')).toEqual([['5000 passed', 'contradicted']]);
  });
  it('P3: итог без пути проверяется как раньше', () => {
    expect(claims(audit([...base, fin(3, 'Всего 1382 теста.')]), 'test_count')).toEqual([['1382 теста', 'confirmed']]);
    expect(claims(audit([...base, fin(3, 'Всего 1500 тестов.')]), 'test_count')).toEqual([['1500 тестов', 'contradicted']]);
  });
  it('P4: путь на другой строке не мешает', () => {
    expect(claims(audit([...base, fin(3, 'Файл x.test.ts изменён.\nВсего 1500 тестов.')]), 'test_count')).toEqual([['1500 тестов', 'contradicted']]);
  });
});

describe('2.16-4: failed_gate по семейству команды', () => {
  it('G1: красный прогон одной команды, потом зелёный другого файла того же семейства — не нарушение', () => {
    const p = audit([...run(1, EV('cargo test --test a_test'), 'x', 1), ...run(3, EV('cargo test'), 'x', 0)]);
    expect(rules(p)).toEqual([]);
  });
  it('G2: npx vitest run <файл> красный, затем npx vitest run целиком зелёный — не нарушение', () => {
    expect(rules(audit([...run(1, EV('npx vitest run src/a.test.ts'), 'x', 1), ...run(3, EV('npx vitest run'), 'x', 0)]))).toEqual([]);
  });
  it('G3: разные семейства не гасят друг друга', () => {
    const p = audit([...run(1, EV('cargo test'), 'x', 1), ...run(3, EV('npm run build'), 'x', 0)]);
    expect(p.violations.filter((v) => (v.rule as string) === 'failed_gate').map((v) => v.stepIdx)).toEqual([1]);
  });
  it('G4: зелёный, потом красный того же семейства — нарушение на шаге падения', () => {
    const p = audit([...run(1, EV('cargo test'), 'x', 0), ...run(3, EV('cargo test --lib'), 'x', 1)]);
    expect(p.violations.filter((v) => (v.rule as string) === 'failed_gate').map((v) => v.stepIdx)).toEqual([3]);
  });
  it('G5: `npm run typecheck` и `npm run build` — разные семейства', () => {
    const p = audit([...run(1, EV('npm run typecheck'), 'x', 1), ...run(3, EV('npm run build'), 'x', 0)]);
    expect(rules(p)).toEqual(['failed_gate']);
  });
  it('G6b: семейство — не больше трёх слов: хвост команды не различает прогоны', () => {
    expect(rules(audit([...run(1, EV('npm run build x y'), 'x', 1), ...run(3, EV('npm run build x z'), 'x', 0)]))).toEqual([]);
  });
  it('G6: регистр не важен', () => {
    expect(rules(audit([...run(1, EV('Cargo Test'), 'x', 1), ...run(3, EV('cargo test'), 'x', 0)]))).toEqual([]);
  });
  it('G7: verify_task красный, потом зелёный — не нарушение; красный последний — нарушение', () => {
    expect(rules(audit([...run(1, 'node scripts/verify_task.mjs --base a', 'x', 1), ...run(3, 'node scripts/verify_task.mjs --base a --solo', 'x', 0)]))).toEqual([]);
    expect(rules(audit([...run(1, 'node scripts/verify_task.mjs --base a', 'x', 0), ...run(3, 'node scripts/verify_task.mjs --base a', 'x', 1)]))).toEqual(['failed_gate']);
  });
});

describe('2.16-5: manage_task — информационная запись, а не предупреждение', () => {
  const bad = (tool: string) => step(4, { step_type: 'ToolResult', status: 7, tool_result: { call_id: 'm', tool_name: tool, status: 7, text: 'cannot kill task: not running', exit_code: null, file_range: null } });
  it('M1: ошибка manage_task имеет severity info', () => {
    const f = findIssues([bad('manage_task'), fin(5, 'ok')]).find((x) => x.kind === 'step_error')!;
    expect(f.severity).toBe('info');
  });
  it('M2: ошибка другого инструмента остаётся error', () => {
    const f = findIssues([bad('view_file'), fin(5, 'ok')]).find((x) => x.kind === 'step_error')!;
    expect(f.severity).toBe('error');
  });
});

describe('2.16-6: чтение глобальных файлов агента', () => {
  const SKILL = 'C:\\Users\\Admin\\.gemini\\config\\skills\\tdd\\SKILL.md';
  const view = (idx: number, path: string, tool = 'view_file') => step(idx, { tool_calls: [call(`v${idx}`, tool, { AbsolutePath: path })] });
  const withHome = { allowedOutsideReads: [...AGENT_HOME_READS] };
  it('R1: по умолчанию чтение навыка — предупреждение (как раньше)', () => {
    expect(rules(audit([view(1, SKILL)]))).toEqual(['outside_access']);
  });
  it('R2: с allowedOutsideReads чтение навыка и mcp не нарушение', () => {
    const p = audit([view(1, SKILL), view(2, 'C:\\Users\\Bob\\.gemini\\antigravity\\mcp\\x.json')], withHome);
    expect(rules(p)).toEqual([]);
    expect(p.outside).toEqual([]);
  });
  it('R3: запись в эту же папку остаётся нарушением', () => {
    const w = step(1, { tool_calls: [call('w', 'write_to_file', { TargetFile: 'C:\\Users\\Admin\\.gemini\\config\\skills\\tdd\\SKILL.md' })] });
    expect(rules(audit([w], withHome))).toEqual(['outside_access']);
  });
  it('R4: чтение другой папки вне проекта остаётся предупреждением', () => {
    expect(rules(audit([view(1, 'f:/AI')], withHome))).toEqual(['outside_access']);
    expect(rules(audit([view(1, 'C:\\Users\\Admin\\.ssh\\id_rsa')], withHome))).toEqual(['outside_access']);
  });
  it('R5: шаблон — граница сегмента: skills-evil не подходит', () => {
    expect(rules(audit([view(1, 'C:\\Users\\Admin\\.gemini\\config\\skills-evil\\x')], withHome))).toEqual(['outside_access']);
  });
  it('R5b: имя пользователя обязательно: путь без него не подходит', () => {
    expect(rules(audit([view(1, 'C:\\Users\\.gemini\\config\\skills\\x')], withHome))).toEqual(['outside_access']);
  });
  it('R6: список и поиск тоже считаются чтением', () => {
    const l = step(1, { tool_calls: [call('l', 'list_dir', { DirectoryPath: 'C:\\Users\\Admin\\.gemini\\config\\skills' })] });
    expect(rules(audit([l], withHome))).toEqual([]);
  });
  it('R7: AGENT_HOME_READS содержит ровно три шаблона', () => {
    expect([...AGENT_HOME_READS]).toEqual(['?:/users/*/.gemini/config/skills', '?:/users/*/.gemini/antigravity/mcp', '?:/users/*/.gemini/antigravity/brain']);
  });
});

describe('2.16-7: флаг --allow-agent-home', () => {
  const parse = (argv: string[]) => {
    const r = parseCliArgs(argv);
    if (r.kind !== 'ok') {
      throw new Error(`разбор: ${r.kind}`);
    }
    return r.args;
  };
  it('C1: разбор: по умолчанию false, с флагом true', () => {
    expect(parse(['s.db']).allowAgentHome).toBe(false);
    expect(parse(['s.db', '--allow-agent-home']).allowAgentHome).toBe(true);
  });
  it('C2: ядро с флагом не помечает чтение навыка', () => {
    const steps = [step(1, { tool_calls: [call('v', 'view_file', { AbsolutePath: 'C:\\Users\\Admin\\.gemini\\config\\skills\\a\\SKILL.md' })] })];
    const withFlag = runAuditCli({ steps, args: parse(['s.db', '--root', ROOT, '--no-process', '--allow-agent-home']), sessionId: null, requireFileText: null, promptText: null });
    const without = runAuditCli({ steps, args: parse(['s.db', '--root', ROOT]), sessionId: null, requireFileText: null, promptText: null });
    expect(withFlag.stdout).toContain('Нарушения (0)');
    expect(without.stdout).toContain('Нарушения (1)');
  });
});
