// Доп. тест верификатора к шагу 9.4 (после мутаций по коду агента). Написан верификатором; агент не имеет права его менять.
// SYNTHETIC-FIXTURE: поддельные McpDeps/SessionReader и недопустимый путь с NUL, спецификация: docs/tasks/step_9.4_tz.md п.1.3, п.2.3, п.3.
import './_guard.mjs';
import { spawn } from 'node:child_process';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { handleMcpMessage, type McpDeps } from '../src/analysis/mcpServer';
import { getSteps } from '../src/analysis/mcpSubagents';

const MCP_SCRIPT = resolve(process.cwd(), 'scripts/aoi_mcp.mjs');

const deps: McpDeps = {
  version: '0.0.0',
  defaultSessionsDir: 'D',
  runAudit: async () => ({ exitCode: 0, stdout: '', stderr: '' }),
  listDir: async () => [],
  sessionReader: {
    fileExists: async () => {
      throw new Error('reader не должен вызываться');
    },
    readSession: async () => {
      throw new Error('reader не должен вызываться');
    },
  },
};

describe('9.4 доп. тест верификатора (код агента)', () => {
  it('W1: get_steps — посторонний ключ отклоняется', async () => {
    expect(await getSteps({ id: 's', from: 0, x: 1 }, 'D', deps.sessionReader!)).toEqual({
      ok: false,
      message: 'Неизвестный параметр: x',
    });
  });

  it('W2: имя инструмента из прототипа объекта — неизвестный инструмент', async () => {
    for (const name of ['constructor', 'toString', '__proto__', 'hasOwnProperty']) {
      expect(
        await handleMcpMessage({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: { id: 'a' } } }, deps),
        name,
      ).toEqual({ jsonrpc: '2.0', id: 1, error: { code: -32602, message: `Неизвестный инструмент: ${name}` } });
    }
  });

  it('W3: ошибка stat, отличная от ENOENT, — ошибка чтения, а не «не найдена»', async () => {
    const reply = await new Promise<string>((resolvePromise, rejectPromise) => {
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
        resolvePromise(out.trim());
      });
      child.stdin.end(
        `${JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'check_subagent', arguments: { id: 'a', dir: 'x\u0000y' } } })}\n`,
      );
    });
    const res = (JSON.parse(reply) as { result: { isError: boolean; content: { text: string }[] } }).result;
    expect(res.isError).toBe(true);
    expect(res.content[0].text.startsWith('Не удалось прочитать сессию a: ')).toBe(true);
  }, 60_000);
});
