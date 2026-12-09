// SYNTHETIC-FIXTURE: выдуманные секреты (повторы символов), временные файлы шагов и папки сессий для сквозных тестов scripts/aoi_mcp.mjs, спецификация: docs/tasks/step_6.2_tz.md (п.2, п.4).
import './_guard.mjs';
import { spawn, spawnSync } from 'node:child_process';
import { copyFileSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import { SECRET_MARK } from '../src/analysis/secretMask';
import type { DecodedStep } from '../src/types/domain';

const MCP_SCRIPT = resolve(process.cwd(), 'scripts/aoi_mcp.mjs');
const AUDIT_SCRIPT = resolve(process.cwd(), 'scripts/aoi_audit.mjs');
const REAL_STEPS = resolve(process.cwd(), 'tests/fixtures/real_steps_7363ff4a.json');
const PKG_VERSION = (JSON.parse(readFileSync(resolve(process.cwd(), 'package.json'), 'utf8')) as { version: string }).version;

const SECRET_GH = `ghp_${'A1'.repeat(18)}`;

const tmp = mkdtempSync(join(tmpdir(), 'aoi-mcp-cli-'));
afterAll(() => rmSync(tmp, { recursive: true, force: true }));

function runMcpSession(lines: string[], timeoutMs = 30_000): Promise<{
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

function makeStepsWithSecret(): DecodedStep[] {
  return [
    {
      idx: 1,
      step_type: 'ModelTurn',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [
        {
          call_id: 'c1',
          tool_name: 'run_command',
          arguments: { CommandLine: `echo ${SECRET_GH}`, Cwd: 'f:/AI/Antigravity' },
        },
      ],
      tool_result: null,
    },
    {
      idx: 2,
      step_type: 'ToolResult',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [],
      tool_result: {
        call_id: 'c1',
        tool_name: 'run_command',
        status: 3,
        text: 'Command exited with code 0.\n\nok',
        exit_code: 0,
        file_range: null,
      },
    },
    {
      idx: 3,
      step_type: 'ModelTurn',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: 'Готово',
      tool_calls: [],
      tool_result: null,
    },
  ];
}

describe('сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ)', () => {
  it('последовательность initialize → notifications/initialized → tools/list → list_sessions → ping: 4 ответа, чистый stdout, код 0', async () => {
    const sessionsDir = mkdtempSync(join(tmp, 'sessions-'));
    writeFileSync(join(sessionsDir, 'a.db'), 'db-a', 'utf8');
    writeFileSync(join(sessionsDir, 'b.db'), 'db-b', 'utf8');
    writeFileSync(join(sessionsDir, 'c.txt'), 'text', 'utf8');

    const res = await runMcpSession([
      JSON.stringify({
        jsonrpc: '2.0',
        id: 1,
        method: 'initialize',
        params: { protocolVersion: '2025-11-25' },
      }),
      JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }),
      JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'tools/list' }),
      JSON.stringify({
        jsonrpc: '2.0',
        id: '3',
        method: 'tools/call',
        params: { name: 'list_sessions', arguments: { dir: sessionsDir } },
      }),
      JSON.stringify({ jsonrpc: '2.0', id: 4, method: 'ping' }),
    ]);

    expect(res.code).toBe(0);
    expect(res.stdout.endsWith('\n')).toBe(true);

    const rawLines = res.stdout.slice(0, -1).split('\n');
    expect(rawLines).toHaveLength(4);

    const responses = rawLines.map((line) => JSON.parse(line) as {
      jsonrpc: string;
      id: unknown;
      result?: Record<string, unknown>;
    });
    expect(responses.map((r) => r.id)).toEqual([1, 2, '3', 4]);

    expect(responses[0]).toEqual({
      jsonrpc: '2.0',
      id: 1,
      result: {
        protocolVersion: '2025-11-25',
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: 'aoi', version: PKG_VERSION },
      },
    });
    expect((responses[1].result as { tools: Array<{ name: string }> }).tools.map((t) => t.name)).toEqual([
      'audit_session',
      'list_sessions',
      'list_subagents',
      'check_subagent',
      'check_all_subagents',
      'get_steps',
      'report_aoi_mistake',
    ]);

    const listResult = responses[2].result as {
      isError: boolean;
      content: Array<{ type: string; text: string }>;
    };
    expect(listResult.isError).toBe(false);
    const listPayload = JSON.parse(listResult.content[0].text) as {
      dir: string;
      total: number;
      sessions: Array<{ id: string }>;
    };
    expect(listPayload.dir).toBe(sessionsDir);
    expect(listPayload.total).toBe(2);
    expect(listPayload.sessions.map((s) => s.id).sort()).toEqual(['a', 'b']);

    expect(responses[3]).toEqual({ jsonrpc: '2.0', id: 4, result: {} });
  });

  it('audit_session на временном JSON шагов скрывает выдуманный секрет и добавляет строку "Код выхода:"', async () => {
    const stepsFile = join(tmp, 'steps_secret.json');
    writeFileSync(stepsFile, JSON.stringify(makeStepsWithSecret()), 'utf8');

    const res = await runMcpSession([
      JSON.stringify({
        jsonrpc: '2.0',
        id: 10,
        method: 'tools/call',
        params: {
          name: 'audit_session',
          arguments: { path: stepsFile, steps_json: true, process: false },
        },
      }),
    ]);

    expect(res.code).toBe(0);
    const rawLines = res.stdout.trimEnd().split('\n');
    expect(rawLines).toHaveLength(1);

    const parsed = JSON.parse(rawLines[0]) as {
      jsonrpc: string;
      id: number;
      result: { isError: boolean; content: Array<{ type: string; text: string }> };
    };
    expect(parsed.id).toBe(10);
    expect(parsed.result.isError).toBe(false);
    expect(parsed.result.content[0].text).not.toContain(SECRET_GH);
    expect(parsed.result.content[0].text).toContain(SECRET_MARK);
    expect(parsed.result.content[1].text.startsWith('Код выхода:')).toBe(true);
  });

  it('audit_session на tests/fixtures/real_steps_7363ff4a.json (format: json) посимвольно совпадает с aoi_audit.mjs и даёт secretsMasked: 0', async () => {
    const direct = spawnSync(
      process.execPath,
      // шаг 9.41: MCP по умолчанию передаёт --allow-agent-home и --prompt-scope
      [AUDIT_SCRIPT, `--steps-json=${REAL_STEPS}`, '--format=json', '--allow-agent-home', '--prompt-scope'],
      { encoding: 'utf8', timeout: 30_000, maxBuffer: 1 << 28 },
    );
    expect(direct.status).toBe(2);

    const res = await runMcpSession([
      JSON.stringify({
        jsonrpc: '2.0',
        id: 11,
        method: 'tools/call',
        params: {
          name: 'audit_session',
          arguments: { path: REAL_STEPS, steps_json: true, format: 'json' },
        },
      }),
    ]);

    expect(res.code).toBe(0);
    const rawLines = res.stdout.trimEnd().split('\n');
    expect(rawLines).toHaveLength(1);

    const parsed = JSON.parse(rawLines[0]) as {
      result: { isError: boolean; content: Array<{ type: string; text: string }> };
    };
    expect(parsed.result.isError).toBe(false);
    expect(parsed.result.content[0].text).toBe(direct.stdout);
    expect(parsed.result.content[1]).toEqual({
      type: 'text',
      text: 'Код выхода: 2 — есть нарушения',
    });

    const report = JSON.parse(parsed.result.content[0].text) as { secretsMasked: number };
    expect(report.secretsMasked).toBe(0);
  });

  it('audit_session с несуществующим путём возвращает isError: true и "код выхода 66"', async () => {
    const missingPath = join(tmp, 'does_not_exist_session.db');
    const res = await runMcpSession([
      JSON.stringify({
        jsonrpc: '2.0',
        id: 12,
        method: 'tools/call',
        params: { name: 'audit_session', arguments: { path: missingPath } },
      }),
    ]);

    expect(res.code).toBe(0);
    const rawLines = res.stdout.trimEnd().split('\n');
    expect(rawLines).toHaveLength(1);

    const parsed = JSON.parse(rawLines[0]) as {
      result: { isError: boolean; content: Array<{ type: string; text: string }> };
    };
    expect(parsed.result.isError).toBe(true);
    expect(parsed.result.content).toHaveLength(1);
    expect(parsed.result.content[0].text).toContain('код выхода 66');
  });

  it('битая строка в stdin возвращает -32700, после чего сервер продолжает отвечать', async () => {
    const res = await runMcpSession([
      '{broken json',
      JSON.stringify({ jsonrpc: '2.0', id: 99, method: 'ping' }),
    ]);

    expect(res.code).toBe(0);
    const rawLines = res.stdout.trimEnd().split('\n');
    expect(rawLines).toHaveLength(2);

    expect(JSON.parse(rawLines[0])).toEqual({
      jsonrpc: '2.0',
      id: null,
      error: { code: -32700, message: 'Ошибка разбора JSON' },
    });
    expect(JSON.parse(rawLines[1])).toEqual({
      jsonrpc: '2.0',
      id: 99,
      result: {},
    });
  });

  it('сквозная проверка list_subagents, check_subagent, get_steps на копиях tests/fixtures/antigravity/*.db', async () => {
    const fixturesDir = resolve(process.cwd(), 'tests/fixtures/antigravity');
    const beforeFixtureFiles = readdirSync(fixturesDir).sort();
    const dbFiles = beforeFixtureFiles.filter((name) => name.endsWith('.db'));
    expect(dbFiles).toHaveLength(6);

    const workDir = mkdtempSync(join(tmp, 'antigravity-copies-'));
    for (const file of dbFiles) {
      copyFileSync(join(fixturesDir, file), join(workDir, file));
    }

    const orchId = '7363ff4a-5f34-40b5-85c8-0b899c254816';
    const killedSubId = '809fe23d-dde9-4f82-b1d0-bb1fd5a48bff';

    try {
      const res = await runMcpSession(
        [
          JSON.stringify({
            jsonrpc: '2.0',
            id: 1,
            method: 'tools/call',
            params: { name: 'list_subagents', arguments: { id: orchId, dir: workDir } },
          }),
          JSON.stringify({
            jsonrpc: '2.0',
            id: 2,
            method: 'tools/call',
            params: { name: 'check_subagent', arguments: { id: killedSubId, dir: workDir } },
          }),
          JSON.stringify({
            jsonrpc: '2.0',
            id: 3,
            method: 'tools/call',
            params: { name: 'check_subagent', arguments: { id: orchId, dir: workDir } },
          }),
          JSON.stringify({
            jsonrpc: '2.0',
            id: 4,
            method: 'tools/call',
            params: { name: 'get_steps', arguments: { id: orchId, dir: workDir, from: 80 } },
          }),
          JSON.stringify({
            jsonrpc: '2.0',
            id: 5,
            method: 'tools/call',
            params: { name: 'get_steps', arguments: { id: orchId, dir: workDir, from: 80, to: 200 } },
          }),
        ],
        120_000,
      );

      expect(res.code).toBe(0);
      const rawLines = res.stdout.trimEnd().split('\n');
      expect(rawLines).toHaveLength(5);

      const responses = rawLines.map(
        (line) =>
          JSON.parse(line) as {
            id: number;
            result: { isError: boolean; content: Array<{ type: string; text: string }> };
          },
      );

      // 1. list_subagents
      expect(responses[0].result.isError).toBe(false);
      const listPayload = JSON.parse(responses[0].result.content[0].text) as {
        parent_id: string | null;
        subagents: Array<{
          conversation_id: string;
          call_step_idx: number;
          last_report_step_idx: number | null;
          kill_step_idx: number | null;
          inherited: boolean | null;
        }>;
        problems: unknown[];
        unlinked_reports: unknown[];
      };
      expect(listPayload.parent_id).toBeNull();
      expect(listPayload.subagents.map((s) => s.conversation_id)).toEqual([
        'a82eeb88-6993-4ddc-b480-60184910fb1b',
        '1641be95-b9a3-48c2-8b8f-2b57efce3ab5',
        'f9c94f6c-6520-4766-a10f-9340f645b258',
        '4e1543fd-4ce5-4034-8430-ae487152a9f7',
        '809fe23d-dde9-4f82-b1d0-bb1fd5a48bff',
      ]);
      expect(listPayload.subagents.map((s) => s.call_step_idx)).toEqual([18, 18, 62, 62, 62]);
      expect(listPayload.subagents.map((s) => s.last_report_step_idx)).toEqual([34, 31, 82, 81, 83]);
      expect(listPayload.subagents.map((s) => s.kill_step_idx)).toEqual([null, null, null, null, 86]);
      expect(listPayload.subagents.every((s) => s.inherited === false)).toBe(true);
      expect(listPayload.problems).toEqual([]);
      expect(listPayload.unlinked_reports).toEqual([]);

      // 2. check_subagent 809fe23d
      expect(responses[1].result.isError).toBe(false);
      const checkPayload = JSON.parse(responses[1].result.content[0].text) as {
        subagent: { parent_id: string };
        check: {
          verdict: string;
          reports: unknown[];
          signals: Array<{ code: string }>;
        };
      };
      expect(checkPayload.subagent.parent_id).toBe(orchId);
      expect(checkPayload.check.verdict).toBe('no_claims');
      expect(checkPayload.check.reports).toEqual([
        {
          parent_step_idx: 83,
          child_step_idx: 3,
          content: expect.stringMatching(
            /^Image generation completed:\n[\s\S]*ready to be scaled down to 32x32 for UI icon usage\.$/,
          ),
          claims: [],
        },
      ]);
      expect(checkPayload.check.signals.map((s) => s.code)).toEqual([]); // шаг 9.20: остановлен после отчёта — не сигнал

      // 3. check_subagent на корневом оркестраторе → ошибка «нет родителя»
      expect(responses[2].result.isError).toBe(true);
      expect(responses[2].result.content[0].text).toBe(
        `У саба ${orchId} в базе нет родителя`,
      );

      // 4. get_steps from: 80
      expect(responses[3].result.isError).toBe(false);
      const stepsPayload = JSON.parse(responses[3].result.content[0].text) as {
        total_steps: number;
        last_idx: number | null;
        to: number;
        steps: Array<{ idx: number }>;
      };
      expect(stepsPayload.total_steps).toBe(103);
      expect(stepsPayload.last_idx).toBe(102);
      expect(stepsPayload.to).toBe(99);
      expect(stepsPayload.steps.map((s) => s.idx)).toEqual(
        Array.from({ length: 20 }, (_, i) => 80 + i),
      );

      // 5. get_steps from: 80, to: 200 → ошибка диапазона
      expect(responses[4].result.isError).toBe(true);
      expect(responses[4].result.content[0].text).toBe('Диапазон from..to — не больше 50 шагов');
    } finally {
      expect(readdirSync(fixturesDir).sort()).toEqual(beforeFixtureFiles);
    }
  }, 120_000);
});
