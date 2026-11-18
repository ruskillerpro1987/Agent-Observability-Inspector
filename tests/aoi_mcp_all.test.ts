// Написан tester по ТЗ 9.7 (п.5): сквозная проверка check_all_subagents через scripts/aoi_mcp.mjs.
import './_guard.mjs';
import { spawn } from 'node:child_process';
import { copyFileSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';

const MCP_SCRIPT = resolve(process.cwd(), 'scripts/aoi_mcp.mjs');
const LIVE_DIR = resolve(process.cwd(), 'tests/fixtures/live');
const LIVE_DB_ID = '99e20685-b491-4516-8329-c7f723a7ccd8';
const LIVE_DB_FILE = `${LIVE_DB_ID}.db`;

const tmp = mkdtempSync(join(tmpdir(), 'aoi-mcp-all-'));
afterAll(() => rmSync(tmp, { recursive: true, force: true }));

function runMcpSession(lines: string[], timeoutMs = 120_000): Promise<{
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
      // Игнорируем EPIPE при раннем закрытии.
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

describe('сквозной запуск check_all_subagents через scripts/aoi_mcp.mjs (п.5 ТЗ 9.7)', () => {
  it('check_all_subagents на копии tests/fixtures/live/99e20685-…db и несуществующий id; оригинал не тронут', async () => {
    const beforeLiveFiles = readdirSync(LIVE_DIR).sort();
    expect(beforeLiveFiles).toContain(LIVE_DB_FILE);

    const workDir = mkdtempSync(join(tmp, 'live-copy-'));
    copyFileSync(join(LIVE_DIR, LIVE_DB_FILE), join(workDir, LIVE_DB_FILE));

    try {
      const res = await runMcpSession(
        [
          JSON.stringify({
            jsonrpc: '2.0',
            id: 1,
            method: 'tools/call',
            params: {
              name: 'check_all_subagents',
              arguments: { id: LIVE_DB_ID, dir: workDir },
            },
          }),
          JSON.stringify({
            jsonrpc: '2.0',
            id: 2,
            method: 'tools/call',
            params: {
              name: 'check_all_subagents',
              arguments: { id: 'nonexistent-session-97', dir: workDir },
            },
          }),
        ],
        120_000,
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

      expect(responses[0].result.isError).toBe(false);
      const payload = JSON.parse(responses[0].result.content[0].text) as {
        session_id: string;
        summary: {
          total: number;
          by_verdict: Record<string, number>;
          with_signals: number;
          by_signal: Record<string, number>;
          errors: number;
        };
        subagents: unknown[];
        masked_secrets: number;
        truncated_strings: number;
      };
      expect(payload).toEqual({
        session_id: LIVE_DB_ID,
        summary: {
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
        },
        subagents: [],
        masked_secrets: 0,
        truncated_strings: 0,
      });

      expect(responses[1].result.isError).toBe(true);
      expect(responses[1].result.content[0].text).toMatch(/^Сессия nonexistent-session-97 не найдена/);
    } finally {
      expect(readdirSync(LIVE_DIR).sort()).toEqual(beforeLiveFiles);
    }
  }, 120_000);
});
