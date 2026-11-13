// Доп. тест верификатора к шагу 6.2. Написан верификатором; агент не имеет права его менять.
// SYNTHETIC-FIXTURE: временные папки, выдуманные файлы сессий и шаги, спецификация: docs/tasks/step_6.2_tz.md п.1.3, п.2.
// X1: list_sessions отдаёт настоящие путь, размер и время файла, папки «x.db» не берёт.
// X2: папка по умолчанию — <домашняя>/.gemini/antigravity/conversations (os.homedir()).
// X3: сообщения обрабатываются по одному: ответ на медленный аудит приходит раньше ответа на следующий ping.
// X4: аудит запускается в текущей папке сервера — относительный путь считается от неё.
// X5: текст ошибки аудита (stderr) доходит до клиента.
// X6: успех — только коды 0, 1, 2; любой другой код (например 3) — ошибка аудита.
// Без этих проверок выживали мутации: в скрипте — размер/время/isFile в listDir, папка по умолчанию,
// cwd = корень репо, пустой stderr; в модуле — «успех = любой код меньше 64».
import './_guard.mjs';
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, utimesSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import { handleMcpMessage, type McpDeps } from '../src/analysis/mcpServer';
import type { DecodedStep } from '../src/types/domain';

const MCP_SCRIPT = resolve(process.cwd(), 'scripts/aoi_mcp.mjs');
const tmp = mkdtempSync(join(tmpdir(), 'aoi-mcp-extra-'));
afterAll(() => rmSync(tmp, { recursive: true, force: true }));

type Rpc = { id: unknown; result?: { isError: boolean; content: { type: string; text: string }[] } };

function run(
  lines: string[],
  opts: { cwd?: string; env?: NodeJS.ProcessEnv } = {},
): Promise<{ code: number | null; responses: Rpc[] }> {
  return new Promise((res, rej) => {
    const child = spawn(process.execPath, [MCP_SCRIPT], { cwd: opts.cwd, env: opts.env });
    let out = '';
    const timer = setTimeout(() => {
      child.kill();
      rej(new Error('таймаут сервера'));
    }, 60_000);
    child.stdout.setEncoding('utf8');
    child.stdout.on('data', (d: string) => {
      out += d;
    });
    child.stdin.on('error', () => {});
    child.on('error', (e) => {
      clearTimeout(timer);
      rej(e);
    });
    child.on('close', (code) => {
      clearTimeout(timer);
      const responses = out
        .split('\n')
        .filter((l) => l !== '')
        .map((l) => JSON.parse(l) as Rpc);
      res({ code, responses });
    });
    child.stdin.end(lines.map((l) => `${l}\n`).join(''), 'utf8');
  });
}

const call = (id: number, name: string, args: unknown) =>
  JSON.stringify({ jsonrpc: '2.0', id, method: 'tools/call', params: { name, arguments: args } });

const steps: DecodedStep[] = [
  {
    idx: 1,
    step_type: 'ModelTurn',
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: 'Готово',
    tool_calls: [],
    tool_result: null,
  },
];

