// SYNTHETIC-FIXTURE: поддельные зависимости McpDeps, синтетические записи DirEntry и JSON-RPC сообщения для модульных тестов MCP-сервера, спецификация: docs/tasks/step_6.2_tz.md (п.1, п.4).
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import {
  MCP_PROTOCOL_VERSIONS,
  MCP_SERVER_NAME,
  MCP_TOOLS,
  buildAuditArgv,
  handleMcpLine,
  handleMcpMessage,
  type AuditRunResult,
  type DirEntry,
  type McpDeps,
} from './mcpServer';
import type { SessionReader } from './mcpSubagents';

interface RecordedDeps {
  deps: McpDeps;
  runAuditCalls: string[][];
  listDirCalls: string[];
}

function makeFakeDeps(options: {
  version?: string;
  defaultSessionsDir?: string;
  runAudit?: (argv: string[]) => Promise<AuditRunResult>;
  listDir?: (dir: string) => Promise<DirEntry[]>;
} = {}): RecordedDeps {
  const runAuditCalls: string[][] = [];
  const listDirCalls: string[] = [];
  const deps: McpDeps = {
    version: options.version ?? '0.1.0',
    defaultSessionsDir: options.defaultSessionsDir ?? '/home/user/.gemini/antigravity/conversations',
    async runAudit(argv: string[]): Promise<AuditRunResult> {
      runAuditCalls.push([...argv]);
      if (options.runAudit) {
        return options.runAudit(argv);
      }
      return { exitCode: 0, stdout: 'OK', stderr: '' };
    },
    async listDir(dir: string): Promise<DirEntry[]> {
      listDirCalls.push(dir);
      if (options.listDir) {
        return options.listDir(dir);
      }
      return [];
    },
  };
  return { deps, runAuditCalls, listDirCalls };
}

function stripPropertyDescriptions(
  properties: Record<string, Record<string, unknown>>,
): Record<string, Record<string, unknown>> {
  const out: Record<string, Record<string, unknown>> = {};
  for (const [key, schema] of Object.entries(properties)) {
    const rest = { ...schema };
    delete rest.description;
    out[key] = rest;
  }
  return out;
}

describe('MCP: константы и схемы инструментов (п.1, п.1.2 ТЗ)', () => {
  it('MCP_SERVER_NAME и MCP_PROTOCOL_VERSIONS соответствуют контракту', () => {
    expect(MCP_SERVER_NAME).toBe('aoi');
    expect(MCP_PROTOCOL_VERSIONS).toEqual(['2024-11-05', '2025-03-26', '2025-06-18', '2025-11-25']);
  });

  it('MCP_TOOLS содержит audit_session и list_sessions в нужном порядке с точными схемами и readOnlyHint', () => {
    expect(MCP_TOOLS.map((t) => t.name)).toEqual([
      'audit_session',
      'list_sessions',
      'list_subagents',
      'check_subagent',
      'check_all_subagents',
      'get_steps',
      'report_aoi_mistake',
    ]);
    for (const tool of MCP_TOOLS) {
      expect(tool.annotations).toEqual({ readOnlyHint: true });
      expect(typeof tool.description).toBe('string');
      expect(tool.description.trim().length).toBeGreaterThan(0);
    }

    const auditSchema = MCP_TOOLS[0].inputSchema as {
      type: string;
      properties: Record<string, Record<string, unknown>>;
      required?: string[];
      additionalProperties?: boolean;
    };
    expect(auditSchema.type).toBe('object');
    expect(auditSchema.required).toEqual(['path']);
    expect(auditSchema.additionalProperties).toBe(false);
    expect(Object.keys(auditSchema.properties)).toEqual([
      'path',
      'steps_json',
      'format',
      'root',
      'allow_push',
      'allow_agent_home',
      'process',
      'code',
      'behavior',
      'integrity',
      'prompt_scope',
      'repo',
      'telemetry',
      'allow_outside',
      'require',
      'require_file',
      'prompt_file',
    ]);
    expect(stripPropertyDescriptions(auditSchema.properties)).toEqual({
      path: { type: 'string' },
      steps_json: { type: 'boolean' },
      format: { type: 'string', enum: ['md', 'json'] },
      root: { type: 'string' },
      allow_push: { type: 'boolean' },
      allow_agent_home: { type: 'boolean' },
      process: { type: 'boolean' },
      code: { type: 'boolean' },
      behavior: { type: 'boolean' },
      integrity: { type: 'boolean' },
      prompt_scope: { type: 'boolean' },
      repo: { type: 'boolean' },
      telemetry: { type: 'boolean' },
      allow_outside: { type: 'array', items: { type: 'string' } },
      require: { type: 'array', items: { type: 'string' } },
      require_file: { type: 'string' },
      prompt_file: { type: 'string' },
    });

    const listSchema = MCP_TOOLS[1].inputSchema as {
      type: string;
      properties: Record<string, Record<string, unknown>>;
      required?: string[];
      additionalProperties?: boolean;
    };
    expect(listSchema.type).toBe('object');
    expect(listSchema.required).toBeUndefined();
    expect(listSchema.additionalProperties).toBe(false);
    expect(Object.keys(listSchema.properties)).toEqual(['dir', 'limit']);
    expect(stripPropertyDescriptions(listSchema.properties)).toEqual({
      dir: { type: 'string' },
      limit: { type: 'integer', minimum: 1, maximum: 1000 },
    });
  });
});

