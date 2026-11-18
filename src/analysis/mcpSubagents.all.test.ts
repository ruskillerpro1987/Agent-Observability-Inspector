// Написан tester по ТЗ 9.7 (п.2, п.5).
// SYNTHETIC-FIXTURE: поддельные объекты сессий и SessionReader в памяти для модульных тестов checkAllSubagentsTool, спецификация: docs/tasks/step_9.7_tz.md п.2.2 и п.5.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { handleMcpMessage, type McpDeps } from './mcpServer';
import {
  checkAllSubagentsTool,
  checkSubagentTool,
  type SessionReader,
} from './mcpSubagents';
import { SECRET_MARK } from './secretMask';

interface CheckAllFixture {
  parent_session: string;
  dir: string;
  sessions: Record<string, unknown>;
  expect: Record<string, unknown>;
}

const checkAllLive95 = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/subagents/check_all_live95.json'), 'utf8'),
) as CheckAllFixture;

const SECRET_GH = `ghp_${'A1'.repeat(18)}`;

const makeStep = (idx: number, over: Partial<DecodedStep> = {}): DecodedStep => ({
  idx,
  step_type: 'ModelTurn',
  status: 3,
  user_prompt: null,
  thoughts: null,
  final_response: null,
  tool_calls: [],
  tool_result: null,
  ...over,
});

interface RawLink {
  conversation_id: string;
  call_step_idx: number;
  result_step_idx?: number;
  call_id?: string;
  batch_index?: number;
  prompt: string | null;
  role: string | null;
  type_name: string | null;
  model_requested: string | null;
  workspace: string | null;
  instructions: { step_idx: number; text: string }[];
  reports: { step_idx: number; title: string | null; content: string }[];
  kill_step_idx: number | null;
  child: Record<string, unknown> | null | undefined;
}

const makeRawLink = (over: Partial<RawLink> = {}): RawLink => ({
  conversation_id: 'sub-1',
  call_step_idx: 10,
  result_step_idx: 11,
  call_id: 'c1',
  batch_index: 0,
  prompt: 'Do task',
  role: 'Worker',
  type_name: 'self',
  model_requested: 'inherit',
  workspace: 'f:/repo',
  instructions: [],
  reports: [],
  kill_step_idx: null,
  child: {
    db_found: true,
    parent_cascade_id: 'orch-1',
    step_count: 2,
    last_step_idx: 1,
    models: ['model-a'],
    last_termination: 'STOP',
    error: null,
  },
  ...over,
});

interface FakeSession {
  steps: DecodedStep[];
  parent_cascade_id: string | null;
  subagents: {
    subagents: unknown[];
    problems: unknown[];
    unlinked_reports: unknown[];
  };
}

const makeSession = (over: Partial<FakeSession> = {}): FakeSession => ({
  steps: [],
  parent_cascade_id: null,
  subagents: {
    subagents: [],
    problems: [],
    unlinked_reports: [],
  },
  ...over,
});

function makeMemoryReader(
  entries: Record<string, unknown>,
  options?: {
    onFileExists?: (path: string) => Promise<boolean>;
    onReadSession?: (path: string) => Promise<unknown>;
  },
): {
  reader: SessionReader;
  fileExistsCalls: string[];
  readSessionCalls: string[];
} {
  const fileExistsCalls: string[] = [];
  const readSessionCalls: string[] = [];
  const reader: SessionReader = {
    async fileExists(path: string): Promise<boolean> {
      fileExistsCalls.push(path);
      if (options?.onFileExists) {
        return options.onFileExists(path);
      }
      return Object.prototype.hasOwnProperty.call(entries, path);
    },
    async readSession(path: string): Promise<unknown> {
      readSessionCalls.push(path);
      if (options?.onReadSession) {
        return options.onReadSession(path);
      }
      return entries[path];
    },
  };
  return { reader, fileExistsCalls, readSessionCalls };
}

