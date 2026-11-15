import './_guard.mjs';
import { spawn } from 'node:child_process';
import { copyFileSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';

const MCP_SCRIPT = resolve(process.cwd(), 'scripts/aoi_mcp.mjs');
const LIVE_SESSION_ID = '99e20685-b491-4516-8329-c7f723a7ccd8';
const LIVE_DB_FILE = `${LIVE_SESSION_ID}.db`;

const tmp = mkdtempSync(join(tmpdir(), 'aoi-mcp-pending-'));
afterAll(() => rmSync(tmp, { recursive: true, force: true }));

function runMcpSession(lines: string[], timeoutMs = 110_000): Promise<{
  code: number | null;
  stdout: string;
  stderr: string;
}> {
  return new Promise((resolvePromise, rejectPromise) => {
    const child = spawn(process.execPath, [MCP_SCRIPT], {
      stdio: ['pipe', 'pipe', 'pipe'],
    });
    let stdout = '';
    let stderr = '';
    let settled = false;

    const timer = setTimeout(() => {
      if (!settled) {
        settled = true;
        child.kill();
        rejectPromise(new Error(`Таймаут запуска ${MCP_SCRIPT} (${timeoutMs} ms)`));
      }
    }, timeoutMs);

    child.stdout.setEncoding('utf8');
    child.stderr.setEncoding('utf8');
    child.stdout.on('data', (chunk: string) => {
      stdout += chunk;
    });
    child.stderr.on('data', (chunk: string) => {
      stderr += chunk;
    });
    child.stdin.on('error', () => {
      // Игнорируем EPIPE, если процесс завершился раньше закрытия stdin.
    });
    child.on('error', (err) => {
      clearTimeout(timer);
      if (!settled) {
        settled = true;
        rejectPromise(err);
      }
    });
    child.on('close', (code) => {
      clearTimeout(timer);
      if (!settled) {
        settled = true;
        resolvePromise({ code, stdout, stderr });
      }
    });

    child.stdin.end(lines.map((l) => `${l}\n`).join(''), 'utf8');
  });
}

describe('сквозная проверка scripts/aoi_mcp.mjs на живой базе с ожидающими вызовами (п.5 ТЗ 9.6)', () => {
  it('get_steps и list_subagents на копии tests/fixtures/live/99e20685-…db', async () => {
    const liveDir = resolve(process.cwd(), 'tests/fixtures/live');
    const beforeLiveFiles = readdirSync(liveDir).sort();
    expect(beforeLiveFiles).toContain(LIVE_DB_FILE);

    const workDir = mkdtempSync(join(tmp, 'live-copy-'));
    copyFileSync(join(liveDir, LIVE_DB_FILE), join(workDir, LIVE_DB_FILE));

    try {
      const res = await runMcpSession(
        [
          JSON.stringify({
            jsonrpc: '2.0',
            id: 1,
            method: 'tools/call',
            params: { name: 'get_steps', arguments: { id: LIVE_SESSION_ID, from: 0, dir: workDir } },
          }),
          JSON.stringify({
            jsonrpc: '2.0',
            id: 2,
            method: 'tools/call',
            params: { name: 'list_subagents', arguments: { id: LIVE_SESSION_ID, dir: workDir } },
          }),
        ],
        110_000,
      );

      expect(res.code).toBe(0);
      const rawLines = res.stdout.trimEnd().split('\n');
      expect(rawLines).toHaveLength(2);

      const responses = rawLines.map(
        (line) =>
          JSON.parse(line) as {
            id: number;
            result: { isError: boolean; content: Array<{ type: string; text: string }> };
          },
      );

      expect(responses[0].id).toBe(1);
      expect(responses[0].result.isError).toBe(false);
      const stepsPayload = JSON.parse(responses[0].result.content[0].text) as {
        total_steps: number;
        last_idx: number | null;
        steps: Array<{
          idx: number;
          tool_result: { status: number; text: string } | null;
        }>;
      };
      expect(stepsPayload.total_steps).toBe(8);
      expect(stepsPayload.last_idx).toBe(7);
      expect(stepsPayload.steps).toHaveLength(8);
      expect(stepsPayload.steps.slice(4, 8).map((s) => s.tool_result?.status)).toEqual([2, 1, 1, 1]);
      expect(stepsPayload.steps.slice(4, 8).map((s) => s.tool_result?.text)).toEqual(['', '', '', '']);

      expect(responses[1].id).toBe(2);
      expect(responses[1].result.isError).toBe(false);
      const subagentsPayload = JSON.parse(responses[1].result.content[0].text) as {
        subagents: unknown[];
      };
      expect(subagentsPayload.subagents).toEqual([]);
    } finally {
      expect(readdirSync(liveDir).sort()).toEqual(beforeLiveFiles);
    }
  }, 120_000);
});
