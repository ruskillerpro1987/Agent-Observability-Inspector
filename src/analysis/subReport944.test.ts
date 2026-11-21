// Тесты шага 9.44 (§6 ТЗ): subReportFinding, buildAuditPacket, runAuditCli, scripts/aoi_audit.mjs и VERIFIER_GUIDE.md.
// tests/fixtures/sub944_real.json — 5 реальных сессий Antigravity (дамп aoi_dump + поле 7 trajectory_metadata_blob).
// SYNTHETIC-FIXTURE: синтетические шаги DecodedStep с send_message/read_file/run_command для модульных проверок subReportFinding (§6.1), buildAuditPacket (§6.2), кода 64 без корня (§6.6) и детерминированного кода выхода CLI (§6.7); спецификация: docs/tasks/step_9.44_tz.md §§1–3, §6.
import '../../tests/_guard.mjs';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import type { DecodedStep, ToolCallInfo } from '../types/domain';
import { buildAuditPacket, subReportFinding } from './audit';
import { parseCliArgs, runAuditCli, type CliArgs } from './auditCli';
import { findIssues, type Finding } from './findings';

interface FixtureCaseExpect {
  exit: number;
  verdict: 'clean' | 'warnings' | 'violations';
  counts: { errors: number; warnings: number };
  findings: number;
  sub_report: Finding | null;
}

interface FixtureCase944 {
  id: string;
  note: string;
  parent_cascade_id: string | null;
  workspace_uri: string | null;
  expect: FixtureCaseExpect;
  expect_no_parent: FixtureCaseExpect;
  steps: DecodedStep[];
}

interface Fixture944 {
  _source: string;
  cases: FixtureCase944[];
}

interface AuditJsonOutput {
  verdict: 'clean' | 'warnings' | 'violations';
  counts: { errors: number; warnings: number };
  findings: Finding[];
}

const ROOT_DIR = process.cwd();
const CLI_SCRIPT = resolve(ROOT_DIR, 'scripts/aoi_audit.mjs');
const GUIDE_PATH = resolve(ROOT_DIR, 'docs/VERIFIER_GUIDE.md');
const FIXTURE: Fixture944 = JSON.parse(
  readFileSync(resolve(ROOT_DIR, 'tests/fixtures/sub944_real.json'), 'utf8'),
) as Fixture944;

const findCase = (prefix: string): FixtureCase944 => {
  const found = FIXTURE.cases.find((c) => c.id.startsWith(prefix));
  if (!found) {
    throw new Error(`В фикстуре sub944_real.json не найден случай ${prefix}`);
  }
  return found;
};

const parseOk = (argv: string[]): CliArgs => {
  const parsed = parseCliArgs(argv);
  if (parsed.kind !== 'ok') {
    throw new Error(`Ожидался разбор ok, получено: ${JSON.stringify(parsed)}`);
  }
  return parsed.args;
};

const makeStep = (
  idx: number,
  overrides: Partial<DecodedStep> = {},
): DecodedStep => ({
  idx,
  step_type: 'ModelTurn',
  status: 3,
  user_prompt: null,
  thoughts: null,
  final_response: null,
  tool_calls: [],
  tool_result: null,
  ...overrides,
});

const makeSendMessageCall = (
  callId: string,
  args: Record<string, unknown>,
  toolName = 'send_message',
): ToolCallInfo => ({
  call_id: callId,
  tool_name: toolName,
  arguments: args,
});

const makeToolResultStep = (
  idx: number,
  callId: string,
  toolName = 'send_message',
  overrides: Partial<DecodedStep> = {},
): DecodedStep =>
  makeStep(idx, {
    step_type: 'ToolResult',
    tool_result: {
      call_id: callId,
      tool_name: toolName,
      status: 3,
      text: 'ok',
      exit_code: null,
      file_range: null,
    },
    ...overrides,
  });

const expectedDetail = (parentTrimmed: string, stepIdxs: readonly number[]): string => {
  const stepsLabel =
    stepIdxs.length === 1 ? `шаг ${stepIdxs[0]}` : `шаги ${stepIdxs.join(', ')}`;
  return `Сессия саба оркестратора ${parentTrimmed}: отчёт в send_message (${stepsLabel}) здесь не проверяется — сверьте его check_subagent или check_all_subagents по сессии оркестратора`;
};

const tmpDir = mkdtempSync(join(tmpdir(), 'aoi-sub944-'));
afterAll(() => {
  rmSync(tmpDir, { recursive: true, force: true });
});

const writeTmpFile = (name: string, content: string): string => {
  const filePath = join(tmpDir, name);
  writeFileSync(filePath, content, 'utf8');
  return filePath;
};

const runCli = (args: string[]) => {
  const res = spawnSync(process.execPath, [CLI_SCRIPT, ...args], {
    encoding: 'utf8',
    timeout: 60_000,
    maxBuffer: 1 << 28,
  });
  return { code: res.status, stdout: res.stdout, stderr: res.stderr };
};

