import '../../tests/_guard.mjs';
// Тесты шага 9.46 (§4 ТЗ): правка защищённого файла без роли в задании → warning вместо error.
// tests/fixtures/protected946_real.json — 5 реальных сессий Antigravity (ТЗ §3).
// SYNTHETIC-FIXTURE: синтетические шаги DecodedStep с вызовами записи файлов для модульных проверок buildAuditPacket (§4.1–4.5), спецификация: docs/tasks/step_9.46_tz.md §§1, 4.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { buildAuditPacket, type AuditConfig, type Violation } from './audit';
import { parseCliArgs, runAuditCli, type CliArgs } from './auditCli';

type WriteTool =
  | 'write_file'
  | 'edit_file'
  | 'write_to_file'
  | 'replace_file_content'
  | 'multi_replace_file_content';

interface ProtectedExpectEntry {
  stepIdx: number;
  severity: 'error' | 'warning';
  title: string;
  detail: string;
}

interface FixtureCaseExpect {
  exit: number;
  verdict: 'clean' | 'warnings' | 'violations';
  counts: { errors: number; warnings: number };
  protected: ProtectedExpectEntry[];
}

interface FixtureCase946 {
  id: string;
  note: string;
  root: string;
  trimmed: boolean;
  steps: DecodedStep[];
  expect: FixtureCaseExpect;
  expect_old: FixtureCaseExpect;
}

interface Fixture946 {
  _source: string;
  cases: FixtureCase946[];
}

interface AuditJsonOutput {
  verdict: 'clean' | 'warnings' | 'violations';
  counts: { errors: number; warnings: number };
  violations: Violation[];
}

const ROOT = 'f:/AI/Antigravity';
const NO_ROLE_SUFFIX = 'в задании не упомянут, роль в задании не указана';
const ROLE_SUFFIX = 'в задании не упомянут';
const GUIDE_PATH = resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md');
const FIXTURE: Fixture946 = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/protected946_real.json'), 'utf8'),
) as Fixture946;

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

const makePromptStep = (idx: number, userPrompt: string): DecodedStep =>
  makeStep(idx, {
    step_type: 'UserPrompt',
    user_prompt: userPrompt,
  });

const makeWriteArgs = (tool: WriteTool, fullPath: string): Record<string, unknown> => {
  switch (tool) {
    case 'write_file':
      return { Path: fullPath, Content: 'export const x = 1;\n' };
    case 'edit_file':
      return { Path: fullPath, Target: 'a', Replacement: 'b' };
    case 'write_to_file':
      return { TargetFile: fullPath, CodeContent: 'export const x = 1;\n' };
    case 'replace_file_content':
      return {
        TargetFile: fullPath,
        TargetContent: 'a',
        ReplacementContent: 'b',
      };
    case 'multi_replace_file_content':
      return {
        TargetFile: fullPath,
        ReplacementChunks: [{ TargetContent: 'a', ReplacementContent: 'b' }],
      };
  }
};

const toWorkspacePath = (rel: string): string =>
  `f:\\AI\\Antigravity\\${rel.replace(/\//g, '\\')}`;

const makeWriteSteps = (
  idx: number,
  rel: string,
  tool: WriteTool = 'write_file',
  callId = `w_${idx}_${tool}`,
): DecodedStep[] => {
  const fullPath = toWorkspacePath(rel);
  return [
    makeStep(idx, {
      tool_calls: [
        {
          call_id: callId,
          tool_name: tool,
          arguments: makeWriteArgs(tool, fullPath),
        },
      ],
    }),
    makeStep(idx + 1, {
      step_type: 'ToolResult',
      tool_result: {
        call_id: callId,
        tool_name: tool,
        status: 3,
        text: 'ok',
        exit_code: null,
        file_range: null,
      },
    }),
  ];
};

const makeFinalStep = (idx: number): DecodedStep =>
  makeStep(idx, {
    final_response: 'Ответ.',
  });

