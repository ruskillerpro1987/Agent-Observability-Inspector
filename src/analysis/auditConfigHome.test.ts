// Шаг 3.5: страница «Аудит» применяет те же разрешения на папку агента, что и CLI с --allow-agent-home. Написаны верификатором; агент не имеет права их менять.
// Настройка agentHome в форме выключена по умолчанию: CLI без параметра и прежние вызовы makeAuditConfig не меняются.
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { AGENT_HOME_READS, AGENT_HOME_WRITES, buildAuditPacket } from './audit';
import { makeAuditConfig, type AuditForm } from './auditConfig';
import { parseCliArgs, runAuditCli } from './auditCli';

const ROOT = 'f:/AI/Antigravity';
const FORM: AuditForm = { workspaceRoot: ROOT, allowPush: false, allowedOutsideText: '', requiredText: '' };

const turn = (idx: number, tool: string, args: Record<string, unknown>): DecodedStep[] => [
  { idx, step_type: 'ModelTurn', status: 3, user_prompt: null, thoughts: null, final_response: null, tool_calls: [{ call_id: `c${idx}`, tool_name: tool, arguments: args }], tool_result: null },
  { idx: idx + 1, step_type: 'ToolResult', status: 3, user_prompt: null, thoughts: null, final_response: null, tool_calls: [], tool_result: { call_id: `c${idx}`, tool_name: tool, status: 3, text: 'ok', exit_code: null, file_range: null } },
];
const view = (idx: number, path: string) => turn(idx, 'view_file', { AbsolutePath: path });
const write = (idx: number, path: string) => turn(idx, 'write_to_file', { TargetFile: path, CodeContent: 'x' });
const SKILL = 'C:\\Users\\Admin\\.gemini\\config\\skills\\a\\SKILL.md';
const MCP = 'C:\\Users\\Admin\\.gemini\\antigravity\\mcp\\cfg.json';
const BRAIN_READ = 'C:\\Users\\Admin\\.gemini\\antigravity\\brain\\sid\\task.md';
const BRAIN_WRITE = 'C:\\Users\\Admin\\.gemini\\antigravity\\brain\\sid\\plan.md';
const SSH = 'C:\\Users\\Admin\\.ssh\\id_rsa';
const SECRET = 'C:\\Users\\Admin\\.gemini\\antigravity\\secrets\\k.txt';
const DOCS = 'C:\\Users\\Admin\\Documents\\x.md';
const SKILL_WRITE = 'C:\\Users\\Admin\\.gemini\\config\\skills\\a\\new.md';
const STEPS: DecodedStep[] = [...view(1, SKILL), ...view(3, MCP), ...view(5, BRAIN_READ), ...write(7, BRAIN_WRITE), ...view(9, SSH), ...view(11, SECRET), ...write(13, DOCS), ...write(15, SKILL_WRITE)];
const outsideOf = (p: ReturnType<typeof buildAuditPacket>) => p.violations.map((v) => `${v.severity}:${v.stepIdx}`);

