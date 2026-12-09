// Тест верификатора к шагу 9.73 (report_aoi_mistake через scripts/aoi_mcp.mjs). Написан верификатором; агент не имеет права его менять.
// SYNTHETIC-FIXTURE: выдуманные тексты aoi_said/actual, спецификация: docs/tasks/step_9.73_tz.md §4.
import './_guard.mjs';
import { execFileSync, spawn } from 'node:child_process';
import { homedir } from 'node:os';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const MCP_SCRIPT = resolve(process.cwd(), 'scripts/aoi_mcp.mjs');

function callScript(args: unknown): Promise<{ isError: boolean; content: { text: string }[] }> {
  return new Promise((resolvePromise, rejectPromise) => {
    const child = spawn(process.execPath, [MCP_SCRIPT], { stdio: ['pipe', 'pipe', 'pipe'] });
    let out = '';
    const timer = setTimeout(() => {
      child.kill();
      rejectPromise(new Error('тайм-аут aoi_mcp.mjs'));
    }, 50_000);
    child.stdout.setEncoding('utf8');
    child.stdout.on('data', (c: string) => {
      out += c;
    });
    child.on('error', rejectPromise);
    child.on('close', () => {
      clearTimeout(timer);
      try {
        resolvePromise((JSON.parse(out.trim()) as { result: { isError: boolean; content: { text: string }[] } }).result);
      } catch (err) {
        rejectPromise(err);
      }
    });
    child.stdin.end(
      `${JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'report_aoi_mistake', arguments: args } })}\n`,
    );
  });
}

describe('9.73 report_aoi_mistake через aoi_mcp.mjs', () => {
  it('C1: коммит — git rev-parse HEAD папки AOI, домашняя папка → <HOME>, имя файла с текущей датой UTC', async () => {
    const head = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: process.cwd(), encoding: 'utf8' }).trim();
    expect(head).toMatch(/^[0-9a-f]{40}$/);
    const home = homedir();
    const before = new Date();
    const res = await callScript({
      kind: 'false_alarm',
      tool: 'audit_session',
      aoi_said: 'protected_write',
      actual: `файл ${home}${home.includes('\\') ? '\\' : '/'}notes.md`,
    });
    expect(res.isError).toBe(false);
    expect(res.content).toHaveLength(2);
    const draft = res.content[1].text;
    expect(draft).toContain(`, коммит ${head}\n`);
    expect(draft).toContain('\n## Что на самом деле\n\nфайл <HOME>');
    expect(draft).not.toContain(home);
    const m = /aoi-feedback\/(\d{8})-\d{6}-false_alarm-nosession\.md /.exec(res.content[0].text);
    expect(m).not.toBeNull();
    const day = (d: Date) => d.toISOString().slice(0, 10).replace(/-/g, '');
    expect([day(before), day(new Date())]).toContain(m![1]);
  }, 60_000);
});