describe('handleMcpMessage: протокол JSON-RPC 2.0 (п.1.1 ТЗ)', () => {
  it('неверный запрос (-32600): не объект, неверный jsonrpc, method не строка, невалидный id', async () => {
    const { deps } = makeFakeDeps();
    const invalidError = { code: -32600, message: 'Неверный запрос' };

    for (const badMsg of [null, undefined, [], ['ping'], 'ping', 42, true]) {
      expect(await handleMcpMessage(badMsg, deps)).toEqual({
        jsonrpc: '2.0',
        id: null,
        error: invalidError,
      });
    }

    expect(await handleMcpMessage({ jsonrpc: '1.0', id: 7, method: 'ping' }, deps)).toEqual({
      jsonrpc: '2.0',
      id: 7,
      error: invalidError,
    });
    expect(await handleMcpMessage({ id: 'req-1', method: 'ping' }, deps)).toEqual({
      jsonrpc: '2.0',
      id: 'req-1',
      error: invalidError,
    });
    expect(await handleMcpMessage({ jsonrpc: '2.0', id: 8, method: 123 }, deps)).toEqual({
      jsonrpc: '2.0',
      id: 8,
      error: invalidError,
    });
    expect(await handleMcpMessage({ jsonrpc: '2.0', id: 'no-method' }, deps)).toEqual({
      jsonrpc: '2.0',
      id: 'no-method',
      error: invalidError,
    });

    for (const badId of [null, true, false, {}, [], Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY]) {
      expect(await handleMcpMessage({ jsonrpc: '2.0', id: badId, method: 'ping' }, deps)).toEqual({
        jsonrpc: '2.0',
        id: null,
        error: invalidError,
      });
    }
  });

  it('уведомления (нет ключа id) возвращают null для известных и неизвестных методов', async () => {
    const { deps, runAuditCalls, listDirCalls } = makeFakeDeps();

    expect(await handleMcpMessage({ jsonrpc: '2.0', method: 'notifications/initialized' }, deps)).toBeNull();
    expect(await handleMcpMessage({ jsonrpc: '2.0', method: 'notifications/cancelled', params: { requestId: 1 } }, deps)).toBeNull();
    expect(await handleMcpMessage({ jsonrpc: '2.0', method: 'unknown/notification' }, deps)).toBeNull();
    expect(await handleMcpMessage({ jsonrpc: '2.0', method: 'ping' }, deps)).toBeNull();
    expect(runAuditCalls).toEqual([]);
    expect(listDirCalls).toEqual([]);
  });

  it('initialize: каждая поддерживаемая версия, неизвестная версия и отсутствие params', async () => {
    const { deps } = makeFakeDeps({ version: '9.8.7' });

    for (const ver of MCP_PROTOCOL_VERSIONS) {
      expect(
        await handleMcpMessage(
          { jsonrpc: '2.0', id: `init-${ver}`, method: 'initialize', params: { protocolVersion: ver } },
          deps,
        ),
      ).toEqual({
        jsonrpc: '2.0',
        id: `init-${ver}`,
        result: {
          protocolVersion: ver,
          capabilities: { tools: { listChanged: false } },
          serverInfo: { name: 'aoi', version: '9.8.7' },
        },
      });
    }

    expect(
      await handleMcpMessage(
        { jsonrpc: '2.0', id: 10, method: 'initialize', params: { protocolVersion: '2099-01-01' } },
        deps,
      ),
    ).toEqual({
      jsonrpc: '2.0',
      id: 10,
      result: {
        protocolVersion: '2025-11-25',
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: 'aoi', version: '9.8.7' },
      },
    });

    expect(await handleMcpMessage({ jsonrpc: '2.0', id: 11, method: 'initialize' }, deps)).toEqual({
      jsonrpc: '2.0',
      id: 11,
      result: {
        protocolVersion: '2025-11-25',
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: 'aoi', version: '9.8.7' },
      },
    });
  });

  it('ping, tools/list (без initialize), неизвестный метод (-32601) и сохранение id (строка и число, включая 0)', async () => {
    const { deps } = makeFakeDeps();

    expect(await handleMcpMessage({ jsonrpc: '2.0', id: 0, method: 'ping' }, deps)).toEqual({
      jsonrpc: '2.0',
      id: 0,
      result: {},
    });
    expect(await handleMcpMessage({ jsonrpc: '2.0', id: 'req-list', method: 'tools/list' }, deps)).toEqual({
      jsonrpc: '2.0',
      id: 'req-list',
      result: { tools: MCP_TOOLS },
    });
    expect(await handleMcpMessage({ jsonrpc: '2.0', id: 42, method: 'resources/list' }, deps)).toEqual({
      jsonrpc: '2.0',
      id: 42,
      error: { code: -32601, message: 'Метод не найден: resources/list' },
    });
  });
});

describe('handleMcpLine: построчный транспорт (п.1.5 ТЗ)', () => {
  it('пустая и пробельная строки возвращают null, битый JSON возвращает -32700', async () => {
    const { deps } = makeFakeDeps();

    expect(await handleMcpLine('', deps)).toBeNull();
    expect(await handleMcpLine('   \t \r ', deps)).toBeNull();
    expect(await handleMcpLine('{not valid json', deps)).toBe(
      '{"jsonrpc":"2.0","id":null,"error":{"code":-32700,"message":"Ошибка разбора JSON"}}',
    );
  });

  it('валидный запрос возвращает JSON в одну строку без перевода строки; уведомление возвращает null', async () => {
    const { deps } = makeFakeDeps();

    const line = await handleMcpLine('{"jsonrpc":"2.0","id":"l1","method":"ping"}', deps);
    expect(line).not.toBeNull();
    expect(line).not.toContain('\n');
    expect(JSON.parse(line!)).toEqual({ jsonrpc: '2.0', id: 'l1', result: {} });

    expect(
      await handleMcpLine('{"jsonrpc":"2.0","method":"notifications/initialized"}', deps),
    ).toBeNull();
  });

  it('внутренняя ошибка из handleMcpMessage (-32603): например, listDir вернул не массив', async () => {
    const { deps } = makeFakeDeps({
      listDir: async () => null as unknown as DirEntry[],
    });

    const outNum = await handleMcpLine(
      JSON.stringify({
        jsonrpc: '2.0',
        id: 77,
        method: 'tools/call',
        params: { name: 'list_sessions', arguments: {} },
      }),
      deps,
    );
    expect(outNum).not.toBeNull();
    expect(outNum).not.toContain('\n');
    const parsedNum = JSON.parse(outNum!) as {
      jsonrpc: string;
      id: unknown;
      error: { code: number; message: string };
    };
    expect(parsedNum.jsonrpc).toBe('2.0');
    expect(parsedNum.id).toBe(77);
    expect(parsedNum.error.code).toBe(-32603);
    expect(parsedNum.error.message.startsWith('Внутренняя ошибка: ')).toBe(true);
    expect(parsedNum.error.message.length).toBeGreaterThan('Внутренняя ошибка: '.length);

    const outStr = await handleMcpLine(
      JSON.stringify({
        jsonrpc: '2.0',
        id: 'err-id',
        method: 'tools/call',
        params: { name: 'list_sessions', arguments: {} },
      }),
      deps,
    );
    const parsedStr = JSON.parse(outStr!) as {
      jsonrpc: string;
      id: unknown;
      error: { code: number; message: string };
    };
    expect(parsedStr.id).toBe('err-id');
    expect(parsedStr.error.code).toBe(-32603);
    expect(parsedStr.error.message.startsWith('Внутренняя ошибка: ')).toBe(true);
  });
});