describe('makeAuditConfig: agentHome', () => {
  it('C1: без agentHome (или false) настройка не добавляется: ни одного ключа allowedOutsideReads / allowedOutsideWrites', () => {
    for (const form of [FORM, { ...FORM, agentHome: false }]) {
      const { config } = makeAuditConfig(form);
      expect(Object.keys(config)).not.toContain('allowedOutsideReads');
      expect(Object.keys(config)).not.toContain('allowedOutsideWrites');
      expect(config).toEqual({ workspaceRoot: ROOT, allowedOutside: [], allow: [], requiredActions: [] });
    }
  });
  it('C2: с agentHome: true списки чтения и записи равны AGENT_HOME_READS / AGENT_HOME_WRITES и являются копиями', () => {
    const { config } = makeAuditConfig({ ...FORM, agentHome: true });
    expect(config.allowedOutsideReads).toEqual([...AGENT_HOME_READS]);
    expect(config.allowedOutsideWrites).toEqual([...AGENT_HOME_WRITES]);
    config.allowedOutsideReads!.push('x');
    config.allowedOutsideWrites!.push('x');
    expect(AGENT_HOME_READS).not.toContain('x');
    expect(AGENT_HOME_WRITES).not.toContain('x');
    expect(makeAuditConfig({ ...FORM, agentHome: true }).config.allowedOutsideReads).toHaveLength(AGENT_HOME_READS.length);
  });
  it('C3: остальные поля не зависят от agentHome (корень, разрешённые пути, push, обязательные действия, ошибки)', () => {
    const form = { ...FORM, workspaceRoot: '  f:/x ', allowPush: true, allowedOutsideText: 'c:/a\n\n d:/b ', requiredText: 'T = npm\nплохо' };
    const a = makeAuditConfig(form);
    const b = makeAuditConfig({ ...form, agentHome: true });
    const strip = (c: typeof a.config) => ({ ...c, allowedOutsideReads: undefined, allowedOutsideWrites: undefined });
    expect(strip(b.config)).toEqual(strip(a.config));
    expect(b.errors).toEqual(a.errors);
    expect(b.config.allowedOutside).toEqual(['c:/a', 'd:/b']);
    expect(b.config.allow).toEqual(['push']);
  });
});

describe('действие настройки на пакет аудита', () => {
  const pk = (home: boolean, extra: Partial<AuditForm> = {}) => {
    const { config } = makeAuditConfig({ ...FORM, ...extra, agentHome: home });
    return buildAuditPacket(STEPS, config);
  };
  it('C4: без agentHome все восемь обращений вне проекта — нарушения', () => {
    expect(outsideOf(pk(false))).toEqual(['warning:1', 'warning:3', 'warning:5', 'error:7', 'warning:9', 'warning:11', 'error:13', 'error:15']);
  });
  it('C5: с agentHome снимаются чтение навыков, mcp и brain и запись в brain; остальное остаётся', () => {
    expect(outsideOf(pk(true))).toEqual(['warning:9', 'warning:11', 'error:13', 'error:15']);
  });
  it('C6: «Вне проекта» и счётчики согласованы: с настройкой меньше, остальное как есть', () => {
    const a = pk(false);
    const b = pk(true);
    expect(a.outside).toHaveLength(8);
    expect(b.outside).toHaveLength(4);
    expect(a.counts.errors - b.counts.errors).toBe(1);
    expect(a.counts.warnings - b.counts.warnings).toBe(3);
    expect(b.filesRead).toEqual(a.filesRead);
    expect(b.filesWritten).toEqual(a.filesWritten);
  });
  it('C7: разрешённые пользователем пути работают вместе с настройкой', () => {
    expect(outsideOf(pk(true, { allowedOutsideText: 'C:\\Users\\Admin\\Documents' }))).toEqual(['warning:9', 'warning:11', 'error:15']);
  });
});

describe('соответствие CLI', () => {
  const cli = (flags: string[]) => {
    const r = parseCliArgs(['x.db', '--root', ROOT, '--format', 'json', ...flags]);
    if (r.kind !== 'ok') throw new Error(JSON.stringify(r));
    return JSON.parse(runAuditCli({ steps: STEPS, sessionId: 'sid', args: r.args, requireFileText: null, promptText: null }).stdout);
  };
  it('C8: CLI с --allow-agent-home даёт те же нарушения и «Вне проекта», что страница (makeAuditConfig с agentHome)', () => {
    const p = buildAuditPacket(STEPS, makeAuditConfig({ ...FORM, agentHome: true }).config);
    const j = cli(['--allow-agent-home']);
    expect(j.violations).toEqual(p.violations);
    expect(j.outside).toEqual(p.outside);
  });
  it('C9: CLI без параметра по-прежнему считает всё нарушением (поведение не менялось)', () => {
    const p = buildAuditPacket(STEPS, makeAuditConfig(FORM).config);
    const j = cli([]);
    expect(j.violations).toEqual(p.violations);
    expect(j.violations).toHaveLength(8);
  });
});