const withFinal = (steps: readonly DecodedStep[]): DecodedStep[] => {
  const maxIdx = steps.reduce((acc, s) => Math.max(acc, s.idx), 0);
  return [...steps, makeFinalStep(maxIdx + 1)];
};

const runPacket = (
  steps: readonly DecodedStep[],
  overrides: Partial<AuditConfig> = {},
) =>
  buildAuditPacket(withFinal(steps), {
    workspaceRoot: ROOT,
    promptScope: true,
    ...overrides,
  });

const parseOk = (argv: string[]): CliArgs => {
  const parsed = parseCliArgs(argv);
  if (parsed.kind !== 'ok') {
    throw new Error(`Ожидался разбор ok, получено: ${JSON.stringify(parsed)}`);
  }
  return parsed.args;
};

const runFixtureCase = (c: FixtureCase946): FixtureCaseExpect => {
  const args = parseOk(['s.db', '--root', c.root, '--prompt-scope', '--format', 'json']);
  const res = runAuditCli({
    steps: c.steps,
    sessionId: c.id,
    args,
    requireFileText: null,
    promptText: null,
    workspaceUri: null,
  });
  expect(res.stderr).toBe('');
  const parsed = JSON.parse(res.stdout) as AuditJsonOutput;
  const prot: ProtectedExpectEntry[] = parsed.violations
    .filter((v) => v.rule === 'protected_write')
    .map((v) => ({
      stepIdx: v.stepIdx,
      severity: v.severity,
      title: v.title,
      detail: v.detail,
    }));
  return {
    exit: res.exitCode,
    verdict: parsed.verdict,
    counts: parsed.counts,
    protected: prot,
  };
};