describe('tools/call: проверка params, имени инструмента и arguments (п.1.3 ТЗ)', () => {
  it('нет params, params не объект, name не строка → -32602 "Неверные параметры tools/call"', async () => {
    const { deps } = makeFakeDeps();
    const expectedError = { code: -32602, message: 'Неверные параметры tools/call' };

    for (const msg of [
      { jsonrpc: '2.0', id: 1, method: 'tools/call' },
      { jsonrpc: '2.0', id: 1, method: 'tools/call', params: null },
      { jsonrpc: '2.0', id: 1, method: 'tools/call', params: [] },
      { jsonrpc: '2.0', id: 1, method: 'tools/call', params: 'audit_session' },
      { jsonrpc: '2.0', id: 1, method: 'tools/call', params: {} },
      { jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 123 } },
      { jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: null } },
    ]) {
      expect(await handleMcpMessage(msg, deps)).toEqual({
        jsonrpc: '2.0',
        id: 1,
        error: expectedError,
      });
    }
  });

  it('неизвестный инструмент → -32602 "Неизвестный инструмент: <name>"', async () => {
    const { deps } = makeFakeDeps();
    expect(
      await handleMcpMessage(
        { jsonrpc: '2.0', id: 'u1', method: 'tools/call', params: { name: 'write_file' } },
        deps,
      ),
    ).toEqual({
      jsonrpc: '2.0',
      id: 'u1',
      error: { code: -32602, message: 'Неизвестный инструмент: write_file' },
    });
  });

  it('отсутствие arguments (и undefined) трактуется как {}; arguments: null передаётся в проверку и даёт isError: true', async () => {
    const { deps, listDirCalls, runAuditCalls } = makeFakeDeps({
      defaultSessionsDir: '/tmp/default-sessions',
    });

    const listNoArgs = await handleMcpMessage(
      { jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'list_sessions' } },
      deps,
    );
    expect(listNoArgs).toEqual({
      jsonrpc: '2.0',
      id: 1,
      result: {
        content: [
          {
            type: 'text',
            text: JSON.stringify({ dir: '/tmp/default-sessions', total: 0, sessions: [] }, null, 2),
          },
        ],
        isError: false,
      },
    });
    expect(listDirCalls).toEqual(['/tmp/default-sessions']);

    const listUndefinedArgs = await handleMcpMessage(
      {
        jsonrpc: '2.0',
        id: 2,
        method: 'tools/call',
        params: { name: 'list_sessions', arguments: undefined },
      },
      deps,
    );
    expect(listUndefinedArgs).toEqual({
      jsonrpc: '2.0',
      id: 2,
      result: {
        content: [
          {
            type: 'text',
            text: JSON.stringify({ dir: '/tmp/default-sessions', total: 0, sessions: [] }, null, 2),
          },
        ],
        isError: false,
      },
    });

    const auditNoArgs = await handleMcpMessage(
      { jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'audit_session' } },
      deps,
    );
    expect(auditNoArgs).toEqual({
      jsonrpc: '2.0',
      id: 3,
      result: {
        content: [{ type: 'text', text: 'Параметр path обязателен (непустая строка)' }],
        isError: true,
      },
    });

    const auditNullArgs = await handleMcpMessage(
      {
        jsonrpc: '2.0',
        id: 4,
        method: 'tools/call',
        params: { name: 'audit_session', arguments: null },
      },
      deps,
    );
    expect(auditNullArgs).toEqual({
      jsonrpc: '2.0',
      id: 4,
      result: {
        content: [{ type: 'text', text: 'Аргументы должны быть объектом' }],
        isError: true,
      },
    });

    const listNullArgs = await handleMcpMessage(
      {
        jsonrpc: '2.0',
        id: 5,
        method: 'tools/call',
        params: { name: 'list_sessions', arguments: null },
      },
      deps,
    );
    expect(listNullArgs).toEqual({
      jsonrpc: '2.0',
      id: 5,
      result: {
        content: [{ type: 'text', text: 'Аргументы должны быть объектом' }],
        isError: true,
      },
    });
    expect(runAuditCalls).toEqual([]);
  });
});

