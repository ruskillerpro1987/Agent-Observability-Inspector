// Доп. тест верификатора к шагу 9.4 (после мутаций на эталоне верификатора). Написан верификатором; агент не имеет права его менять.
// Сквозной запуск scripts/aoi_mcp.mjs: чтение сессий через aoi_dump (docs/tasks/step_9.4_tz.md п.3).
// SYNTHETIC-FIXTURE: временные папки сессий — папка с именем .db и текстовый файл вместо базы; настоящая база — копия tests/fixtures/antigravity/4e1543fd….db.
import './_guard.mjs';
import { spawn } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';

const MCP_SCRIPT = resolve(process.cwd(), 'scripts/aoi_mcp.mjs');
const REAL_ID = '4e1543fd-4ce5-4034-8430-ae487152a9f7';
const tmp = mkdtempSync(join(tmpdir(), 'aoi-mcp-extra3-'));
afterAll(() => rmSync(tmp, { recursive: true, force: true }));

function callTool(
  name: string,
  args: Record<string, unknown>,
  env: NodeJS.ProcessEnv,
): Promise<{ isError: boolean; text: string }> {
  return new Promise((resolvePromise, rejectPromise) => {
    const child = spawn(process.execPath, [MCP_SCRIPT], { stdio: ['pipe', 'pipe', 'pipe'], env });
    let stdout = '';
    const timer = setTimeout(() => {
      child.kill();
      rejectPromise(new Error('тайм-аут aoi_mcp.mjs'));
    }, 110_000);
    child.stdout.setEncoding('utf8');
    child.stdout.on('data', (c: string) => {
      stdout += c;
    });
    child.on('error', (e) => {
      clearTimeout(timer);
      rejectPromise(e);
    });
    child.on('close', () => {
      clearTimeout(timer);
      try {
        const reply = JSON.parse(stdout.trim()) as { result: { isError: boolean; content: { text: string }[] } };
        resolvePromise({ isError: reply.result.isError, text: reply.result.content[0].text });
      } catch (e) {
        rejectPromise(e);
      }
    });
    child.stdin.end(`${JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } })}\n`);
  });
}

describe('9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs', () => {
  it('Y1: файла нет и папка вместо файла → «не найдена»', async () => {
    const dir = mkdtempSync(join(tmp, 'y1-'));
    mkdirSync(join(dir, 'folder.db'));
    expect(await callTool('check_subagent', { id: 'gone', dir }, process.env)).toEqual({
      isError: true,
      text: `Сессия gone не найдена: ${dir}/gone.db`,
    });
    expect(await callTool('get_steps', { id: 'folder', dir, from: 0 }, process.env)).toEqual({
      isError: true,
      text: `Сессия folder не найдена: ${dir}/folder.db`,
    });
  }, 120_000);

  it('Y2: aoi_dump упал → ошибка с его stderr', async () => {
    const dir = mkdtempSync(join(tmp, 'y2-'));
    writeFileSync(join(dir, 'bad.db'), 'garbage\n', 'utf8');
    const res = await callTool('get_steps', { id: 'bad', dir, from: 0 }, process.env);
    expect(res.isError).toBe(true);
    expect(res.text.startsWith('Не удалось прочитать сессию bad: ')).toBe(true);
    expect(res.text).toContain('file is not a database');
  }, 120_000);

  it('Y3: AOI_DUMP_BIN важнее бинарника в target', async () => {
    const dir = mkdtempSync(join(tmp, 'y3-'));
    copyFileSync(resolve(process.cwd(), `tests/fixtures/antigravity/${REAL_ID}.db`), join(dir, `${REAL_ID}.db`));
    const ok = await callTool('get_steps', { id: REAL_ID, dir, from: 0, to: 0 }, process.env);
    expect(ok.isError).toBe(false);
    // node вместо aoi_dump: «база» не является JavaScript → процесс падает → ошибка чтения
    const res = await callTool('get_steps', { id: REAL_ID, dir, from: 0, to: 0 }, {
      ...process.env,
      AOI_DUMP_BIN: process.execPath,
    });
    expect(res.isError).toBe(true);
    expect(res.text.startsWith(`Не удалось прочитать сессию ${REAL_ID}: `)).toBe(true);
  }, 120_000);
});