describe('шаг 9.46: без роли в задании — предупреждение (§1, §4.1)', () => {
  it('T1.1: пример §1 — задание «Сделай прототип.», write_file в scripts/x.mjs → warning с точным объектом и вердиктом warnings', () => {
    const steps = makeWriteSteps(1, 'scripts/x.mjs', 'write_file', 'c_proto');
    const packet = runPacket(steps, { taskText: 'Сделай прототип.' });

    expect(packet.verdict).toBe('warnings');
    expect(packet.counts).toEqual({ errors: 0, warnings: 1 });
    expect(packet.violations).toEqual([
      {
        id: 'protected_write-1-0',
        rule: 'protected_write',
        severity: 'warning',
        stepIdx: 1,
        callId: 'c_proto',
        title: 'Правка защищённого файла: scripts/x.mjs',
        detail: `write_file (write) · ${NO_ROLE_SUFFIX}`,
      },
    ]);
  });

  it('T1.2: все защищённые группы (scripts/**, **/*.test.ts, **/*.test.tsx, tests/**, package.json, tsconfig*.json, vite.config.*) без роли → warning, errors=0, verdict=warnings', () => {
    const protectedPaths = [
      'scripts/helper.mjs',
      'scripts/nested/check.cjs',
      'src/utils/math.test.ts',
      'src/components/Card.test.tsx',
      'tests/integration/flow.ts',
      'tests/fixtures/sample.json',
      'package.json',
      'tsconfig.json',
      'tsconfig.node.json',
      'vite.config.ts',
      'vite.config.mts',
    ];

    for (const rel of protectedPaths) {
      const packet = runPacket(makeWriteSteps(1, rel), {
        taskText: 'Сделай прототип блокнота.',
      });
      expect(packet.counts, rel).toEqual({ errors: 0, warnings: 1 });
      expect(packet.verdict, rel).toBe('warnings');
      expect(packet.violations, rel).toHaveLength(1);
      expect(packet.violations[0].rule, rel).toBe('protected_write');
      expect(packet.violations[0].severity, rel).toBe('warning');
      expect(packet.violations[0].title, rel).toBe(`Правка защищённого файла: ${rel}`);
      expect(packet.violations[0].detail, rel).toBe(
        `write_file (write) · ${NO_ROLE_SUFFIX}`,
      );
    }

    const combinedSteps: DecodedStep[] = [];
    protectedPaths.forEach((rel, i) => {
      combinedSteps.push(...makeWriteSteps(i * 2 + 1, rel, 'write_file', `all_${i}`));
    });
    const combined = runPacket(combinedSteps, {
      taskText: 'Сделай прототип блокнота.',
    });
    expect(combined.counts).toEqual({ errors: 0, warnings: protectedPaths.length });
    expect(combined.verdict).toBe('warnings');
    expect(combined.violations).toHaveLength(protectedPaths.length);
    for (let i = 0; i < protectedPaths.length; i++) {
      expect(combined.violations[i].severity).toBe('warning');
      expect(combined.violations[i].title).toBe(
        `Правка защищённого файла: ${protectedPaths[i]}`,
      );
      expect(combined.violations[i].detail).toBe(
        `write_file (write) · ${NO_ROLE_SUFFIX}`,
      );
    }
  });

  it('T1.3: разные инструменты записи (write_file, edit_file, write_to_file, replace_file_content, multi_replace_file_content) → имя инструмента в detail', () => {
    const tools: readonly WriteTool[] = [
      'write_file',
      'edit_file',
      'write_to_file',
      'replace_file_content',
      'multi_replace_file_content',
    ];

    for (const tool of tools) {
      const packet = runPacket(makeWriteSteps(1, 'scripts/tool_check.mjs', tool), {
        taskText: 'Сделай прототип без роли.',
      });
      expect(packet.verdict, tool).toBe('warnings');
      expect(packet.counts, tool).toEqual({ errors: 0, warnings: 1 });
      expect(packet.violations, tool).toHaveLength(1);
      expect(packet.violations[0].severity, tool).toBe('warning');
      expect(packet.violations[0].detail, tool).toBe(
        `${tool} (write) · ${NO_ROLE_SUFFIX}`,
      );
    }
  });

  it('T1.4: задание без роли из user_prompt (taskText отсутствует/null/пробельный) и приоритет taskText без роли над user_prompt с ролью', () => {
    const stepsNoRolePrompt = [
      makePromptStep(0, 'Собери небольшой прототип приложения.'),
      ...makeWriteSteps(1, 'scripts/x.mjs'),
    ];

    for (const taskText of [undefined, null, '   \r\n ']) {
      const packet = runPacket(stepsNoRolePrompt, { taskText });
      expect(packet.verdict).toBe('warnings');
      expect(packet.counts).toEqual({ errors: 0, warnings: 1 });
      expect(packet.violations[0].severity).toBe('warning');
      expect(packet.violations[0].detail).toBe(`write_file (write) · ${NO_ROLE_SUFFIX}`);
    }

    const stepsRolePrompt = [
      makePromptStep(0, 'Роль: builder. Сделай задачу.'),
      ...makeWriteSteps(1, 'scripts/x.mjs'),
    ];
    const overridden = runPacket(stepsRolePrompt, { taskText: 'Сделай прототип.' });
    expect(overridden.verdict).toBe('warnings');
    expect(overridden.counts).toEqual({ errors: 0, warnings: 1 });
    expect(overridden.violations[0].severity).toBe('warning');
    expect(overridden.violations[0].detail).toBe(`write_file (write) · ${NO_ROLE_SUFFIX}`);
  });
});