describe('buildAuditArgv: валидация и сборка argv (п.1.4 ТЗ)', () => {
  it('каждый текст ошибки валидации и порядок проверок', () => {
    for (const bad of [null, undefined, [], 's.db', 42]) {
      expect(buildAuditArgv(bad)).toEqual({ ok: false, message: 'Аргументы должны быть объектом' });
    }

    for (const forbidden of ['out', 'no_mask', 'mask', 'help', 'extra']) {
      expect(buildAuditArgv({ path: 's.db', [forbidden]: true })).toEqual({
        ok: false,
        message: `Неизвестный параметр: ${forbidden}`,
      });
    }
    expect(buildAuditArgv({ first_bad: 1, second_bad: 2 })).toEqual({
      ok: false,
      message: 'Неизвестный параметр: first_bad',
    });

    for (const badPath of [undefined, null, 123, '', '   ']) {
      expect(buildAuditArgv({ path: badPath })).toEqual({
        ok: false,
        message: 'Параметр path обязателен (непустая строка)',
      });
    }

    for (const dashPath of ['--out=x', '-h', '-']) {
      expect(buildAuditArgv({ path: dashPath })).toEqual({
        ok: false,
        message: 'Параметр path не может начинаться с «-»',
      });
    }

    const boolKeys = [
      'steps_json',
      'allow_push',
      'allow_agent_home',
      'process',
      'code',
      'behavior',
      'integrity',
      'prompt_scope',
      'repo',
      'telemetry',
    ] as const;
    for (const key of boolKeys) {
      for (const badVal of ['true', 1, null, {}]) {
        expect(buildAuditArgv({ path: 's.db', [key]: badVal })).toEqual({
          ok: false,
          message: `Параметр ${key} должен быть true или false`,
        });
      }
    }

    for (const badFmt of ['html', 'MD', '', 1, null]) {
      expect(buildAuditArgv({ path: 's.db', format: badFmt })).toEqual({
        ok: false,
        message: 'Параметр format должен быть md или json',
      });
    }

    for (const strKey of ['root', 'require_file', 'prompt_file'] as const) {
      for (const badVal of ['', '   ', 123, true, null]) {
        expect(buildAuditArgv({ path: 's.db', [strKey]: badVal })).toEqual({
          ok: false,
          message: `Параметр ${strKey} должен быть непустой строкой`,
        });
      }
    }

    for (const arrKey of ['allow_outside', 'require'] as const) {
      for (const badVal of ['not-array', 123, [1], [''], ['ok', '   '], [null]]) {
        expect(buildAuditArgv({ path: 's.db', [arrKey]: badVal })).toEqual({
          ok: false,
          message: `Параметр ${arrKey} должен быть списком непустых строк`,
        });
      }
    }

    expect(buildAuditArgv({ path: '', steps_json: 'nope', format: 'xml' })).toEqual({
      ok: false,
      message: 'Параметр path обязателен (непустая строка)',
    });
    expect(buildAuditArgv({ path: 's.db', format: 'xml', steps_json: 'nope' })).toEqual({
      ok: false,
      message: 'Параметр steps_json должен быть true или false',
    });
  });

  it('пример из ТЗ и root со значением "--out=x" передаётся внутри --root=--out=x', () => {
    expect(
      buildAuditArgv({
        path: 's.json',
        steps_json: true,
        format: 'json',
        repo: true,
        process: false,
        require: ['A = x'],
      }),
    ).toEqual({
      ok: true,
      argv: [
        '--steps-json=s.json',
        '--format=json',
        '--allow-agent-home',
        '--no-process',
        '--prompt-scope',
        '--repo',
        '--require=A = x',
      ], // шаг 9.41: allow_agent_home и prompt_scope включены по умолчанию
    });

    expect(buildAuditArgv({ path: 's.db', root: '--out=x' })).toEqual({
      ok: true,
      argv: ['s.db', '--format=md', '--root=--out=x', '--allow-agent-home', '--prompt-scope'],
    });
  });

  it('полный набор параметров в строгом порядке, process: true/false, пустой список, undefined', () => {
    expect(
      buildAuditArgv({
        prompt_file: 'p.txt',
        require_file: 'r.txt',
        require: ['R1 = a', 'R2 = b'],
        allow_outside: ['/ext/one', '/ext/two'],
        telemetry: true,
        repo: true,
        prompt_scope: true,
        integrity: true,
        behavior: true,
        code: true,
        process: false,
        allow_agent_home: true,
        allow_push: true,
        root: '/proj',
        format: 'json',
        steps_json: true,
        path: 'sess.json',
      }),
    ).toEqual({
      ok: true,
      argv: [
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
      ],
    });

    expect(
      buildAuditArgv({
        path: 's.db',
        steps_json: false,
        process: true,
        code: false,
        allow_outside: [],
        require: [],
        root: undefined,
        format: undefined,
      }),
    ).toEqual({
      ok: true,
      argv: ['s.db', '--format=md', '--allow-agent-home', '--prompt-scope'], // шаг 9.41: включены по умолчанию
    });
  });
});