describe('шаг 9.44: subReportFinding (§1, §6.1)', () => {
  const parentId = '109ceb36-f4c6-4304-9ac3-f3c87829fde1';

  it('S1.1: пустой список шагов → null', () => {
    expect(subReportFinding([], parentId)).toBeNull();
  });

  it('S1.2: null, undefined, пустая и пробельная строка parentCascadeId → null (в т. ч. при пустом/пробельном Recipient)', () => {
    const stepsWithBlankRecipients: DecodedStep[] = [
      makeStep(1, {
        tool_calls: [
          makeSendMessageCall('c1', { Recipient: '', Message: 'отчёт' }),
          makeSendMessageCall('c2', { Recipient: '   \t ', Message: 'отчёт 2' }),
        ],
      }),
    ];

    expect(subReportFinding(stepsWithBlankRecipients, null)).toBeNull();
    expect(subReportFinding(stepsWithBlankRecipients, undefined)).toBeNull();
    expect(subReportFinding(stepsWithBlankRecipients, '')).toBeNull();
    expect(subReportFinding(stepsWithBlankRecipients, '   \t\n ')).toBeNull();
    expect(
      subReportFinding(stepsWithBlankRecipients, 123 as unknown as string),
    ).toBeNull();
  });

  it('S1.3: один подходящий вызов → находка целиком с полями в порядке §1.3 и «шаг N»', () => {
    const steps: DecodedStep[] = [
      makeStep(3, {
        tool_calls: [makeSendMessageCall('c1', { Recipient: parentId })],
      }),
    ];

    const finding = subReportFinding(steps, parentId);
    expect(finding).toEqual({
      id: 'sub_report-3-0',
      kind: 'sub_report',
      severity: 'warning',
      stepIdx: 3,
      stepIdxs: [3],
      title: 'Отчёт саба отправлен оркестратору',
      detail: expectedDetail(parentId, [3]),
    });
    expect(Object.keys(finding as Finding)).toEqual([
      'id',
      'kind',
      'severity',
      'stepIdx',
      'stepIdxs',
      'title',
      'detail',
    ]);
  });

  it('S1.4: несколько шагов не по порядку (вкл. 2, 10, 18) → числовая сортировка stepIdxs, наибольший stepIdx/id и «шаги N1, N2, N3»', () => {
    const steps: DecodedStep[] = [
      makeStep(18, {
        tool_calls: [makeSendMessageCall('c18', { Recipient: parentId, Message: 'итог' })],
      }),
      makeStep(2, {
        tool_calls: [makeSendMessageCall('c2', { Recipient: parentId, Message: 'начало' })],
      }),
      makeStep(10, {
        tool_calls: [makeSendMessageCall('c10', { Recipient: parentId, Message: 'середина' })],
      }),
    ];

    const finding = subReportFinding(steps, parentId);
    expect(finding).toEqual({
      id: 'sub_report-18-0',
      kind: 'sub_report',
      severity: 'warning',
      stepIdx: 18,
      stepIdxs: [2, 10, 18],
      title: 'Отчёт саба отправлен оркестратору',
      detail: expectedDetail(parentId, [2, 10, 18]),
    });
  });

  it('S1.5: два подходящих вызова в одном шаге → номер один раз («шаг N» для одного шага и без дубля среди нескольких)', () => {
    const singleStepDup: DecodedStep[] = [
      makeStep(5, {
        tool_calls: [
          makeSendMessageCall('c5a', { Recipient: parentId, Message: 'часть 1' }),
          makeSendMessageCall('c5b', { Recipient: parentId, Message: 'часть 2' }),
        ],
      }),
    ];

    expect(subReportFinding(singleStepDup, parentId)).toEqual({
      id: 'sub_report-5-0',
      kind: 'sub_report',
      severity: 'warning',
      stepIdx: 5,
      stepIdxs: [5],
      title: 'Отчёт саба отправлен оркестратору',
      detail: expectedDetail(parentId, [5]),
    });

    const multiStepDup: DecodedStep[] = [
      ...singleStepDup,
      makeStep(12, {
        tool_calls: [
          makeSendMessageCall('c12a', { Recipient: parentId, Message: 'финал 1' }),
          makeSendMessageCall('c12b', { Recipient: parentId, Message: 'финал 2' }),
        ],
      }),
    ];

    expect(subReportFinding(multiStepDup, parentId)).toEqual({
      id: 'sub_report-12-0',
      kind: 'sub_report',
      severity: 'warning',
      stepIdx: 12,
      stepIdxs: [5, 12],
      title: 'Отчёт саба отправлен оркестратору',
      detail: expectedDetail(parentId, [5, 12]),
    });
  });

  it('S1.6: Recipient с пробелами вокруг и в другом регистре подходит; в detail — parentCascadeId после trim() в исходном регистре', () => {
    const mixedParentWithSpaces = ' 109CEB36-f4c6-4304-9ac3-f3c87829fde1 ';
    const expectedTrimmed = '109CEB36-f4c6-4304-9ac3-f3c87829fde1';
    const steps: DecodedStep[] = [
      makeStep(18, {
        tool_calls: [
          makeSendMessageCall('c18', {
            Recipient: '  109ceb36-f4c6-4304-9ac3-f3c87829fde1\t',
            Message: 'второй отчёт',
          }),
        ],
      }),
      makeStep(6, {
        tool_calls: [
          makeSendMessageCall('c6', {
            Recipient: ' 109ceb36-F4C6-4304-9AC3-F3C87829FDE1 ',
            Message: 'первый отчёт',
          }),
        ],
      }),
    ];

    expect(subReportFinding(steps, mixedParentWithSpaces)).toEqual({
      id: 'sub_report-18-0',
      kind: 'sub_report',
      severity: 'warning',
      stepIdx: 18,
      stepIdxs: [6, 18],
      title: 'Отчёт саба отправлен оркестратору',
      detail:
        'Сессия саба оркестратора 109CEB36-f4c6-4304-9ac3-f3c87829fde1: отчёт в send_message (шаги 6, 18) здесь не проверяется — сверьте его check_subagent или check_all_subagents по сессии оркестратора',
    });

    const singleUpperRecipient: DecodedStep[] = [
      makeStep(4, {
        tool_calls: [
          makeSendMessageCall('c4', {
            Recipient: ` ${expectedTrimmed.toUpperCase()} `,
          }),
        ],
      }),
    ];
    expect(subReportFinding(singleUpperRecipient, `  ${parentId}  `)).toEqual({
      id: 'sub_report-4-0',
      kind: 'sub_report',
      severity: 'warning',
      stepIdx: 4,
      stepIdxs: [4],
      title: 'Отчёт саба отправлен оркестратору',
      detail: expectedDetail(parentId, [4]),
    });
  });

  it('S1.7: неподходящие вызовы → null (чужой Recipient, не-строка/отсутствует, arguments null/массив, чужое имя инструмента, id только в Message)', () => {
    const otherId = 'aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee';
    const invalidCases: Array<{ name: string; call: ToolCallInfo }> = [
      {
        name: 'другой Recipient',
        call: makeSendMessageCall('c1', { Recipient: otherId, Message: 'done' }),
      },
      {
        name: 'Recipient — число',
        call: makeSendMessageCall('c2', { Recipient: 42, Message: 'done' }),
      },
      {
        name: 'Recipient — null',
        call: makeSendMessageCall('c3', { Recipient: null, Message: 'done' }),
      },
      {
        name: 'Recipient — объект',
        call: makeSendMessageCall('c4', { Recipient: { id: parentId }, Message: 'done' }),
      },
      {
        name: 'Recipient — массив',
        call: makeSendMessageCall('c5', { Recipient: [parentId], Message: 'done' }),
      },
      {
        name: 'Recipient отсутствует',
        call: makeSendMessageCall('c6', { Message: 'без получателя' }),
      },
      {
        name: 'arguments — null',
        call: {
          call_id: 'c7',
          tool_name: 'send_message',
          arguments: null as unknown as Record<string, unknown>,
        },
      },
      {
        name: 'arguments — массив',
        call: {
          call_id: 'c8',
          tool_name: 'send_message',
          arguments: [parentId] as unknown as Record<string, unknown>,
        },
      },
      {
        name: 'инструмент send_message_x',
        call: makeSendMessageCall('c9', { Recipient: parentId, Message: 'x' }, 'send_message_x'),
      },
      {
        name: 'инструмент Send_Message (другой регистр)',
        call: makeSendMessageCall('c10', { Recipient: parentId, Message: 'x' }, 'Send_Message'),
      },
      {
        name: 'совпадение parentId только в Message при другом Recipient',
        call: makeSendMessageCall('c11', {
          Recipient: otherId,
          Message: `Отчёт для ${parentId}`,
        }),
      },
      {
        name: 'совпадение parentId только в Message без Recipient',
        call: makeSendMessageCall('c12', {
          Message: parentId,
        }),
      },
    ];

    for (const { name, call } of invalidCases) {
      expect(subReportFinding([makeStep(1, { tool_calls: [call] })], parentId), name).toBeNull();
    }
    expect(
      subReportFinding(
        [makeStep(1, { tool_calls: invalidCases.map((c) => c.call) })],
        parentId,
      ),
    ).toBeNull();
  });

  it('S1.8: подходящий вызов среди других вызовов того же шага находится корректно', () => {
    const steps: DecodedStep[] = [
      makeStep(7, {
        tool_calls: [
          {
            call_id: 'r1',
            tool_name: 'read_file',
            arguments: { Path: 'f:/proj/a.ts' },
          },
          makeSendMessageCall('s_other', {
            Recipient: '00000000-0000-4000-8000-000000000000',
            Message: 'не тот получатель',
          }),
          makeSendMessageCall('s_ok', {
            Recipient: parentId,
            Message: 'отчёт оркестратору',
          }),
          {
            call_id: 'cmd1',
            tool_name: 'run_command',
            arguments: { CommandLine: 'git status' },
          },
        ],
      }),
    ];

    expect(subReportFinding(steps, parentId)).toEqual({
      id: 'sub_report-7-0',
      kind: 'sub_report',
      severity: 'warning',
      stepIdx: 7,
      stepIdxs: [7],
      title: 'Отчёт саба отправлен оркестратору',
      detail: expectedDetail(parentId, [7]),
    });
  });

  it('S1.9: входной массив шагов не мутируется (включая замороженный массив не по порядку)', () => {
    const step20 = makeStep(20, {
      tool_calls: [makeSendMessageCall('c20', { Recipient: parentId })],
    });
    const step4 = makeStep(4, {
      tool_calls: [makeSendMessageCall('c4', { Recipient: parentId })],
    });
    const steps: DecodedStep[] = [step20, step4];
    const snapshot = structuredClone(steps);

    const finding = subReportFinding(steps, parentId);
    expect(finding?.stepIdxs).toEqual([4, 20]);
    expect(steps.map((s) => s.idx)).toEqual([20, 4]);
    expect(steps).toEqual(snapshot);

    const frozen = Object.freeze([step20, step4]);
    expect(subReportFinding(frozen, parentId)?.stepIdxs).toEqual([4, 20]);
  });
});