describe('Доп. тест верификатора: сервер MCP 6.2', () => {
  it('X1: list_sessions — путь, размер и время настоящего файла; папка x.db не входит', async () => {
    const dir = mkdtempSync(join(tmp, 'x1-'));
    writeFileSync(join(dir, 'old.db'), 'a'.repeat(7));
    writeFileSync(join(dir, 'new.db'), 'b'.repeat(13));
    mkdirSync(join(dir, 'folder.db'));
    utimesSync(join(dir, 'old.db'), new Date('2026-01-02T03:04:05.000Z'), new Date('2026-01-02T03:04:05.000Z'));
    utimesSync(join(dir, 'new.db'), new Date('2026-03-04T05:06:07.000Z'), new Date('2026-03-04T05:06:07.000Z'));
    utimesSync(join(dir, 'folder.db'), new Date('2026-05-06T07:08:09.000Z'), new Date('2026-05-06T07:08:09.000Z'));

    const { code, responses } = await run([call(1, 'list_sessions', { dir })]);
    expect(code).toBe(0);
    expect(responses).toHaveLength(1);
    expect(responses[0].result?.isError).toBe(false);
    expect(JSON.parse(responses[0].result!.content[0].text)).toEqual({
      dir,
      total: 2,
      sessions: [
        { id: 'new', path: join(dir, 'new.db'), sizeBytes: 13, modified: '2026-03-04T05:06:07.000Z' },
        { id: 'old', path: join(dir, 'old.db'), sizeBytes: 7, modified: '2026-01-02T03:04:05.000Z' },
      ],
    });
  });

  it('X2: без dir — папка <домашняя>/.gemini/antigravity/conversations', async () => {
    const home = mkdtempSync(join(tmp, 'x2-home-'));
    const agDir = join(home, '.gemini', 'antigravity');
    const convDir = join(agDir, 'conversations');
    mkdirSync(convDir, { recursive: true });
    writeFileSync(join(convDir, 'inside.db'), 'x');
    writeFileSync(join(agDir, 'outside.db'), 'y');

    const env = { ...process.env, HOME: home, USERPROFILE: home };
    const { code, responses } = await run([call(1, 'list_sessions', {})], { env });
    expect(code).toBe(0);
    const obj = JSON.parse(responses[0].result!.content[0].text) as { dir: string; sessions: { id: string }[] };
    expect(obj.dir).toBe(convDir);
    expect(obj.sessions.map((s) => s.id)).toEqual(['inside']);
  });

  it('X3: ответы идут строго в порядке запросов, даже если первый — медленный аудит', async () => {
    const file = join(tmp, 'x3_steps.json');
    writeFileSync(file, JSON.stringify(steps), 'utf8');
    const { code, responses } = await run([
      call(1, 'audit_session', { path: file, steps_json: true, root: 'f:/proj' }),
      JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'ping' }),
    ]);
    expect(code).toBe(0);
    expect(responses.map((r) => r.id)).toEqual([1, 2]);
    expect(responses[0].result?.isError).toBe(false);
  });

  it('X4: относительный путь считается от текущей папки сервера', async () => {
    const cwd = mkdtempSync(join(tmp, 'x4-'));
    writeFileSync(join(cwd, 'rel_steps.json'), JSON.stringify(steps), 'utf8');
    const { code, responses } = await run([call(1, 'audit_session', { path: 'rel_steps.json', steps_json: true, root: 'f:/proj' })], {
      cwd,
    });
    expect(code).toBe(0);
    expect(responses[0].result?.isError).toBe(false);
    expect(responses[0].result?.content[1].text.startsWith('Код выхода:')).toBe(true);
  });

  it('X5: текст ошибки аудита доходит до клиента', async () => {
    const missing = join(tmp, 'x5_missing.db');
    const { responses } = await run([call(1, 'audit_session', { path: missing })]);
    expect(responses[0].result).toEqual({
      content: [{ type: 'text', text: `Ошибка аудита (код выхода 66): Файл «${missing}» не найден` }],
      isError: true,
    });
  });

  it('X6: коды выхода 3 и 63 — ошибка аудита, а не отчёт', async () => {
    for (const exitCode of [3, 63]) {
      const deps: McpDeps = {
        version: '1',
        defaultSessionsDir: '/d',
        runAudit: async () => ({ exitCode, stdout: 'отчёт', stderr: 'сбой' }),
        listDir: async () => [],
      };
      const res = await handleMcpMessage(
        { jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'audit_session', arguments: { path: 's.db' } } },
        deps,
      );
      expect(res).toEqual({
        jsonrpc: '2.0',
        id: 1,
        result: { content: [{ type: 'text', text: `Ошибка аудита (код выхода ${exitCode}): сбой` }], isError: true },
      });
    }
  });
});