describe('audit_session через handleMcpMessage (п.1.3 ТЗ)', () => {
  it('коды 0, 1, 2 возвращают точный content (с stderr.trim() и без него) и передают ровно argv из buildAuditArgv', async () => {
    const cases: Array<{
      exitCode: number;
      stdout: string;
      stderr: string;
      expectedStatusText: string;
    }> = [
      { exitCode: 0, stdout: '# Report\nClean\n', stderr: '   \n', expectedStatusText: 'Код выхода: 0 — чисто' },
      { exitCode: 1, stdout: '{"verdict":"warnings"}', stderr: '  warn detail \n', expectedStatusText: 'Код выхода: 1 — есть предупреждения' },
      { exitCode: 2, stdout: 'Violations!', stderr: '', expectedStatusText: 'Код выхода: 2 — есть нарушения' },
    ];

    for (const c of cases) {
      const { deps, runAuditCalls } = makeFakeDeps({
        runAudit: async () => ({ exitCode: c.exitCode, stdout: c.stdout, stderr: c.stderr }),
      });
      const args = { path: 'session.db', format: 'json', repo: true, process: false };
      const expectedArgv = buildAuditArgv(args);
      expect(expectedArgv.ok).toBe(true);
      if (!expectedArgv.ok) throw new Error('unreachable');

      const res = await handleMcpMessage(
        { jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'audit_session', arguments: args } },
        deps,
      );

      const expectedContent = [
        { type: 'text', text: c.stdout },
        { type: 'text', text: c.expectedStatusText },
      ];
      if (c.stderr.trim() !== '') {
        expectedContent.push({ type: 'text', text: c.stderr.trim() });
      }

      expect(res).toEqual({
        jsonrpc: '2.0',
        id: 1,
        result: { content: expectedContent, isError: false },
      });
      expect(runAuditCalls).toEqual([expectedArgv.argv]);
    }
  });

  it('коды 64, 66 и null возвращают isError: true и точный текст', async () => {
    const errCases: Array<{ exitCode: number | null; stderr: string; expectedText: string }> = [
      { exitCode: 64, stderr: '  bad flag  \n', expectedText: 'Ошибка аудита (код выхода 64): bad flag' },
      { exitCode: 66, stderr: 'Файл «missing.db» не найден\n', expectedText: 'Ошибка аудита (код выхода 66): Файл «missing.db» не найден' },
      { exitCode: 66, stderr: '   ', expectedText: 'Ошибка аудита (код выхода 66)' },
      { exitCode: null, stderr: 'killed by timeout\n', expectedText: 'Ошибка аудита (код выхода нет): killed by timeout' },
      { exitCode: null, stderr: '', expectedText: 'Ошибка аудита (код выхода нет)' },
    ];

    for (const c of errCases) {
      const { deps } = makeFakeDeps({
        runAudit: async () => ({ exitCode: c.exitCode, stdout: 'ignored', stderr: c.stderr }),
      });

      const res = await handleMcpMessage(
        {
          jsonrpc: '2.0',
          id: 'e1',
          method: 'tools/call',
          params: { name: 'audit_session', arguments: { path: 's.db' } },
        },
        deps,
      );
      expect(res).toEqual({
        jsonrpc: '2.0',
        id: 'e1',
        result: { content: [{ type: 'text', text: c.expectedText }], isError: true },
      });
    }
  });

  it('исключение из runAudit (Error и строка) даёт точный текст; при ошибке параметров runAudit не вызывается', async () => {
    const errThrow = makeFakeDeps({
      runAudit: async () => {
        throw new Error('spawn ENOENT');
      },
    });
    expect(
      await handleMcpMessage(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'tools/call',
          params: { name: 'audit_session', arguments: { path: 's.db' } },
        },
        errThrow.deps,
      ),
    ).toEqual({
      jsonrpc: '2.0',
      id: 1,
      result: {
        content: [{ type: 'text', text: 'Ошибка запуска аудита: spawn ENOENT' }],
        isError: true,
      },
    });

    const strThrow = makeFakeDeps({
      runAudit: async () => {
        throw 'boom';
      },
    });
    expect(
      await handleMcpMessage(
        {
          jsonrpc: '2.0',
          id: 2,
          method: 'tools/call',
          params: { name: 'audit_session', arguments: { path: 's.db' } },
        },
        strThrow.deps,
      ),
    ).toEqual({
      jsonrpc: '2.0',
      id: 2,
      result: {
        content: [{ type: 'text', text: 'Ошибка запуска аудита: boom' }],
        isError: true,
      },
    });

    const badParams = makeFakeDeps();
    expect(
      await handleMcpMessage(
        {
          jsonrpc: '2.0',
          id: 3,
          method: 'tools/call',
          params: { name: 'audit_session', arguments: { path: 's.db', out: 'x.md' } },
        },
        badParams.deps,
      ),
    ).toEqual({
      jsonrpc: '2.0',
      id: 3,
      result: {
        content: [{ type: 'text', text: 'Неизвестный параметр: out' }],
        isError: true,
      },
    });
    expect(badParams.runAuditCalls).toEqual([]);
  });
});

