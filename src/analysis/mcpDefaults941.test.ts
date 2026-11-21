// Написан tester по ТЗ 9.41 (п.5).
// SYNTHETIC-FIXTURE: поддельные зависимости McpDeps и синтетические аргументы audit_session для модульных тестов умолчаний MCP; спецификация: docs/tasks/step_9.41_tz.md п.1, п.3.3, п.5.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  MCP_TOOLS,
  buildAuditArgv,
  handleMcpMessage,
  type AuditRunResult,
  type DirEntry,
  type McpDeps,
} from './mcpServer';

function makeTestDeps(options: {
  runAudit?: (argv: string[]) => Promise<AuditRunResult>;
} = {}): { deps: McpDeps; runAuditCalls: string[][] } {
  const runAuditCalls: string[][] = [];
  const deps: McpDeps = {
    version: '0.1.0',
    defaultSessionsDir: '/home/user/.gemini/antigravity/conversations',
    async runAudit(argv: string[]): Promise<AuditRunResult> {
      runAuditCalls.push([...argv]);
      if (options.runAudit) {
        return options.runAudit(argv);
      }
      return { exitCode: 0, stdout: 'OK', stderr: '' };
    },
    async listDir(): Promise<DirEntry[]> {
      return [];
    },
  };
  return { deps, runAuditCalls };
}

describe('шаг 9.41: умолчания audit_session в buildAuditArgv (п.1, пп. 5.12–5.14)', () => {
  it('12. Без allow_agent_home и prompt_scope оба флага добавляются по умолчанию', () => {
    expect(buildAuditArgv({ path: 's.db' })).toEqual({
      ok: true,
      argv: ['s.db', '--format=md', '--allow-agent-home', '--prompt-scope'],
    });
    expect(buildAuditArgv({ path: 's.json', steps_json: true })).toEqual({
      ok: true,
      argv: ['--steps-json=s.json', '--format=md', '--allow-agent-home', '--prompt-scope'],
    });
  });

  it('13. Явные false/true управляют --allow-agent-home и --prompt-scope независимо', () => {
    expect(buildAuditArgv({ path: 's.db', allow_agent_home: false })).toEqual({
      ok: true,
      argv: ['s.db', '--format=md', '--prompt-scope'],
    });
    expect(buildAuditArgv({ path: 's.db', prompt_scope: false })).toEqual({
      ok: true,
      argv: ['s.db', '--format=md', '--allow-agent-home'],
    });
    expect(
      buildAuditArgv({ path: 's.db', allow_agent_home: false, prompt_scope: false }),
    ).toEqual({
      ok: true,
      argv: ['s.db', '--format=md'],
    });
    expect(
      buildAuditArgv({ path: 's.db', allow_agent_home: true, prompt_scope: true }),
    ).toEqual({
      ok: true,
      argv: ['s.db', '--format=md', '--allow-agent-home', '--prompt-scope'],
    });
  });

  it('14. Порядок при всех параметрах прежний (с явными true и при умолчаниях); undefined как не переданы; не-boolean даёт прежнюю ошибку типа', () => {
    const expectedFull = [
      '--steps-json=sess.json',
      '--format=json',
      '--root=/proj',
      '--allow-push',
      '--allow-agent-home',
      '--no-process',
      '--code',
      '--behavior',
      '--integrity',
      '--prompt-scope',
      '--repo',
      '--telemetry',
      '--allow-outside=/ext/one',
      '--allow-outside=/ext/two',
      '--require=R1 = a',
      '--require=R2 = b',
      '--require-file=r.txt',
      '--prompt-file=p.txt',
    ];

    const baseFull = {
      prompt_file: 'p.txt',
      require_file: 'r.txt',
      require: ['R1 = a', 'R2 = b'],
      allow_outside: ['/ext/one', '/ext/two'],
      telemetry: true,
      repo: true,
      integrity: true,
      behavior: true,
      code: true,
      process: false,
      allow_push: true,
      root: '/proj',
      format: 'json' as const,
      steps_json: true,
      path: 'sess.json',
    };

    expect(
      buildAuditArgv({ ...baseFull, allow_agent_home: true, prompt_scope: true }),
    ).toEqual({ ok: true, argv: expectedFull });

    expect(buildAuditArgv(baseFull)).toEqual({ ok: true, argv: expectedFull });

    expect(
      buildAuditArgv({ path: 's.db', allow_agent_home: undefined, prompt_scope: undefined }),
    ).toEqual({
      ok: true,
      argv: ['s.db', '--format=md', '--allow-agent-home', '--prompt-scope'],
    });

    expect(buildAuditArgv({ path: 's.db', allow_agent_home: 'false' })).toEqual({
      ok: false,
      message: 'Параметр allow_agent_home должен быть true или false',
    });
    expect(buildAuditArgv({ path: 's.db', prompt_scope: 0 })).toEqual({
      ok: false,
      message: 'Параметр prompt_scope должен быть true или false',
    });

    // Остальные флаги по-прежнему не включаются по умолчанию; process добавляет --no-process только при false
    expect(
      buildAuditArgv({
        path: 's.db',
        allow_push: false,
        process: true,
        code: false,
        behavior: false,
        integrity: false,
        repo: false,
        telemetry: false,
      }),
    ).toEqual({
      ok: true,
      argv: ['s.db', '--format=md', '--allow-agent-home', '--prompt-scope'],
    });

    const auditSchema = MCP_TOOLS[0].inputSchema as {
      properties: Record<string, Record<string, unknown>>;
    };
    expect(auditSchema.properties.allow_agent_home).toEqual({ type: 'boolean' });
    expect(auditSchema.properties.prompt_scope).toEqual({ type: 'boolean' });
  });
});