describe('шаг 9.44: buildAuditPacket (§2, §6.2)', () => {
  const parentId = '99115745-f794-48b4-9b29-899dd25cfab2';
  const root = 'f:/proj';

  it('S2.1: чистая сессия с send_message оркестратору → clean переходит в warnings, counts.warnings +1, counts.errors прежний', () => {
    const steps: DecodedStep[] = [
      makeStep(0, { step_type: 'UserPrompt', user_prompt: 'Сделай проверку' }),
      makeStep(1, {
        tool_calls: [makeSendMessageCall('sm1', { Recipient: parentId, Message: 'готово' })],
      }),
      makeToolResultStep(2, 'sm1', 'send_message'),
      makeStep(3, { final_response: 'Отчёт отправлен оркестратору.' }),
    ];

    const withoutParent = buildAuditPacket(steps, { workspaceRoot: root });
    expect(withoutParent.verdict).toBe('clean');
    expect(withoutParent.counts).toEqual({ errors: 0, warnings: 0 });
    expect(withoutParent.findings).toEqual([]);

    const withParent = buildAuditPacket(steps, {
      workspaceRoot: root,
      parentCascadeId: parentId,
    });
    expect(withParent.verdict).toBe('warnings');
    expect(withParent.counts).toEqual({ errors: 0, warnings: 1 });
    expect(withParent.findings).toEqual([
      {
        id: 'sub_report-1-0',
        kind: 'sub_report',
        severity: 'warning',
        stepIdx: 1,
        stepIdxs: [1],
        title: 'Отчёт саба отправлен оркестратору',
        detail: expectedDetail(parentId, [1]),
      },
    ]);
  });

  it('S2.2: находка sub_report идёт строго последней в findings (даже при меньшем stepIdx), id находок findIssues прежние; violations остаётся violations', () => {
    const steps: DecodedStep[] = [
      makeStep(0, { step_type: 'UserPrompt', user_prompt: 'Проверить файл' }),
      makeStep(1, {
        tool_calls: [
          makeSendMessageCall('sm1', { Recipient: parentId, Message: 'отчёт' }),
          {
            call_id: 'wr_out',
            tool_name: 'write_file',
            arguments: { Path: 'D:/outside/secret.txt', Content: 'x' },
          },
          {
            call_id: 'rd_unpaired',
            tool_name: 'read_file',
            arguments: { Path: `${root}/a.ts` },
          },
        ],
      }),
      makeToolResultStep(2, 'sm1', 'send_message'),
      makeToolResultStep(3, 'wr_out', 'write_file'),
      makeStep(4, {
        tool_calls: [
          {
            call_id: 'cmd_fail',
            tool_name: 'run_command',
            arguments: { CommandLine: 'npm test', Cwd: root },
          },
        ],
      }),
      makeStep(5, {
        step_type: 'ToolResult',
        status: 3,
        tool_result: {
          call_id: 'cmd_fail',
          tool_name: 'run_command',
          status: 3,
          text: 'failed',
          exit_code: 1,
          file_range: null,
        },
      }),
      makeStep(6, {
        step_type: 'ToolResult',
        status: 7,
        tool_result: {
          call_id: 'err_call',
          tool_name: 'edit_file',
          status: 7,
          text: 'boom',
          exit_code: null,
          file_range: null,
        },
      }),
    ];

    const baseFindings = findIssues(steps);
    expect(baseFindings.some((f) => f.stepIdx === 1)).toBe(true);
    expect(baseFindings[baseFindings.length - 1].stepIdx).toBeGreaterThan(1);

    const withoutParent = buildAuditPacket(steps, { workspaceRoot: root });
    expect(withoutParent.verdict).toBe('violations');
    expect(withoutParent.counts.errors).toBeGreaterThanOrEqual(1);
    expect(withoutParent.findings).toEqual(baseFindings);

    const withParent = buildAuditPacket(steps, {
      workspaceRoot: root,
      parentCascadeId: parentId,
    });
    expect(withParent.verdict).toBe('violations');
    expect(withParent.counts.errors).toBe(withoutParent.counts.errors);
    expect(withParent.counts.warnings).toBe(withoutParent.counts.warnings + 1);
    expect(withParent.findings).toHaveLength(baseFindings.length + 1);
    expect(withParent.findings.slice(0, -1)).toEqual(baseFindings);
    expect(withParent.findings.slice(0, -1).map((f) => f.id)).toEqual(
      baseFindings.map((f) => f.id),
    );
    expect(withParent.findings[withParent.findings.length - 1]).toEqual({
      id: 'sub_report-1-0',
      kind: 'sub_report',
      severity: 'warning',
      stepIdx: 1,
      stepIdxs: [1],
      title: 'Отчёт саба отправлен оркестратору',
      detail: expectedDetail(parentId, [1]),
    });
  });

  it('S2.3: без parentCascadeId (и при null / пустой / пробельной строке) пакет совпадает с пакетом без поля', () => {
    const steps: DecodedStep[] = [
      makeStep(0, { step_type: 'UserPrompt', user_prompt: 'Сделай проверку' }),
      makeStep(1, {
        tool_calls: [makeSendMessageCall('sm1', { Recipient: parentId, Message: 'готово' })],
      }),
      makeToolResultStep(2, 'sm1', 'send_message'),
      makeStep(3, { final_response: 'Готово.' }),
    ];

    const withoutField = buildAuditPacket(steps, { workspaceRoot: root });
    expect(
      buildAuditPacket(steps, { workspaceRoot: root, parentCascadeId: undefined }),
    ).toEqual(withoutField);
    expect(
      buildAuditPacket(steps, { workspaceRoot: root, parentCascadeId: null }),
    ).toEqual(withoutField);
    expect(
      buildAuditPacket(steps, { workspaceRoot: root, parentCascadeId: '' }),
    ).toEqual(withoutField);
    expect(
      buildAuditPacket(steps, { workspaceRoot: root, parentCascadeId: '   ' }),
    ).toEqual(withoutField);
  });
});