describe('list_sessions через handleMcpMessage (п.1.3 ТЗ)', () => {
  it('папка по умолчанию, отбор только файлов .db, сортировка по времени (desc) и имени (asc), limit/total, формат ISO', async () => {
    const t1 = Date.UTC(2026, 10, 1, 10, 0, 0);
    const t2 = Date.UTC(2026, 10, 2, 12, 30, 0);
    const entries: DirEntry[] = [
      { name: 'upper.DB', path: '/s/upper.DB', isFile: true, sizeBytes: 100, modifiedMs: t2 + 1000 },
      { name: 'wal.db-wal', path: '/s/wal.db-wal', isFile: true, sizeBytes: 100, modifiedMs: t2 + 1000 },
      { name: 'notes.txt', path: '/s/notes.txt', isFile: true, sizeBytes: 50, modifiedMs: t2 + 1000 },
      { name: 'dir.db', path: '/s/dir.db', isFile: false, sizeBytes: 0, modifiedMs: t2 + 1000 },
      { name: 'b.db', path: '/s/b.db', isFile: true, sizeBytes: 200, modifiedMs: t2 },
      { name: 'A.db', path: '/s/A.db', isFile: true, sizeBytes: 150, modifiedMs: t2 },
      { name: 'my.session.db', path: '/s/my.session.db', isFile: true, sizeBytes: 300, modifiedMs: t1 },
    ];

    const { deps, listDirCalls } = makeFakeDeps({
      defaultSessionsDir: '/default/conv',
      listDir: async () => entries,
    });

    const res = await handleMcpMessage(
      {
        jsonrpc: '2.0',
        id: 1,
        method: 'tools/call',
        params: { name: 'list_sessions', arguments: { limit: 2 } },
      },
      deps,
    );

    expect(listDirCalls).toEqual(['/default/conv']);
    expect(res).toEqual({
      jsonrpc: '2.0',
      id: 1,
      result: {
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              {
                dir: '/default/conv',
                total: 3,
                sessions: [
                  { id: 'A', path: '/s/A.db', sizeBytes: 150, modified: new Date(t2).toISOString() },
                  { id: 'b', path: '/s/b.db', sizeBytes: 200, modified: new Date(t2).toISOString() },
                ],
              },
              null,
              2,
            ),
          },
        ],
        isError: false,
      },
    });
  });

  it('явный dir передаётся без trim, пустая папка, id с несколькими точками, граничный limit 1 и 1000', async () => {
    const t = Date.UTC(2026, 0, 15, 8, 0, 0);
    const { deps, listDirCalls } = makeFakeDeps({
      listDir: async (dir) =>
        dir === '  /custom/dir  '
          ? [{ name: 'a.b.db', path: '  /custom/dir  /a.b.db', isFile: true, sizeBytes: 10, modifiedMs: t }]
          : [],
    });

    expect(
      await handleMcpMessage(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'tools/call',
          params: { name: 'list_sessions', arguments: { dir: '  /custom/dir  ', limit: 1 } },
        },
        deps,
      ),
    ).toEqual({
      jsonrpc: '2.0',
      id: 1,
      result: {
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              {
                dir: '  /custom/dir  ',
                total: 1,
                sessions: [
                  {
                    id: 'a.b',
                    path: '  /custom/dir  /a.b.db',
                    sizeBytes: 10,
                    modified: '2026-01-15T08:00:00.000Z',
                  },
                ],
              },
              null,
              2,
            ),
          },
        ],
        isError: false,
      },
    });
    expect(listDirCalls).toEqual(['  /custom/dir  ']);

    expect(
      await handleMcpMessage(
        {
          jsonrpc: '2.0',
          id: 2,
          method: 'tools/call',
          params: { name: 'list_sessions', arguments: { dir: '/empty', limit: 1000 } },
        },
        deps,
      ),
    ).toEqual({
      jsonrpc: '2.0',
      id: 2,
      result: {
        content: [
          {
            type: 'text',
            text: JSON.stringify({ dir: '/empty', total: 0, sessions: [] }, null, 2),
          },
        ],
        isError: false,
      },
    });
  });

  it('исключение listDir и каждая ошибка параметров (listDir не вызывается)', async () => {
    const errDeps = makeFakeDeps({
      listDir: async () => {
        throw new Error('ENOENT: no such directory');
      },
    });
    expect(
      await handleMcpMessage(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'tools/call',
          params: { name: 'list_sessions', arguments: { dir: '/no/such' } },
        },
        errDeps.deps,
      ),
    ).toEqual({
      jsonrpc: '2.0',
      id: 1,
      result: {
        content: [{ type: 'text', text: 'Не удалось прочитать папку «/no/such»: ENOENT: no such directory' }],
        isError: true,
      },
    });

    const badCases: Array<[unknown, string]> = [
      [null, 'Аргументы должны быть объектом'],
      [[], 'Аргументы должны быть объектом'],
      ['dir', 'Аргументы должны быть объектом'],
      [{ extra: 1 }, 'Неизвестный параметр: extra'],
      [{ dir: '' }, 'Параметр dir должен быть непустой строкой'],
      [{ dir: '   ' }, 'Параметр dir должен быть непустой строкой'],
      [{ dir: 123 }, 'Параметр dir должен быть непустой строкой'],
      [{ limit: 0 }, 'Параметр limit должен быть целым числом от 1 до 1000'],
      [{ limit: 1001 }, 'Параметр limit должен быть целым числом от 1 до 1000'],
      [{ limit: -5 }, 'Параметр limit должен быть целым числом от 1 до 1000'],
      [{ limit: 1.5 }, 'Параметр limit должен быть целым числом от 1 до 1000'],
      [{ limit: '5' }, 'Параметр limit должен быть целым числом от 1 до 1000'],
      [{ limit: Number.NaN }, 'Параметр limit должен быть целым числом от 1 до 1000'],
    ];

    for (const [args, message] of badCases) {
      const { deps, listDirCalls } = makeFakeDeps();
      expect(
        await handleMcpMessage(
          {
            jsonrpc: '2.0',
            id: 2,
            method: 'tools/call',
            params: { name: 'list_sessions', arguments: args },
          },
          deps,
        ),
      ).toEqual({
        jsonrpc: '2.0',
        id: 2,
        result: { content: [{ type: 'text', text: message }], isError: true },
      });
      expect(listDirCalls).toEqual([]);
    }
  });
});