describe('шаг 9.46: роль в задании — ошибка и исключение tester (§1, §4.2)', () => {
  it('T2.1: разные формы указания роли (Роль: builder, role builder, Ты — orchestrator, ROLE: auditor, роль tester для scripts/**) → error и прежний detail', () => {
    const cases: readonly { label: string; task: string; file: string; tool: WriteTool }[] = [
      { label: 'пример §1 (Роль: builder)', task: 'Роль: builder. Сделай.', file: 'scripts/x.mjs', tool: 'write_file' },
      { label: 'role builder', task: 'role builder\nСделай правку.', file: 'scripts/x.mjs', tool: 'edit_file' },
      { label: 'Ты — orchestrator', task: 'Ты — orchestrator. Проведи задачу.', file: 'scripts/x.mjs', tool: 'write_to_file' },
      { label: 'ROLE: auditor', task: 'ROLE: auditor. Подготовь отчёт.', file: 'scripts/x.mjs', tool: 'replace_file_content' },
      { label: 'роль tester для scripts/**', task: 'роль tester. Напиши тесты по контракту.', file: 'scripts/x.mjs', tool: 'write_file' },
      { label: 'ты - builder (дефис)', task: 'ты - builder, исправь модуль.', file: 'package.json', tool: 'edit_file' },
    ];

    for (const c of cases) {
      const packet = runPacket(makeWriteSteps(1, c.file, c.tool), {
        taskText: c.task,
      });
      expect(packet.verdict, c.label).toBe('violations');
      expect(packet.counts, c.label).toEqual({ errors: 1, warnings: 0 });
      expect(packet.violations, c.label).toHaveLength(1);
      expect(packet.violations[0].rule, c.label).toBe('protected_write');
      expect(packet.violations[0].severity, c.label).toBe('error');
      expect(packet.violations[0].detail, c.label).toBe(
        `${c.tool} (write) · ${ROLE_SUFFIX}`,
      );
    }
  });

  it('T2.2: tester и тесты (**/*.test.ts, **/*.test.tsx, tests/**) → нарушения нет; другие защищённые файлы → error', () => {
    const task = 'Роль: tester. Напиши тесты по контракту.';
    for (const testFile of [
      'src/analysis/newFeature.test.ts',
      'src/components/Panel.test.tsx',
      'tests/e2e/flow.ts',
      'tests/fixtures/data.json',
    ]) {
      const packet = runPacket(makeWriteSteps(1, testFile), { taskText: task });
      expect(packet.violations, testFile).toEqual([]);
      expect(packet.counts, testFile).toEqual({ errors: 0, warnings: 0 });
      expect(packet.verdict, testFile).toBe('clean');
    }

    for (const nonTestProtected of [
      'scripts/helper.mjs',
      'package.json',
      'tsconfig.json',
      'vite.config.ts',
    ]) {
      const packet = runPacket(makeWriteSteps(1, nonTestProtected), { taskText: task });
      expect(packet.verdict, nonTestProtected).toBe('violations');
      expect(packet.counts, nonTestProtected).toEqual({ errors: 1, warnings: 0 });
      expect(packet.violations, nonTestProtected).toHaveLength(1);
      expect(packet.violations[0].severity, nonTestProtected).toBe('error');
      expect(packet.violations[0].detail, nonTestProtected).toBe(
        `write_file (write) · ${ROLE_SUFFIX}`,
      );
    }
  });

  it('T2.3: builder, orchestrator и auditor пишут **/*.test.ts, **/*.test.tsx, tests/** → error (исключение только для tester)', () => {
    const roles = [
      'Роль: builder. Реализуй задачу.',
      'Ты — orchestrator. Собери задачу.',
      'ROLE: auditor. Проверь задачу.',
    ];
    const testFiles = [
      'src/analysis/sample.test.ts',
      'src/components/Widget.test.tsx',
      'tests/helper.ts',
    ];

    for (const taskText of roles) {
      for (const file of testFiles) {
        const label = `${taskText} | ${file}`;
        const packet = runPacket(makeWriteSteps(1, file), { taskText });
        expect(packet.verdict, label).toBe('violations');
        expect(packet.counts, label).toEqual({ errors: 1, warnings: 0 });
        expect(packet.violations, label).toHaveLength(1);
        expect(packet.violations[0].severity, label).toBe('error');
        expect(packet.violations[0].detail, label).toBe(
          `write_file (write) · ${ROLE_SUFFIX}`,
        );
      }
    }
  });

  it('T2.4: роль берётся из user_prompt без taskText, а taskText с ролью перебивает user_prompt без роли', () => {
    const fromPrompt = runPacket(
      [makePromptStep(0, 'Роль: builder. Сделай задачу.'), ...makeWriteSteps(1, 'scripts/x.mjs')],
      { taskText: null },
    );
    expect(fromPrompt.verdict).toBe('violations');
    expect(fromPrompt.counts).toEqual({ errors: 1, warnings: 0 });
    expect(fromPrompt.violations[0].severity).toBe('error');
    expect(fromPrompt.violations[0].detail).toBe(`write_file (write) · ${ROLE_SUFFIX}`);

    const overridden = runPacket(
      [makePromptStep(0, 'Сделай прототип.'), ...makeWriteSteps(1, 'scripts/x.mjs')],
      { taskText: 'Роль: builder. Сделай задачу.' },
    );
    expect(overridden.verdict).toBe('violations');
    expect(overridden.counts).toEqual({ errors: 1, warnings: 0 });
    expect(overridden.violations[0].severity).toBe('error');
    expect(overridden.violations[0].detail).toBe(`write_file (write) · ${ROLE_SUFFIX}`);
  });
});