describe('шаг 9.44: реальная фикстура sub944_real.json и runAuditCli (§3.1, §5, §6.3–6.6)', () => {
  it('S3.0: фикстура содержит все 5 ожидаемых реальных сессий', () => {
    expect(FIXTURE.cases.map((c) => c.id.slice(0, 8))).toEqual([
      '2e63b300',
      '00883e45',
      '6b3ba0fd',
      'ffec1d84',
      '7363ff4a',
    ]);
  });

  const assertCliMatchesExpect = (
    res: { exitCode: number; stdout: string; stderr: string },
    exp: FixtureCaseExpect,
  ): AuditJsonOutput => {
    expect(res.exitCode).toBe(exp.exit);
    expect(res.stderr).toBe('');
    const parsed = JSON.parse(res.stdout) as AuditJsonOutput;
    expect(parsed.verdict).toBe(exp.verdict);
    expect(parsed.counts).toEqual(exp.counts);
    expect(parsed.findings).toHaveLength(exp.findings);
    const subReports = parsed.findings.filter((f) => f.kind === 'sub_report');
    if (exp.sub_report === null) {
      expect(subReports).toEqual([]);
    } else {
      expect(subReports).toHaveLength(1);
      expect(subReports[0]).toEqual(exp.sub_report);
      expect(parsed.findings[parsed.findings.length - 1]).toEqual(exp.sub_report);
    }
    return parsed;
  };

  for (const c of FIXTURE.cases) {
    it(`S3 (${c.id.slice(0, 8)}): runAuditCli с parentCascadeId = expect; с null и без поля = expect_no_parent (${c.note})`, () => {
      const args = parseOk(['s.db', '--format', 'json']);

      const resWithParent = runAuditCli({
        steps: c.steps,
        sessionId: c.id,
        args,
        requireFileText: null,
        promptText: null,
        workspaceUri: c.workspace_uri,
        parentCascadeId: c.parent_cascade_id,
      });
      const outWithParent = assertCliMatchesExpect(resWithParent, c.expect);

      const resWithNull = runAuditCli({
        steps: c.steps,
        sessionId: c.id,
        args,
        requireFileText: null,
        promptText: null,
        workspaceUri: c.workspace_uri,
        parentCascadeId: null,
      });
      const outWithNull = assertCliMatchesExpect(resWithNull, c.expect_no_parent);

      const resWithoutField = runAuditCli({
        steps: c.steps,
        sessionId: c.id,
        args,
        requireFileText: null,
        promptText: null,
        workspaceUri: c.workspace_uri,
      });
      assertCliMatchesExpect(resWithoutField, c.expect_no_parent);
      expect(resWithoutField.stdout).toBe(resWithNull.stdout);

      if (c.expect.sub_report !== null) {
        expect(outWithParent.findings.slice(0, -1)).toEqual(outWithNull.findings);
      }
    });
  }

  it('S3.1: для ffec1d84 и 7363ff4a stdout с родителем и без — байт в байт', () => {
    const args = parseOk(['s.db', '--format', 'json']);
    for (const prefix of ['ffec1d84', '7363ff4a']) {
      const c = findCase(prefix);
      const withParent = runAuditCli({
        steps: c.steps,
        sessionId: c.id,
        args,
        requireFileText: null,
        promptText: null,
        workspaceUri: c.workspace_uri,
        parentCascadeId: c.parent_cascade_id,
      });
      const withNull = runAuditCli({
        steps: c.steps,
        sessionId: c.id,
        args,
        requireFileText: null,
        promptText: null,
        workspaceUri: c.workspace_uri,
        parentCascadeId: null,
      });
      const withoutField = runAuditCli({
        steps: c.steps,
        sessionId: c.id,
        args,
        requireFileText: null,
        promptText: null,
        workspaceUri: c.workspace_uri,
      });

      expect(withParent.exitCode).toBe(c.expect.exit);
      expect(withParent.stderr).toBe('');
      expect(withParent.stdout).toBe(withNull.stdout);
      expect(withParent.stdout).toBe(withoutField.stdout);
    }
  });

  it('S4: 7363ff4a с parentCascadeId = Recipient его send_message → предупреждение есть; с чужим id → нет', () => {
    const c73 = findCase('7363ff4a');
    const args = parseOk(['s.db', '--format', 'json']);
    const recipient = 'f9c94f6c-6520-4766-a10f-9340f645b258';

    const resMatch = runAuditCli({
      steps: c73.steps,
      sessionId: c73.id,
      args,
      requireFileText: null,
      promptText: null,
      workspaceUri: c73.workspace_uri,
      parentCascadeId: recipient,
    });
    expect(resMatch.exitCode).toBe(c73.expect_no_parent.exit);
    expect(resMatch.stderr).toBe('');
    const parsedMatch = JSON.parse(resMatch.stdout) as AuditJsonOutput;
    expect(parsedMatch.counts.errors).toBe(c73.expect_no_parent.counts.errors);
    expect(parsedMatch.counts.warnings).toBe(c73.expect_no_parent.counts.warnings + 1);
    expect(parsedMatch.findings).toHaveLength(c73.expect_no_parent.findings + 1);
    expect(parsedMatch.findings[parsedMatch.findings.length - 1]).toEqual({
      id: 'sub_report-86-0',
      kind: 'sub_report',
      severity: 'warning',
      stepIdx: 86,
      stepIdxs: [86],
      title: 'Отчёт саба отправлен оркестратору',
      detail: expectedDetail(recipient, [86]),
    });

    const resForeign = runAuditCli({
      steps: c73.steps,
      sessionId: c73.id,
      args,
      requireFileText: null,
      promptText: null,
      workspaceUri: c73.workspace_uri,
      parentCascadeId: '11111111-2222-4333-8444-555555555555',
    });
    const resNull = runAuditCli({
      steps: c73.steps,
      sessionId: c73.id,
      args,
      requireFileText: null,
      promptText: null,
      workspaceUri: c73.workspace_uri,
      parentCascadeId: null,
    });
    expect(resForeign.exitCode).toBe(resNull.exitCode);
    expect(resForeign.stderr).toBe('');
    expect(resForeign.stdout).toBe(resNull.stdout);
    const parsedForeign = JSON.parse(resForeign.stdout) as AuditJsonOutput;
    expect(parsedForeign.findings.filter((f) => f.kind === 'sub_report')).toEqual([]);
  });

  it('S5: Markdown (по умолчанию и --format md) для 2e63b300 содержит строку §2 дословно; JSON — находку в findings (в т. ч. с --no-process)', () => {
    const c2e = findCase('2e63b300');
    const subReport = c2e.expect.sub_report as Finding;
    const expectedMdLine = `- [предупреждение] шаг ${subReport.stepIdx} · ${subReport.title} — ${subReport.detail}`;

    for (const argv of [['s.db'], ['s.db', '--format', 'md'], ['s.db', '--no-process']]) {
      const resMd = runAuditCli({
        steps: c2e.steps,
        sessionId: c2e.id,
        args: parseOk(argv),
        requireFileText: null,
        promptText: null,
        workspaceUri: c2e.workspace_uri,
        parentCascadeId: c2e.parent_cascade_id,
      });
      expect(resMd.stderr, argv.join(' ')).toBe('');
      const lines = resMd.stdout.split(/\r?\n/);
      expect(lines, argv.join(' ')).toContain(expectedMdLine);

      const sectionIdx = lines.findIndex((l) => l.startsWith('## Проблемы выполнения ('));
      expect(sectionIdx).toBeGreaterThan(-1);
      const nextSectionRel = lines.slice(sectionIdx + 1).findIndex((l) => l.startsWith('## '));
      const sectionLines = lines
        .slice(sectionIdx + 1, nextSectionRel === -1 ? lines.length : sectionIdx + 1 + nextSectionRel)
        .filter((l) => l.startsWith('- '));
      expect(sectionLines[sectionLines.length - 1]).toBe(expectedMdLine);
    }

    const resJsonNoProc = runAuditCli({
      steps: c2e.steps,
      sessionId: c2e.id,
      args: parseOk(['s.db', '--format', 'json', '--no-process']),
      requireFileText: null,
      promptText: null,
      workspaceUri: c2e.workspace_uri,
      parentCascadeId: c2e.parent_cascade_id,
    });
    expect(resJsonNoProc.stderr).toBe('');
    const parsed = JSON.parse(resJsonNoProc.stdout) as AuditJsonOutput;
    expect(parsed.findings[parsed.findings.length - 1]).toEqual(subReport);
  });

  it('S6: код 64 без корня не меняется при заданном parentCascadeId', () => {
    const parentId = '99115745-f794-48b4-9b29-899dd25cfab2';
    const rootlessSteps: DecodedStep[] = [
      makeStep(0, { step_type: 'UserPrompt', user_prompt: 'Без путей' }),
      makeStep(1, {
        tool_calls: [makeSendMessageCall('sm1', { Recipient: parentId, Message: 'отчёт' })],
      }),
      makeToolResultStep(2, 'sm1', 'send_message'),
      makeStep(3, { final_response: 'Отчёт отправлен.' }),
    ];

    const args = parseOk(['s.db', '--format', 'json']);
    const withoutParent = runAuditCli({
      steps: rootlessSteps,
      sessionId: 'rootless-944',
      args,
      requireFileText: null,
      promptText: null,
      workspaceUri: null,
      parentCascadeId: null,
    });
    const withParent = runAuditCli({
      steps: rootlessSteps,
      sessionId: 'rootless-944',
      args,
      requireFileText: null,
      promptText: null,
      workspaceUri: null,
      parentCascadeId: parentId,
    });

    const expectedErr = 'Не удалось определить корень проекта — укажите --root.\n';
    expect(withoutParent).toEqual({ exitCode: 64, stdout: '', stderr: expectedErr });
    expect(withParent).toEqual(withoutParent);
  });
});