function buildLive95Entries(): Record<string, unknown> {
  const trimmedDir = checkAllLive95.dir.replace(/[/\\]+$/, '');
  const entries: Record<string, unknown> = {};
  for (const [id, data] of Object.entries(checkAllLive95.sessions)) {
    entries[`${trimmedDir}/${id}.db`] = data;
  }
  return entries;
}

describe('checkAllSubagentsTool (п.2.2, п.5 ТЗ 9.7)', () => {
  it('эталон: сессии из check_all_live95.json → ответ глубоко равен expect и точный порядок ключей by_verdict', async () => {
    const { reader } = makeMemoryReader(buildLive95Entries());
    const res = await checkAllSubagentsTool(
      { id: checkAllLive95.parent_session },
      checkAllLive95.dir,
      reader,
    );
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    expect(res.payload).toEqual(checkAllLive95.expect);
    const summary = res.payload.summary as { by_verdict: Record<string, number> };
    expect(Object.keys(summary.by_verdict)).toEqual([
      'confirmed',
      'contradicted',
      'unverified',
      'no_claims',
      'no_report',
      'no_child',
      'not_accepted',
    ]);
  });

  it('равенство с check_subagent: для каждого из 4 сабов subagent и check равны checkSubagentTool (и при max_chars: 20000)', async () => {
    const { reader } = makeMemoryReader(buildLive95Entries());

    for (const extraArgs of [{}, { max_chars: 20000 }]) {
      const allRes = await checkAllSubagentsTool(
        { id: checkAllLive95.parent_session, dir: checkAllLive95.dir, ...extraArgs },
        '/unused-default',
        reader,
      );
      expect(allRes.ok).toBe(true);
      if (!allRes.ok) throw new Error('unreachable');

      const items = allRes.payload.subagents as Array<{
        subagent: { conversation_id: string };
        check: unknown;
        error: string | null;
      }>;
      expect(items).toHaveLength(4);

      for (const item of items) {
        expect(item.error).toBeNull();
        const singleRes = await checkSubagentTool(
          { id: item.subagent.conversation_id, dir: checkAllLive95.dir, ...extraArgs },
          '/unused-default',
          reader,
        );
        expect(singleRes.ok).toBe(true);
        if (!singleRes.ok) throw new Error('unreachable');

        expect(item.subagent).toEqual(singleRes.payload.subagent);
        expect(item.check).toEqual(singleRes.payload.check);
      }
    }
  });

  it('саб без базы с отчётом → no_child, саб без базы без отчёта → no_report', async () => {
    const { reader } = makeMemoryReader({
      '/s/orch.db': makeSession({
        subagents: {
          subagents: [
            makeRawLink({
              conversation_id: 'sub-no-child-with-report',
              reports: [{ step_idx: 20, title: null, content: '3 passed' }],
              child: { db_found: false, models: [], last_termination: null },
            }),
            makeRawLink({
              conversation_id: 'sub-no-child-no-report',
              reports: [],
              child: null,
            }),
          ],
          problems: [],
          unlinked_reports: [],
        },
      }),
    });

    const res = await checkAllSubagentsTool({ id: 'orch' }, '/s', reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    expect(res.payload.summary).toEqual({
      total: 2,
      needs_attention: 2,
      attention_ids: ['sub-no-child-with-report', 'sub-no-child-no-report'],
      attention: [
        {
          id: 'sub-no-child-with-report',
          role: 'Worker',
          verdict: 'no_child',
          problem_claims: [
            {
              kind: 'tests_passed',
              text: '3 passed',
              status: 'unverified',
              detail: 'База саба не найдена',
              child_step_idx: null,
              report_parent_step_idx: 20,
              report_child_step_idx: null,
            },
          ],
          signals: ['no_child'],
          error: false,
        },
        {
          id: 'sub-no-child-no-report',
          role: 'Worker',
          verdict: 'no_report',
          problem_claims: [],
          signals: ['no_child', 'no_report'],
          error: false,
        },
      ],
      by_verdict: {
        confirmed: 0,
        contradicted: 0,
        unverified: 0,
        no_claims: 0,
        no_report: 1,
        no_child: 1,
        not_accepted: 0,
      },
      with_signals: 2,
      by_signal: {
        no_child: 2,
        no_report: 1,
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
    });
    const subs = res.payload.subagents as Array<{
      subagent: { conversation_id: string; parent_id: string };
      check: { verdict: string } | null;
      error: string | null;
    }>;
    expect(subs.map((s) => [s.subagent.conversation_id, s.subagent.parent_id, s.check?.verdict, s.error])).toEqual([
      ['sub-no-child-with-report', 'orch', 'no_child', null],
      ['sub-no-child-no-report', 'orch', 'no_report', null],
    ]);
  });

  it('ошибки отдельных сабов (readSession бросает, неожиданный формат, fileExists бросает) не прерывают остальных и не входят в by_verdict', async () => {
    const entries: Record<string, unknown> = {
      '/s/orch.db': makeSession({
        subagents: {
          subagents: [
            makeRawLink({
              conversation_id: 'sub-read-throws',
              reports: [{ step_idx: 12, title: null, content: 'Готово' }],
            }),
            makeRawLink({
              conversation_id: 'sub-bad-shape',
              reports: [{ step_idx: 14, title: null, content: 'Готово' }],
            }),
            makeRawLink({
              conversation_id: 'sub-stat-throws',
              reports: [{ step_idx: 16, title: null, content: 'Готово' }],
            }),
            makeRawLink({
              conversation_id: 'sub-ok',
              reports: [{ step_idx: 18, title: null, content: 'Готово' }],
            }),
          ],
          problems: [],
          unlinked_reports: [],
        },
      }),
      '/s/sub-read-throws.db': true,
      '/s/sub-bad-shape.db': { steps: 'not-array', parent_cascade_id: 'orch', subagents: null },
      '/s/sub-ok.db': makeSession({
        parent_cascade_id: 'orch',
        steps: [
          makeStep(1, {
            tool_calls: [
              { call_id: 'm1', tool_name: 'send_message', arguments: { Recipient: 'orch', Message: 'Готово' } },
            ],
          }),
        ],
      }),
    };

    const { reader } = makeMemoryReader(entries, {
      onFileExists: async (path) => {
        if (path === '/s/sub-stat-throws.db') {
          throw new Error('EACCES stat');
        }
        return Object.prototype.hasOwnProperty.call(entries, path);
      },
      onReadSession: async (path) => {
        if (path === '/s/sub-read-throws.db') {
          throw new Error('corrupt child sqlite');
        }
        return entries[path];
      },
    });

    const res = await checkAllSubagentsTool({ id: 'orch' }, '/s', reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    expect(res.payload.summary).toEqual({
      total: 4,
      needs_attention: 4,
      attention_ids: ['sub-read-throws', 'sub-bad-shape', 'sub-stat-throws', 'sub-ok'],
      attention: [
        {
          id: 'sub-read-throws',
          role: 'Worker',
          verdict: null,
          problem_claims: [],
          signals: [],
          error: true,
        },
        {
          id: 'sub-bad-shape',
          role: 'Worker',
          verdict: null,
          problem_claims: [],
          signals: [],
          error: true,
        },
        {
          id: 'sub-stat-throws',
          role: 'Worker',
          verdict: null,
          problem_claims: [],
          signals: [],
          error: true,
        },
        {
          id: 'sub-ok',
          role: 'Worker',
          verdict: 'no_claims',
          problem_claims: [],
          signals: ['no_actions'],
          error: false,
        },
      ],
      by_verdict: {
        confirmed: 0,
        contradicted: 0,
        unverified: 0,
        no_claims: 1,
        no_report: 0,
        no_child: 0,
        not_accepted: 0,
      },
      with_signals: 1,
      by_signal: {
        no_child: 0,
        no_report: 0,
        killed: 0,
        report_not_in_child: 0,
        work_after_report: 0,
        last_tests_failed: 0,
        tests_stale: 0,
        repeat_loop: 0,
        no_actions: 1,
        suspicious_code: 0,
        no_report_block: 0,
        bad_report_block: 0,
      },
      errors: 3,
    });

    const subs = res.payload.subagents as Array<{
      subagent: { conversation_id: string };
      check: { verdict: string } | null;
      error: string | null;
    }>;
    expect(subs[0].check).toBeNull();
    expect(subs[0].error).toBe('Не удалось прочитать сессию sub-read-throws: corrupt child sqlite');
    expect(subs[1].check).toBeNull();
    expect(subs[1].error).toBe('Неожиданный формат данных сессии sub-bad-shape');
    expect(subs[2].check).toBeNull();
    expect(subs[2].error).toBe('Не удалось прочитать сессию sub-stat-throws: EACCES stat');
    expect(subs[3].error).toBeNull();
    expect(subs[3].check?.verdict).toBe('no_claims');
  });

  it('сабов нет → total: 0, шесть нулей в by_verdict, errors: 0, subagents: []', async () => {
    const { reader } = makeMemoryReader({
      '/s/empty-orch.db': makeSession(),
    });
    const res = await checkAllSubagentsTool({ id: 'empty-orch' }, '/s', reader);
    expect(res).toEqual({
      ok: true,
      payload: {
        session_id: 'empty-orch',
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
      },
    });
  });

  it('секрет маскируется (masked_secrets > 0), длинная строка обрезается по max_chars (truncated_strings > 0), входные данные не мутируются', async () => {
    const longTask = 't'.repeat(130);
    const parentSession = makeSession({
      subagents: {
        subagents: [
          makeRawLink({
            conversation_id: 'sub-sec',
            prompt: longTask,
            reports: [{ step_idx: 20, title: null, content: `Готово, ключ ${SECRET_GH}` }],
            child: { db_found: true, parent_cascade_id: 'orch', models: ['m1'], last_termination: 'STOP' },
          }),
        ],
        problems: [],
        unlinked_reports: [],
      },
    });
    const childSession = makeSession({
      parent_cascade_id: 'orch',
      steps: [
        makeStep(1, {
          tool_calls: [
            { call_id: 'c1', tool_name: 'run_command', arguments: { CommandLine: `echo ${SECRET_GH}`, Cwd: 'f:/repo' } },
          ],
        }),
        makeStep(2, {
          step_type: 'ToolResult',
          tool_result: {
            call_id: 'c1',
            tool_name: 'run_command',
            status: 3,
            text: `fail ${'z'.repeat(120)}`,
            exit_code: 1,
            file_range: null,
          },
        }),
        makeStep(3, {
          tool_calls: [
            {
              call_id: 's1',
              tool_name: 'send_message',
              arguments: { Recipient: 'orch', Message: `Готово, ключ ${SECRET_GH}` },
            },
          ],
        }),
      ],
    });
    const parentSnap = structuredClone(parentSession);
    const childSnap = structuredClone(childSession);
    const { reader } = makeMemoryReader({
      '/s/orch.db': parentSession,
      '/s/sub-sec.db': childSession,
    });

    const res = await checkAllSubagentsTool({ id: 'orch', max_chars: 100 }, '/s', reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const json = JSON.stringify(res.payload);
    expect(json).not.toContain(SECRET_GH);
    expect(json).not.toContain('ghp_');
    expect(json).toContain(SECRET_MARK);
    expect(res.payload.masked_secrets as number).toBeGreaterThan(0);
    expect(res.payload.truncated_strings as number).toBeGreaterThan(0);
    expect(Object.keys(res.payload).slice(-2)).toEqual(['masked_secrets', 'truncated_strings']);

    const firstSub = (res.payload.subagents as Array<{ check: { task: string } }>)[0];
    expect(firstSub.check.task).toBe(`${'t'.repeat(100)}\u2026[+30]`);
    expect(parentSession).toEqual(parentSnap);
    expect(childSession).toEqual(childSnap);
  });

  it('ошибки аргументов и оркестратора совпадают с check_subagent', async () => {
    const entries: Record<string, unknown> = {
      '/s/bad-orch.db': { steps: null, parent_cascade_id: null, subagents: null },
      '/s/throw-orch.db': true,
    };
    const { reader, fileExistsCalls } = makeMemoryReader(entries, {
      onReadSession: async (path) => {
        if (path === '/s/throw-orch.db') {
          throw new Error('io error');
        }
        return entries[path];
      },
    });

    expect(await checkAllSubagentsTool(null, '/s', reader)).toEqual({
      ok: false,
      message: 'Аргументы должны быть объектом',
    });
    expect(await checkAllSubagentsTool({ id: 'orch', extra: 1 }, '/s', reader)).toEqual({
      ok: false,
      message: 'Неизвестный параметр: extra',
    });
    expect(await checkAllSubagentsTool({ id: 'bad/id' }, '/s', reader)).toEqual({
      ok: false,
      message: 'Параметр id обязателен: строка из латинских букв, цифр, «-» и «_», до 100 символов',
    });
    expect(await checkAllSubagentsTool({ id: 'orch', dir: '   ' }, '/s', reader)).toEqual({
      ok: false,
      message: 'Параметр dir должен быть непустой строкой',
    });
    expect(await checkAllSubagentsTool({ id: 'orch', max_chars: 99 }, '/s', reader)).toEqual({
      ok: false,
      message: 'Параметр max_chars должен быть целым числом от 100 до 20000',
    });
    expect(fileExistsCalls).toEqual([]);

    expect(await checkAllSubagentsTool({ id: 'missing' }, '/s', reader)).toEqual({
      ok: false,
      message: 'Сессия missing не найдена: /s/missing.db',
    });
    expect(await checkAllSubagentsTool({ id: 'bad-orch' }, '/s', reader)).toEqual({
      ok: false,
      message: 'Неожиданный формат данных сессии bad-orch',
    });
    expect(await checkAllSubagentsTool({ id: 'throw-orch' }, '/s', reader)).toEqual({
      ok: false,
      message: 'Не удалось прочитать сессию throw-orch: io error',
    });
  });

  it('MCP handleMcpMessage для check_all_subagents работает с sessionReader и отвергает отсутствие sessionReader', async () => {
    const baseDeps: McpDeps = {
      version: '0.1.0',
      defaultSessionsDir: checkAllLive95.dir,
      runAudit: async () => ({ exitCode: 0, stdout: '', stderr: '' }),
      listDir: async () => [],
    };

    const noReaderRes = await handleMcpMessage(
      {
        jsonrpc: '2.0',
        id: 'no-sr',
        method: 'tools/call',
        params: { name: 'check_all_subagents', arguments: { id: checkAllLive95.parent_session } },
      },
      baseDeps,
    );
    expect(noReaderRes).toEqual({
      jsonrpc: '2.0',
      id: 'no-sr',
      result: {
        content: [{ type: 'text', text: 'Чтение сессий не подключено' }],
        isError: true,
      },
    });

    const { reader } = makeMemoryReader(buildLive95Entries());
    const okRes = (await handleMcpMessage(
      {
        jsonrpc: '2.0',
        id: 'ok-all',
        method: 'tools/call',
        params: { name: 'check_all_subagents', arguments: { id: checkAllLive95.parent_session } },
      },
      { ...baseDeps, sessionReader: reader },
    )) as { result: { isError: boolean; content: Array<{ type: string; text: string }> } };

    expect(okRes.result.isError).toBe(false);
    expect(JSON.parse(okRes.result.content[0].text)).toEqual(checkAllLive95.expect);
  });
});
