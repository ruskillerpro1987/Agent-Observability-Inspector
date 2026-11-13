// Доп. тест верификатора к шагу 6.2 (второй). Написан верификатором; агент не имеет права его менять.
// SYNTHETIC-FIXTURE: выдуманные записи DirEntry, спецификация: docs/tasks/step_6.2_tz.md п.1.3 (list_sessions, сортировка).
// X7: новые сессии идут первыми, даже если по имени они позже. В прежних тестах порядок по имени совпадал
//     с порядком по времени, и мутация «сортировать только по имени» (MUT-003 builder) выживала.
import './_guard.mjs';
import { describe, expect, it } from 'vitest';
import { handleMcpMessage, type DirEntry, type McpDeps } from '../src/analysis/mcpServer';

const entry = (name: string, iso: string): DirEntry => ({
  name,
  path: `/s/${name}`,
  isFile: true,
  sizeBytes: 1,
  modifiedMs: Date.parse(iso),
});

describe('Доп. тест верификатора: сервер MCP 6.2 (сортировка)', () => {
  it('X7: порядок по времени, а не по имени; при равном времени — по имени', async () => {
    const entries = [
      entry('aaa.db', '2026-01-01T00:00:00.000Z'),
      entry('mmm.db', '2026-02-01T00:00:00.000Z'),
      entry('zzz.db', '2026-03-01T00:00:00.000Z'),
      entry('yyy.db', '2026-03-01T00:00:00.000Z'),
    ];
    const deps: McpDeps = {
      version: '1',
      defaultSessionsDir: '/s',
      runAudit: async () => ({ exitCode: 0, stdout: '', stderr: '' }),
      listDir: async () => entries,
    };
    const res = (await handleMcpMessage(
      { jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'list_sessions', arguments: {} } },
      deps,
    )) as { result: { content: { text: string }[]; isError: boolean } };
    expect(res.result.isError).toBe(false);
    const obj = JSON.parse(res.result.content[0].text) as { sessions: { id: string }[] };
    expect(obj.sessions.map((s) => s.id)).toEqual(['yyy', 'zzz', 'mmm', 'aaa']);
  });
});