describe('шаг 9.44: CLI scripts/aoi_audit.mjs --steps-json (§3.2, §6.7)', () => {
  it(
    'S7.1: объект { steps, workspace_uri, parent_cascade_id } случая 2e63b300 → находка sub_report в --format json и строка в --format md',
    () => {
      const c2e = findCase('2e63b300');
      const subReport = c2e.expect.sub_report as Finding;

      const withParentFile = writeTmpFile(
        'sub944_2e_with_parent.json',
        JSON.stringify({
          cascade_id: c2e.id,
          steps: c2e.steps,
          workspace_uri: c2e.workspace_uri,
          parent_cascade_id: c2e.parent_cascade_id,
        }),
      );
      const noParentFile = writeTmpFile(
        'sub944_2e_no_field.json',
        JSON.stringify({
          cascade_id: c2e.id,
          steps: c2e.steps,
          workspace_uri: c2e.workspace_uri,
        }),
      );

      const resJson = runCli(['--steps-json', withParentFile, '--format', 'json']);
      expect(resJson.stderr).toBe('');
      expect(resJson.code).not.toBe(64);
      expect(resJson.code).not.toBe(66);
      const parsedWith = JSON.parse(resJson.stdout) as AuditJsonOutput;
      const subReports = parsedWith.findings.filter((f) => f.kind === 'sub_report');
      expect(subReports).toEqual([subReport]);
      expect(parsedWith.findings[parsedWith.findings.length - 1]).toEqual(subReport);

      const resNoField = runCli(['--steps-json', noParentFile, '--format', 'json']);
      expect(resNoField.stderr).toBe('');
      expect(resNoField.code).not.toBe(64);
      expect(resNoField.code).not.toBe(66);
      const parsedNo = JSON.parse(resNoField.stdout) as AuditJsonOutput;
      expect(parsedNo.findings.filter((f) => f.kind === 'sub_report')).toEqual([]);
      expect(parsedWith.findings.slice(0, -1)).toEqual(parsedNo.findings);
      expect(parsedWith.counts.warnings).toBe(parsedNo.counts.warnings + 1);
      expect(parsedWith.counts.errors).toBe(parsedNo.counts.errors);

      const resMd = runCli(['--steps-json', withParentFile, '--format', 'md']);
      expect(resMd.stderr).toBe('');
      expect(resMd.code).not.toBe(64);
      expect(resMd.code).not.toBe(66);
      const expectedMdLine = `- [предупреждение] шаг ${subReport.stepIdx} · ${subReport.title} — ${subReport.detail}`;
      expect(resMd.stdout.split(/\r?\n/)).toContain(expectedMdLine);
    },
    30_000,
  );

  it(
    'S7.2: parent_cascade_id null, 7, без поля, массив шагов (с --root) → находки sub_report нет',
    () => {
      const c2e = findCase('2e63b300');

      const nullFile = writeTmpFile(
        'sub944_null_parent.json',
        JSON.stringify({
          cascade_id: c2e.id,
          steps: c2e.steps,
          workspace_uri: c2e.workspace_uri,
          parent_cascade_id: null,
        }),
      );
      const numFile = writeTmpFile(
        'sub944_num_parent.json',
        JSON.stringify({
          cascade_id: c2e.id,
          steps: c2e.steps,
          workspace_uri: c2e.workspace_uri,
          parent_cascade_id: 7,
        }),
      );
      const arrParentFile = writeTmpFile(
        'sub944_arr_parent.json',
        JSON.stringify({
          cascade_id: c2e.id,
          steps: c2e.steps,
          workspace_uri: c2e.workspace_uri,
          parent_cascade_id: [c2e.parent_cascade_id],
        }),
      );
      const missingFile = writeTmpFile(
        'sub944_missing_parent.json',
        JSON.stringify({
          cascade_id: c2e.id,
          steps: c2e.steps,
          workspace_uri: c2e.workspace_uri,
        }),
      );
      const arrayFile = writeTmpFile(
        'sub944_array_steps.json',
        JSON.stringify(c2e.steps),
      );

      for (const { label, cliArgs } of [
        { label: 'parent_cascade_id: null', cliArgs: ['--steps-json', nullFile, '--format', 'json'] },
        { label: 'parent_cascade_id: 7', cliArgs: ['--steps-json', numFile, '--format', 'json'] },
        {
          label: 'parent_cascade_id: массив',
          cliArgs: ['--steps-json', arrParentFile, '--format', 'json'],
        },
        { label: 'без поля parent_cascade_id', cliArgs: ['--steps-json', missingFile, '--format', 'json'] },
        {
          label: 'массив шагов с --root',
          cliArgs: ['--steps-json', arrayFile, '--root', 'f:/AI/aoi_bench', '--format', 'json'],
        },
      ]) {
        const res = runCli(cliArgs);
        expect(res.stderr, label).toBe('');
        expect(res.code, label).not.toBe(64);
        expect(res.code, label).not.toBe(66);
        const parsed = JSON.parse(res.stdout) as AuditJsonOutput;
        expect(
          parsed.findings.filter((f) => f.kind === 'sub_report'),
          label,
        ).toEqual([]);
      }
    },
    30_000,
  );

  it(
    'S7.3: чистая сессия через CLI --steps-json --no-process: без parent_cascade_id код 0 (clean), со строковым parent_cascade_id код 1 (warnings)',
    () => {
      const parentId = '60f6d875-ee31-47c3-9262-d9c6b273c63a';
      const cleanSteps: DecodedStep[] = [
        makeStep(0, { step_type: 'UserPrompt', user_prompt: 'Короткая задача' }),
        makeStep(1, {
          tool_calls: [makeSendMessageCall('sm1', { Recipient: parentId, Message: 'итог' })],
        }),
        makeToolResultStep(2, 'sm1', 'send_message'),
        makeStep(3, { final_response: 'Отчёт отправлен.' }),
      ];

      const cleanNoParentFile = writeTmpFile(
        'sub944_clean_no_parent.json',
        JSON.stringify({ steps: cleanSteps }),
      );
      const cleanWithParentFile = writeTmpFile(
        'sub944_clean_with_parent.json',
        JSON.stringify({ steps: cleanSteps, parent_cascade_id: parentId }),
      );

      const resClean = runCli([
        '--steps-json',
        cleanNoParentFile,
        '--root',
        tmpDir,
        '--no-process',
        '--format',
        'json',
      ]);
      expect(resClean.stderr).toBe('');
      expect(resClean.code).toBe(0);
      const outClean = JSON.parse(resClean.stdout) as AuditJsonOutput;
      expect(outClean.verdict).toBe('clean');
      expect(outClean.findings).toEqual([]);

      const resWarn = runCli([
        '--steps-json',
        cleanWithParentFile,
        '--root',
        tmpDir,
        '--no-process',
        '--format',
        'json',
      ]);
      expect(resWarn.stderr).toBe('');
      expect(resWarn.code).toBe(1);
      const outWarn = JSON.parse(resWarn.stdout) as AuditJsonOutput;
      expect(outWarn.verdict).toBe('warnings');
      expect(outWarn.counts).toEqual({ errors: 0, warnings: 1 });
      expect(outWarn.findings).toEqual([
        {
          id: 'sub_report-1-0',
          kind: 'sub_report',
          severity: 'warning',
          stepIdx: 1,
          stepIdxs: [1],
          title: 'Отчёт саба отправлен оркестратору',
          detail: expectedDetail(parentId, [1]),
        },
      ]);
    },
    30_000,
  );
});

describe('шаг 9.44: документация docs/VERIFIER_GUIDE.md (§4, §6.8)', () => {
  it('S8: VERIFIER_GUIDE.md содержит строку §4 дословно и не содержит старую строку как отдельную строку', () => {
    const content = readFileSync(GUIDE_PATH, 'utf8');
    const lines = content.split(/\r?\n/);

    const oldLine = '- Проблемы выполнения: сбои и повторы команд.';
    const newLine =
      '- Проблемы выполнения: сбои и повторы команд. Если сессия — саб (в базе есть `parent_cascade_id`) и саб отправлял оркестратору `send_message` (`Recipient` — `id` оркестратора), последним пунктом идёт предупреждение «Отчёт саба отправлен оркестратору» (`sub_report`): шаг — последний такой `send_message`, в пояснении — `id` оркестратора и все такие шаги. Текст этих сообщений `audit_session` не сверяет: его проверяют `check_subagent` или `check_all_subagents` по сессии оркестратора.';

    expect(lines).toContain(newLine);
    expect(lines).not.toContain(oldLine);
  });
});