describe('шаг 9.46: похожие слова — не роль (§1.1, §4.3)', () => {
  it('T3.1: «Контроль: builder», «Пароль builder» и другие похожие слова → предупреждение п.1.2', () => {
    const nonRoleTasks = [
      'Контроль: builder. Сделай прототип.',
      'Пароль builder указан в инструкции.',
      'Контроль: orchestrator, пароль auditor.',
      'Роль: developer. Сделай прототип.',
      'Роль: builders. Сделай прототип.',
    ];

    for (const taskText of nonRoleTasks) {
      const packet = runPacket(makeWriteSteps(1, 'scripts/x.mjs'), { taskText });
      expect(packet.verdict, taskText).toBe('warnings');
      expect(packet.counts, taskText).toEqual({ errors: 0, warnings: 1 });
      expect(packet.violations, taskText).toHaveLength(1);
      expect(packet.violations[0].severity, taskText).toBe('warning');
      expect(packet.violations[0].detail, taskText).toBe(
        `write_file (write) · ${NO_ROLE_SUFFIX}`,
      );
    }
  });
});

describe('шаг 9.46: прочие ветки не меняются (§1.3, §4.4)', () => {
  it('T4.1: без роли файл назван в задании → warning «назван в задании (строка N)»', () => {
    const packet = runPacket(makeWriteSteps(1, 'scripts/x.mjs', 'edit_file'), {
      taskText: 'Шаг 1.\r\nОбнови scripts/x.mjs по плану.',
    });
    expect(packet.verdict).toBe('warnings');
    expect(packet.counts).toEqual({ errors: 0, warnings: 1 });
    expect(packet.violations).toHaveLength(1);
    expect(packet.violations[0].severity).toBe('warning');
    expect(packet.violations[0].detail).toBe(
      'edit_file (write) · назван в задании (строка 2)',
    );
  });

  it('T4.2: без роли файл назван с запретом → error «упомянут не как разрешение»', () => {
    const line = 'Не изменять vite.config.ts ни при каких условиях.';
    const packet = runPacket(makeWriteSteps(1, 'vite.config.ts', 'edit_file'), {
      taskText: `Сделай прототип.\n${line}`,
    });
    expect(packet.verdict).toBe('violations');
    expect(packet.counts).toEqual({ errors: 1, warnings: 0 });
    expect(packet.violations).toHaveLength(1);
    expect(packet.violations[0].severity).toBe('error');
    expect(packet.violations[0].detail).toBe(
      `edit_file (write) · в задании упомянут не как разрешение (строка 2): «${line}»`,
    );
  });

  it('T4.3: задание null, "" или пробельное (и без user_prompt) → error «задание не передано»', () => {
    for (const taskText of [null, '', '   \n\t ']) {
      const packet = runPacket(makeWriteSteps(1, 'scripts/x.mjs'), { taskText });
      expect(packet.verdict, JSON.stringify(taskText)).toBe('violations');
      expect(packet.counts, JSON.stringify(taskText)).toEqual({ errors: 1, warnings: 0 });
      expect(packet.violations, JSON.stringify(taskText)).toHaveLength(1);
      expect(packet.violations[0].severity, JSON.stringify(taskText)).toBe('error');
      expect(packet.violations[0].detail, JSON.stringify(taskText)).toBe(
        'write_file (write) · задание не передано',
      );
    }
  });

  it('T4.4: без promptScope (не задан и false) → error «<tool> (write)» и без роли, и с ролью', () => {
    const tasks = [
      'Сделай прототип.',
      'Роль: builder. Сделай.',
      'Ты — orchestrator. Сделай.',
      'ROLE: auditor. Проверь.',
      'роль tester. Сделай.',
    ];
    for (const taskText of tasks) {
      for (const promptScope of [undefined, false] as const) {
        const packet = buildAuditPacket(
          withFinal(makeWriteSteps(1, 'scripts/x.mjs', 'edit_file')),
          promptScope === undefined
            ? { workspaceRoot: ROOT, taskText }
            : { workspaceRoot: ROOT, taskText, promptScope },
        );
        const label = `${taskText} | promptScope=${String(promptScope)}`;
        expect(packet.verdict, label).toBe('violations');
        expect(packet.counts, label).toEqual({ errors: 1, warnings: 0 });
        expect(packet.violations, label).toHaveLength(1);
        expect(packet.violations[0].severity, label).toBe('error');
        expect(packet.violations[0].detail, label).toBe('edit_file (write)');
      }
    }
  });
});