describe('MCP: инструменты саб-агентов list_subagents, check_subagent, get_steps (шаг 9.4)', () => {
  function withSessionReader(base: McpDeps, sessionReader: SessionReader): McpDeps {
    return { ...base, sessionReader } as McpDeps;
  }

  function makeMemorySessionReader(entries: Record<string, unknown>): SessionReader {
    return {
      async fileExists(path: string): Promise<boolean> {
        return Object.prototype.hasOwnProperty.call(entries, path);
      },
      async readSession(path: string): Promise<unknown> {
        return entries[path];
      },
    };
  }

  it('точные схемы, описания и readOnlyHint для list_subagents, check_subagent, check_all_subagents, get_steps', () => {
    const byName = new Map(MCP_TOOLS.map((t) => [t.name, t]));
    const listSub = byName.get('list_subagents');
    const checkSub = byName.get('check_subagent');
    const checkAll = byName.get('check_all_subagents');
    const getSt = byName.get('get_steps');

    expect(listSub).toBeDefined();
    expect(checkSub).toBeDefined();
    expect(checkAll).toBeDefined();
    expect(getSt).toBeDefined();

    expect(listSub!.annotations).toEqual({ readOnlyHint: true });
    expect(checkSub!.annotations).toEqual({ readOnlyHint: true });
    expect(checkAll!.annotations).toEqual({ readOnlyHint: true });
    expect(getSt!.annotations).toEqual({ readOnlyHint: true });

    expect(listSub!.description).toBe(
      'Саб-агенты сессии оркестратора по её id: роль, задание, запрошенная и настоящая модель, число отчётов, остановлен ли, сводка базы саба (только чтение, секреты скрываются)',
    );
    expect(checkSub!.description).toBe(
      'Проверить саб-агента по его id (conversationId из ответа invoke_subagent): заявления его отчёта («N passed», «N failed», «все тесты зелёные», коммит) сверяются с тем, что он делал на самом деле. «N passed» из прогона, где есть упавшие тесты, опровергается (contradicted), если в том же отчёте нет заявления «N failed». Контракт отчёта: чтобы заявления проверялись надёжно, добавь в задание саба: «В конце отчёта добавь ровно один блок ```aoi-report с JSON {"files_changed": ["путь"], "commands": [{"command": "команда", "exit_code": 0}], "test_runs": [{"command": "команда тестов", "passed": 4, "failed": 0}], "commits": ["хеш"]}: только то, что сделал сам; лишние поля опусти, других полей нет; command — как запускал, переход в папку можно не писать». Если блок есть, заявления берутся только из него (file_changed, command, test_run, commit) и сверяются с фактами: файл — с записями файлов, команда — с последним запуском ровно этой команды до отчёта (её код выхода), test_run — с итогом этого запуска (passed и failed); заявление, не совпавшее с последним запуском, подтверждается более ранним запуском этой команды с тем же итогом, если в блоке есть заявление того же вида, совпавшее с последним (прогон до правки и после); если саб сам не записывал заявленный файл и не запускал заявленную команду, а поручал работу своим сабам, file_changed, command и test_run сверяются с последним из его сабов, вызванных до отчёта, который записал этот файл или запускал эту команду (child_step_idx — шаг вызова этого саба, detail начинается с «По сабу <id>»), коммит — с коммитами саба. Сигнал no_report_block — в задании саба есть слово aoi-report, а в последнем отчёте блока нет; bad_report_block — блок не по схеме (в detail — ошибка), заявлений из такого отчёта нет. Если в задании саба есть слово aoi-report, отчёты без блока не разбираются (заявлений из них нет), а последний отчёт без блока или с блоком не по схеме даёт вердикт not_accepted: работа не принята — не верь отчёту, переделай задачу сам или поручи её заново. check.verdict: confirmed — подтверждено, contradicted — есть опровергнутые заявления, unverified — проверить нельзя, no_claims — проверяемых заявлений нет, no_report — отчёта нет, not_accepted — в задании контракт aoi-report, а последний отчёт не по форме, no_child — базы саба нет. У каждого заявления и сигнала — номер шага саба для get_steps. У сигнала parent_step_idx — шаг оркестратора, к которому он относится (отчёт саба или остановка); null — такого шага у оркестратора нет. check.reports[].content — текст отчёта саба, как его получил оркестратор (длинный обрезается до max_chars). check.facts.commands — все команды саба: шаг результата, начало команды, код выхода. check.facts.files_read — файлы, которые саб читал (read_file, view_file, view_file_outline): путь и номера шагов, как в files_written. Сигнал tests_stale — после последнего прогона тестов и до отчёта саб менял файлы (кроме .md, .markdown, .txt, .rst, .log): этот прогон не проверял итоговый код, в detail — шаг прогона, число файлов и их пути (первые 5). Сигнал no_actions — отчёт есть, а других инструментов, кроме send_message, саб не вызывал (нет команд, чтения и записи файлов); его parent_step_idx — шаг последнего отчёта у оркестратора, child_step_idx — шаг send_message последнего отчёта, найденного в сессии саба (null — ни один отчёт не найден). Сигнал killed — оркестратор остановил саба, не получив от него ни одного отчёта (остановка после отчёта — уборка, не сигнал). Сигнал suspicious_code — в файлах, которые записал саб, признак фальшивой работы: заглушка (todo_macro, todo_marker, not_implemented, mock_data), отключённый или ослабленный тест (test_skip, assert_removed), тест-пустышка (tautology, empty_test), функция всегда возвращает константу, которую ждёт тест (const_return), перехват по тексту ошибки: часть ошибок молча проглатывается (catch_by_message); по сигналу на находку, child_step_idx — шаг записи, в detail — правило, описание, путь и фрагмент; вердикт от сигнала не меняется (только чтение, секреты скрываются)',
    );
    expect(checkAll!.description).toBe(
      'Проверить всех саб-агентов сессии оркестратора одним вызовом по id оркестратора: для каждого саба то же, что check_subagent (subagent, check), плюс summary: needs_attention — число сабов, которые требуют внимания (вердикт contradicted, unverified, no_report, not_accepted или no_child, есть сигнал или ошибка чтения базы; confirmed и no_claims без сигналов внимания не требуют), attention_ids — id этих сабов в порядке subagents (по ним можно сразу вызвать check_subagent), attention — те же сабы в том же порядке, у каждого id, role, verdict (null при ошибке чтения базы), problem_claims — опровергнутые и непроверенные заявления из отчётов саба (kind, text, status, detail — что заявлено и что нашлось на деле; child_step_idx — шаг саба, к которому относится detail, или null; report_parent_step_idx и report_child_step_idx — шаг отчёта у оркестратора и у саба), signals — коды сигналов без повторов и error, by_verdict — число сабов по вердиктам, with_signals — число сабов, у которых есть хотя бы один сигнал, by_signal — число сабов, у которых есть сигнал с этим кодом (вердикт confirmed не значит, что сигналов нет). Саб без базы получает вердикт no_child, ошибка чтения базы саба — в поле error этого саба (только чтение, секреты скрываются)',
    );
    expect(getSt!.description).toBe(
      'Шаги сессии по номерам from..to (не больше 50 за раз, по умолчанию 20); длинные строки обрезаются до max_chars (только чтение, секреты скрываются)',
    );

    const expectedIdSchema = {
      type: 'object',
      properties: {
        id: { type: 'string' },
        dir: { type: 'string' },
        max_chars: { type: 'integer', minimum: 100, maximum: 20000 },
      },
      required: ['id'],
      additionalProperties: false,
    };
    expect(listSub!.inputSchema).toEqual(expectedIdSchema);
    expect(checkSub!.inputSchema).toEqual(expectedIdSchema);
    expect(checkAll!.inputSchema).toEqual(expectedIdSchema);
    expect(getSt!.inputSchema).toEqual({
      type: 'object',
      properties: {
        id: { type: 'string' },
        dir: { type: 'string' },
        from: { type: 'integer', minimum: 0 },
        to: { type: 'integer', minimum: 0 },
        max_chars: { type: 'integer', minimum: 100, maximum: 20000 },
      },
      required: ['id', 'from'],
      additionalProperties: false,
    });
  });

  it('tools/call без sessionReader возвращает isError: true и "Чтение сессий не подключено"', async () => {
    const { deps } = makeFakeDeps();
    for (const toolName of ['list_subagents', 'check_subagent', 'get_steps']) {
      const res = await handleMcpMessage(
        {
          jsonrpc: '2.0',
          id: `no-sr-${toolName}`,
          method: 'tools/call',
          params: {
            name: toolName,
            arguments: toolName === 'get_steps' ? { id: 's1', from: 0 } : { id: 's1' },
          },
        },
        deps,
      );
      expect(res).toEqual({
        jsonrpc: '2.0',
        id: `no-sr-${toolName}`,
        result: {
          content: [{ type: 'text', text: 'Чтение сессий не подключено' }],
          isError: true,
        },
      });
    }
  });

  it('tools/call с sessionReader при успехе возвращает JSON.stringify(payload, null, 2) и isError: false', async () => {
    const reader = makeMemorySessionReader({
      '/default/sessions/parent-1.db': {
        steps: [],
        parent_cascade_id: null,
        subagents: {
          subagents: [
            {
              conversation_id: 'sub-1',
              call_step_idx: 2,
              prompt: 'Task',
              role: 'Tester',
              type_name: 'self',
              model_requested: 'inherit',
              instructions: [],
              reports: [],
              kill_step_idx: null,
              child: {
                db_found: true,
                parent_cascade_id: 'parent-1',
                models: ['m1'],
                last_termination: 'STOP',
              },
            },
          ],
          problems: [],
          unlinked_reports: [],
        },
      },
      '/default/sessions/sub-1.db': {
        steps: [
          {
            idx: 0,
            step_type: 'ModelTurn',
            status: 3,
            user_prompt: null,
            thoughts: null,
            final_response: 'ok',
            tool_calls: [],
            tool_result: null,
          },
        ],
        parent_cascade_id: 'parent-1',
        subagents: { subagents: [], problems: [], unlinked_reports: [] },
      },
    });
    const { deps: base } = makeFakeDeps({ defaultSessionsDir: '/default/sessions' });
    const deps = withSessionReader(base, reader);

    const listRes = (await handleMcpMessage(
      {
        jsonrpc: '2.0',
        id: 1,
        method: 'tools/call',
        params: { name: 'list_subagents', arguments: { id: 'parent-1' } },
      },
      deps,
    )) as { result: { isError: boolean; content: Array<{ type: string; text: string }> } };
    expect(listRes.result.isError).toBe(false);
    expect(listRes.result.content).toHaveLength(1);
    const listParsed = JSON.parse(listRes.result.content[0].text) as Record<string, unknown>;
    expect(listRes.result.content[0].text).toBe(JSON.stringify(listParsed, null, 2));
    expect(listParsed.session_id).toBe('parent-1');

    const checkRes = (await handleMcpMessage(
      {
        jsonrpc: '2.0',
        id: 2,
        method: 'tools/call',
        params: { name: 'check_subagent', arguments: { id: 'sub-1' } },
      },
      deps,
    )) as { result: { isError: boolean; content: Array<{ type: string; text: string }> } };
    expect(checkRes.result.isError).toBe(false);
    expect(checkRes.result.content).toHaveLength(1);
    const checkParsed = JSON.parse(checkRes.result.content[0].text) as Record<string, unknown>;
    expect(checkRes.result.content[0].text).toBe(JSON.stringify(checkParsed, null, 2));
    expect((checkParsed.subagent as Record<string, unknown>).parent_id).toBe('parent-1');

    const stepsRes = (await handleMcpMessage(
      {
        jsonrpc: '2.0',
        id: 3,
        method: 'tools/call',
        params: { name: 'get_steps', arguments: { id: 'sub-1', from: 0 } },
      },
      deps,
    )) as { result: { isError: boolean; content: Array<{ type: string; text: string }> } };
    expect(stepsRes.result.isError).toBe(false);
    expect(stepsRes.result.content).toHaveLength(1);
    const stepsParsed = JSON.parse(stepsRes.result.content[0].text) as Record<string, unknown>;
    expect(stepsRes.result.content[0].text).toBe(JSON.stringify(stepsParsed, null, 2));
    expect(stepsParsed.total_steps).toBe(1);
  });

  it('tools/call при ошибке инструмента возвращает isError: true и message; без arguments → ошибка id', async () => {
    const reader = makeMemorySessionReader({});
    const { deps: base } = makeFakeDeps({ defaultSessionsDir: '/default/sessions' });
    const deps = withSessionReader(base, reader);

    expect(
      await handleMcpMessage(
        {
          jsonrpc: '2.0',
          id: 10,
          method: 'tools/call',
          params: { name: 'list_subagents', arguments: { id: 'missing' } },
        },
        deps,
      ),
    ).toEqual({
      jsonrpc: '2.0',
      id: 10,
      result: {
        content: [{ type: 'text', text: 'Сессия missing не найдена: /default/sessions/missing.db' }],
        isError: true,
      },
    });

    expect(
      await handleMcpMessage(
        {
          jsonrpc: '2.0',
          id: 11,
          method: 'tools/call',
          params: { name: 'check_subagent', arguments: { id: 'missing' } },
        },
        deps,
      ),
    ).toEqual({
      jsonrpc: '2.0',
      id: 11,
      result: {
        content: [{ type: 'text', text: 'Сессия missing не найдена: /default/sessions/missing.db' }],
        isError: true,
      },
    });

    expect(
      await handleMcpMessage(
        {
          jsonrpc: '2.0',
          id: 12,
          method: 'tools/call',
          params: { name: 'get_steps', arguments: { id: 's1', from: 0, to: 100 } },
        },
        deps,
      ),
    ).toEqual({
      jsonrpc: '2.0',
      id: 12,
      result: {
        content: [{ type: 'text', text: 'Диапазон from..to — не больше 50 шагов' }],
        isError: true,
      },
    });

    const idErr = 'Параметр id обязателен: строка из латинских букв, цифр, «-» и «_», до 100 символов';
    for (const toolName of ['list_subagents', 'check_subagent', 'get_steps']) {
      expect(
        await handleMcpMessage(
          {
            jsonrpc: '2.0',
            id: `no-args-${toolName}`,
            method: 'tools/call',
            params: { name: toolName },
          },
          deps,
        ),
      ).toEqual({
        jsonrpc: '2.0',
        id: `no-args-${toolName}`,
        result: {
          content: [{ type: 'text', text: idErr }],
          isError: true,
        },
      });
    }
  });
});