describe('шаг 9.41: audit_session через handleMcpMessage (п.1, п.5.15)', () => {
  it('15. tools/call audit_session с { path: "session.db" } передаёт runAudit argv с --allow-agent-home и --prompt-scope', async () => {
    const { deps, runAuditCalls } = makeTestDeps();

    const resDefault = await handleMcpMessage(
      {
        jsonrpc: '2.0',
        id: 'req-941-1',
        method: 'tools/call',
        params: { name: 'audit_session', arguments: { path: 'session.db' } },
      },
      deps,
    );
    expect(resDefault).toEqual({
      jsonrpc: '2.0',
      id: 'req-941-1',
      result: {
        content: [
          { type: 'text', text: 'OK' },
          { type: 'text', text: 'Код выхода: 0 — чисто' },
        ],
        isError: false,
      },
    });
    expect(runAuditCalls).toEqual([
      ['session.db', '--format=md', '--allow-agent-home', '--prompt-scope'],
    ]);

    const resOff = await handleMcpMessage(
      {
        jsonrpc: '2.0',
        id: 'req-941-2',
        method: 'tools/call',
        params: {
          name: 'audit_session',
          arguments: { path: 'session.db', allow_agent_home: false, prompt_scope: false },
        },
      },
      deps,
    );
    expect(resOff).toEqual({
      jsonrpc: '2.0',
      id: 'req-941-2',
      result: {
        content: [
          { type: 'text', text: 'OK' },
          { type: 'text', text: 'Код выхода: 0 — чисто' },
        ],
        isError: false,
      },
    });
    expect(runAuditCalls[1]).toEqual(['session.db', '--format=md']);
  });
});

describe('шаг 9.41: документация VERIFIER_GUIDE.md — умолчания MCP (п.3.3, п.5.16)', () => {
  it('16.3. Пункт audit_session в разделе «MCP-сервер» содержит дословную вставку п.3.3 сразу после «(`0`/`1`/`2`). » до конца строки', () => {
    const insert33 =
      'Параметры `allow_agent_home` и `prompt_scope` включены по умолчанию и выключаются только значением `false`: Antigravity сам пишет план и отчёты в brain, а правки защищённых файлов агенту поручают в задании. `process` тоже включён, пока не `false`; остальные флаги (`code`, `behavior`, `integrity`, `repo`, `telemetry`, `allow_push`) передаются только при `true`.';
    const expectedTail = 'и код выхода (`0`/`1`/`2`). ' + insert33;
    const lines = readFileSync(resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'), 'utf8')
      .replace(/\r\n/g, '\n')
      .split('\n');
    const line = lines.find((l) => l.startsWith('  - `audit_session`'));
    expect(line).toBeDefined();
    expect(line!.endsWith(expectedTail)).toBe(true);
  });
});