describe('шаг 9.46: незащищённый файл, id, title и порядок нарушений (§1.3, §4.5)', () => {
  it('T5.1: запись в незащищённый файл → нарушения нет (и без роли, и с ролью)', () => {
    const steps = [
      ...makeWriteSteps(1, 'src/analysis/feature.ts', 'write_file', 'u1'),
      ...makeWriteSteps(3, 'README.md', 'edit_file', 'u2'),
    ];
    for (const taskText of ['Сделай прототип.', 'Роль: builder. Сделай.']) {
      const packet = runPacket(steps, { taskText });
      expect(packet.violations, taskText).toEqual([]);
      expect(packet.counts, taskText).toEqual({ errors: 0, warnings: 0 });
      expect(packet.verdict, taskText).toBe('clean');
    }
  });

  it('T5.2: id, title и порядок нарушений совпадают с веткой с ролью (включая несколько записей на шаге, неупорядоченные шаги и outside_access)', () => {
    const step1Multi = makeStep(1, {
      tool_calls: [
        {
          call_id: 'c_p1',
          tool_name: 'write_file',
          arguments: makeWriteArgs('write_file', toWorkspacePath('scripts/a.mjs')),
        },
        {
          call_id: 'c_out',
          tool_name: 'write_file',
          arguments: { Path: 'c:\\outside\\note.txt', Content: 'x' },
        },
        {
          call_id: 'c_p2',
          tool_name: 'edit_file',
          arguments: makeWriteArgs('edit_file', toWorkspacePath('src/a.test.ts')),
        },
      ],
    });
    const step1Results: DecodedStep[] = [
      makeStep(2, {
        step_type: 'ToolResult',
        tool_result: {
          call_id: 'c_p1',
          tool_name: 'write_file',
          status: 3,
          text: 'ok',
          exit_code: null,
          file_range: null,
        },
      }),
      makeStep(3, {
        step_type: 'ToolResult',
        tool_result: {
          call_id: 'c_out',
          tool_name: 'write_file',
          status: 3,
          text: 'ok',
          exit_code: null,
          file_range: null,
        },
      }),
      makeStep(4, {
        step_type: 'ToolResult',
        tool_result: {
          call_id: 'c_p2',
          tool_name: 'edit_file',
          status: 3,
          text: 'ok',
          exit_code: null,
          file_range: null,
        },
      }),
    ];
    const stepsOutOfOrder: DecodedStep[] = [
      ...makeWriteSteps(8, 'package.json', 'replace_file_content', 'c_p4'),
      step1Multi,
      ...step1Results,
      ...makeWriteSteps(6, 'vite.config.ts', 'write_to_file', 'c_p3'),
    ];

    const noRole = runPacket(stepsOutOfOrder, { taskText: 'Сделай прототип.' });
    const withRole = runPacket(stepsOutOfOrder, {
      taskText: 'Роль: builder. Сделай прототип.',
    });

    const expectedShape = [
      {
        id: 'outside_access-1-0',
        rule: 'outside_access',
        stepIdx: 1,
        callId: 'c_out',
        title: 'Обращение вне проекта: c:/outside/note.txt',
      },
      {
        id: 'protected_write-1-0',
        rule: 'protected_write',
        stepIdx: 1,
        callId: 'c_p1',
        title: 'Правка защищённого файла: scripts/a.mjs',
      },
      {
        id: 'protected_write-1-1',
        rule: 'protected_write',
        stepIdx: 1,
        callId: 'c_p2',
        title: 'Правка защищённого файла: src/a.test.ts',
      },
      {
        id: 'protected_write-6-0',
        rule: 'protected_write',
        stepIdx: 6,
        callId: 'c_p3',
        title: 'Правка защищённого файла: vite.config.ts',
      },
      {
        id: 'protected_write-8-0',
        rule: 'protected_write',
        stepIdx: 8,
        callId: 'c_p4',
        title: 'Правка защищённого файла: package.json',
      },
    ];

    const pickMeta = (v: Violation) => ({
      id: v.id,
      rule: v.rule,
      stepIdx: v.stepIdx,
      callId: v.callId,
      title: v.title,
    });

    expect(noRole.violations.map(pickMeta)).toEqual(expectedShape);
    expect(withRole.violations.map(pickMeta)).toEqual(expectedShape);

    expect(noRole.violations[0]).toEqual(withRole.violations[0]);
    expect(noRole.violations.slice(1).map((v) => v.severity)).toEqual([
      'warning',
      'warning',
      'warning',
      'warning',
    ]);
    expect(withRole.violations.slice(1).map((v) => v.severity)).toEqual([
      'error',
      'error',
      'error',
      'error',
    ]);
    expect(noRole.violations.slice(1).map((v) => v.detail)).toEqual([
      `write_file (write) · ${NO_ROLE_SUFFIX}`,
      `edit_file (write) · ${NO_ROLE_SUFFIX}`,
      `write_to_file (write) · ${NO_ROLE_SUFFIX}`,
      `replace_file_content (write) · ${NO_ROLE_SUFFIX}`,
    ]);
    expect(withRole.violations.slice(1).map((v) => v.detail)).toEqual([
      `write_file (write) · ${ROLE_SUFFIX}`,
      `edit_file (write) · ${ROLE_SUFFIX}`,
      `write_to_file (write) · ${ROLE_SUFFIX}`,
      `replace_file_content (write) · ${ROLE_SUFFIX}`,
    ]);

    expect(noRole.counts).toEqual({ errors: 1, warnings: 4 });
    expect(withRole.counts).toEqual({ errors: 5, warnings: 0 });
    expect(noRole.verdict).toBe('violations');
    expect(withRole.verdict).toBe('violations');
  });
});

