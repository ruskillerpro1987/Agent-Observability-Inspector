// CONTRACT-STUB
export const MCP_SERVER_NAME = 'aoi';

export const MCP_PROTOCOL_VERSIONS = [
  '2024-11-05',
  '2025-03-26',
  '2025-06-18',
  '2025-11-25',
] as const;

export interface McpTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations: { readOnlyHint: true };
}

export const MCP_TOOLS: readonly McpTool[] = [
  {
    name: 'audit_session',
    description: 'Запустить аудит сессии агента (только чтение, секреты всегда скрываются)',
    inputSchema: {
      type: 'object',
      properties: {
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
      },
      required: ['path'],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
  },
  {
    name: 'list_sessions',
    description: 'Показать доступные файлы сессий (.db) в указанной или стандартной папке',
    inputSchema: {
      type: 'object',
      properties: {
        dir: { type: 'string' },
        limit: { type: 'integer', minimum: 1, maximum: 1000 },
      },
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
  },
];

export interface AuditRunResult {
  exitCode: number | null;
  stdout: string;
  stderr: string;
}

export interface DirEntry {
  name: string;
  path: string;
  isFile: boolean;
  sizeBytes: number;
  modifiedMs: number;
}

export interface McpDeps {
  version: string;
  defaultSessionsDir: string;
  runAudit(argv: string[]): Promise<AuditRunResult>;
  listDir(dir: string): Promise<DirEntry[]>;
}

export type BuildArgvResult = { ok: true; argv: string[] } | { ok: false; message: string };

export function buildAuditArgv(args: unknown): BuildArgvResult {
  void args;
  throw new Error('not implemented');
}

export async function handleMcpMessage(msg: unknown, deps: McpDeps): Promise<object | null> {
  void msg;
  void deps;
  throw new Error('not implemented');
}

export async function handleMcpLine(line: string, deps: McpDeps): Promise<string | null> {
  void line;
  void deps;
  throw new Error('not implemented');
}