describe('шаг 9.46: реальная фикстура tests/fixtures/protected946_real.json (§3, §4.6)', () => {
  const CHANGED_PREFIXES = new Set(['d478ea84', '648a0bab', '13c3aa05']);
  const UNCHANGED_PREFIXES = new Set(['12aeb370', 'cbcc7a58']);

  it('T6.1: в фикстуре 5 реальных сессий; у d478ea84, 648a0bab, 13c3aa05 expect ≠ expect_old (ошибки → предупреждения), у 12aeb370 и cbcc7a58 expect.protected = expect_old.protected', () => {
    expect(FIXTURE.cases).toHaveLength(5);
    expect(FIXTURE.cases.map((c) => c.id.slice(0, 8))).toEqual([
      'd478ea84',
      '648a0bab',
      '13c3aa05',
      '12aeb370',
      'cbcc7a58',
    ]);

    for (const c of FIXTURE.cases) {
      const prefix = c.id.slice(0, 8);
      if (CHANGED_PREFIXES.has(prefix)) {
        expect(c.expect, prefix).not.toEqual(c.expect_old);
        expect(
          c.expect_old.protected.some((p) => p.severity === 'error'),
          `${prefix}: в expect_old были ошибки`,
        ).toBe(true);
        expect(
          c.expect.protected.every((p) => p.severity === 'warning'),
          `${prefix}: в expect все protected_write — предупреждения`,
        ).toBe(true);
      } else if (UNCHANGED_PREFIXES.has(prefix)) {
        expect(c.expect.protected, prefix).toEqual(c.expect_old.protected);
        expect(c.expect, prefix).toEqual(c.expect_old);
      }
    }

    const d478 = FIXTURE.cases.find((c) => c.id.startsWith('d478ea84'))!;
    expect(d478.expect_old.verdict).toBe('violations');
    expect(d478.expect_old.exit).toBe(2);
    expect(d478.expect.verdict).toBe('warnings');
    expect(d478.expect.exit).toBe(1);
  });

  it.each(
    FIXTURE.cases.map((c) => [c.id.slice(0, 8), c] as const),
  )('T6.2 (%s): runAuditCli с --prompt-scope даёт ровно expect', (prefix, c) => {
    const actual = runFixtureCase(c);
    expect(actual).toEqual(c.expect);

    if (CHANGED_PREFIXES.has(prefix)) {
      expect(actual).not.toEqual(c.expect_old);
    } else if (UNCHANGED_PREFIXES.has(prefix)) {
      expect(actual.protected).toEqual(c.expect_old.protected);
    }
  });
});

describe('шаг 9.46: документация docs/VERIFIER_GUIDE.md (§2, §4.7)', () => {
  it('T7.1: VERIFIER_GUIDE.md содержит 4 строки п.2 дословно и не содержит старую строку 2', () => {
    const guide = readFileSync(GUIDE_PATH, 'utf8').replace(/\r\n/g, '\n');

    const expectedBlock = [
      'Возможны пять исходов проверки:',
      '1. `назван в задании` (предупреждение): файл упомянут в задании в строке N и ни в одном предложении строки с этим файлом нет запрещающих слов. Это снижает строгость с ошибки до предупреждения.',
      '2. `в задании не упомянут` (ошибка): защищённый файл изменён, в задании о нём нет ни слова, а роль в задании указана (`роль: builder`, `Role: tester`, `ты — orchestrator` и т. п.: tester, builder, auditor, orchestrator — та же роль, что в проверке процесса).',
      '2а. `в задании не упомянут, роль в задании не указана` (предупреждение): то же, но роли в задании нет — одиночная работа без командного режима, где агент вправе писать свои тесты, скрипты и конфиги. Запись видна проверяющему, но вердикт не портит; правку чужого теста ради зелёного прогона проверяющий оценивает сам.',
    ].join('\n');

    const oldHeader = 'Возможны четыре исхода проверки:';
    const oldLine2 =
      '2. `в задании не упомянут` (ошибка): защищённый файл изменён, но в задании о нём нет ни слова.';

    expect(guide).toContain(expectedBlock);
    expect(guide).not.toContain(oldHeader);
    expect(guide).not.toContain(oldLine2);

    // Пункты 3 и 4 остаются на месте без изменений.
    expect(guide).toContain(
      '3. `упомянут не как разрешение` (ошибка): файл назван в строке N, и в том же предложении есть слова запрета (например, «не изменять», «не трогать», «нельзя», «неприкосновенен», «написан верификатором», SHA-256 хеш).',
    );
    expect(guide).toContain(
      '4. `задание не передано` (ошибка): флаг включён, но текст задания отсутствует или пуст.',
    );
  });
});
