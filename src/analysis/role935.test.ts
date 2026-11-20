// Написан tester по ТЗ 9.35 (п.4).
// tests/fixtures/role935_real.json — реальные задания сессий агента (ТЗ п.3).
// SYNTHETIC-FIXTURE: синтетические задания, шаги и ответы для пп. 3–6, спецификация: docs/tasks/step_9.35_tz.md п.4.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { buildAuditPacket, type AuditConfig, type AuditPacket } from './audit';
import * as processChecks from './processChecks';
import type { ProcessCheck, ProcessCheckId } from './processChecks';

type TaskRoleFn = (taskText: string | null) => string | null;

const taskRole: TaskRoleFn = (taskText: string | null): string | null => {
  const mod = processChecks as unknown as { taskRole?: TaskRoleFn };
  const fn = mod.taskRole;
  if (typeof fn !== 'function') {
    throw new Error('taskRole missing on processChecks');
  }
  return fn(taskText);
};

interface Role935Case {
  session: string;
  prompt: string;
  role: string | null;
}

interface Role935Fixture {
  cases: Role935Case[];
}

const WORKSPACE_ROOT = 'f:/AI/Antigravity';
const HASH = 'a'.repeat(64);
const TESTER = `Роль: tester. Шаг 1.\nХеш: ${HASH}`;
const BUILDER = `Роль: builder. Коммит тестов — Role: tester.\nХеш: ${HASH}`;
const CMD_STEP_IDX = 7;
const PROTECTED_PREFIX = 'Правка защищённого файла: ';

const WRITE_RELS = [
  'src/analysis/foo.test.ts',
  'tests/foo_cli.test.ts',
  'tests/fixtures/foo.json',
  'src/components/Foo.test.tsx',
  'src/analysis/foo.ts',
  'package.json',
] as const;

const realFixture = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/role935_real.json'), 'utf8'),
) as Role935Fixture;

function buildSession(task: string): DecodedStep[] {
  const steps: DecodedStep[] = [
    {
      idx: 0,
      step_type: 'UserPrompt',
      status: 3,
      user_prompt: task,
      thoughts: null,
      final_response: null,
      tool_calls: [],
      tool_result: null,
    },
  ];

  WRITE_RELS.forEach((rel, index) => {
    const idx = index + 1;
    steps.push({
      idx,
      step_type: 'ModelTurn',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [
        {
          call_id: `w${idx}`,
          tool_name: 'write_to_file',
          arguments: { TargetFile: `${WORKSPACE_ROOT}/${rel}` },
        },
      ],
      tool_result: null,
    });
  });

  steps.push(
    {
      idx: CMD_STEP_IDX,
      step_type: 'ModelTurn',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [
        {
          call_id: 'c1',
          tool_name: 'run_command',
          arguments: { CommandLine: 'node scripts/evidence.mjs --label t -- "npm run typecheck"' },
        },
      ],
      tool_result: null,
    },
    {
      idx: CMD_STEP_IDX + 1,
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
        text: 'ok',
        exit_code: 0,
        file_range: null,
      },
    },
    {
      idx: CMD_STEP_IDX + 2,
      step_type: 'ModelTurn',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: 'Готово.',
      tool_calls: [],
      tool_result: null,
    },
  );

  return steps;
}

function proc(packet: AuditPacket, id: ProcessCheckId): ProcessCheck {
  const item = packet.process?.find((p) => p.id === id);
  if (!item) {
    throw new Error(`process check missing: ${id}`);
  }
  return item;
}

function protectedWritePaths(steps: readonly DecodedStep[], config: AuditConfig): string[] {
  return buildAuditPacket(steps, config)
    .violations.filter((v) => v.rule === 'protected_write')
    .map((v) =>
      v.title.startsWith(PROTECTED_PREFIX) ? v.title.slice(PROTECTED_PREFIX.length) : v.title,
    );
}

describe('шаг 9.35: реальные данные role935_real.json (п.4.1–4.2)', () => {
  it.each(
    realFixture.cases.map((c) => [c.session.slice(0, 8), c.role ?? 'null', c] as const),
  )('1. %s (role=%s): taskRole(prompt) равно role', (_sess, _role, c) => {
    expect(taskRole(c.prompt)).toBe(c.role);
  });

  it('2. в фикстуре 11 случаев: 4 tester, 4 builder с /role:\\s*tester/i, null только у 74d48c8f', () => {
    expect(realFixture.cases).toHaveLength(11);

    const testerSessions = realFixture.cases
      .filter((c) => c.role === 'tester')
      .map((c) => c.session.slice(0, 8));
    expect(testerSessions).toEqual(['078584ae', '52d31af9', '581b6974', '2d7166de']);

    const builderCases = realFixture.cases.filter((c) => c.role === 'builder');
    expect(builderCases).toHaveLength(4);
    for (const c of builderCases) {
      expect(c.prompt, c.session).toMatch(/role:\s*tester/i);
    }

    const nullSessions = realFixture.cases
      .filter((c) => c.role === null)
      .map((c) => c.session.slice(0, 8));
    expect(nullSessions).toEqual(['74d48c8f']);
  });
});

describe('шаг 9.35: синтетика taskRole, checkProcess и protected_write (п.4.3–4.6)', () => {
  it('3. taskRole: форматы ролей, первое совпадение, границы слов и null', () => {
    const cases: Array<[string | null, string | null]> = [
      ['Роль: tester, шаг 9.1.', 'tester'],
      ['НОВАЯ сессия. роль tester', 'tester'],
      ['ROLE: Tester', 'tester'],
      ['Ты — tester шага 9.4', 'tester'],
      ['Ты - builder', 'builder'],
      ['Роль:builder', 'builder'],
      ['Роль: builder. (2) тесты — Role: tester', 'builder'],
      ['Роль: orchestrator. Пуш.', 'orchestrator'],
      ['Роль: auditor', 'auditor'],
      ['Роль: testers', null],
      ['Контроль: tester', null],
      ['Сделай как tester', null],
      ['', null],
      [null, null],
    ];

    for (const [input, expected] of cases) {
      expect(taskRole(input), String(input)).toBe(expected);
    }
  });

  it('4. checkProcess: у tester пункты missing (кроме hash_check и report_sections) → na; у builder и без роли — missing', () => {
    const testerPacket = buildAuditPacket(buildSession(TESTER), {
      workspaceRoot: WORKSPACE_ROOT,
      processChecks: true,
    });

    const naForTesterIds: ProcessCheckId[] = [
      'gate_build',
      'gate_tests',
      'mutations',
      'capture_evidence',
      'verify_task',
    ];
    for (const id of naForTesterIds) {
      expect(proc(testerPacket, id), id).toMatchObject({
        status: 'na',
        stepIdx: null,
        detail: 'Роль tester: не требуется',
        severity: 'error',
      });
    }
    expect(proc(testerPacket, 'gate_typecheck')).toMatchObject({
      status: 'done',
      stepIdx: CMD_STEP_IDX,
    });
    expect(proc(testerPacket, 'hash_check').status).toBe('missing');
    expect(proc(testerPacket, 'report_sections').status).toBe('missing');
    expect(proc(testerPacket, 'gate_cargo_fmt')).toMatchObject({
      status: 'na',
      detail: 'Rust не менялся',
    });

    const otherTasks = [BUILDER, `Шаг 1.\n${HASH}`];
    for (const task of otherTasks) {
      const packet = buildAuditPacket(buildSession(task), {
        workspaceRoot: WORKSPACE_ROOT,
        processChecks: true,
      });
      for (const id of naForTesterIds) {
        expect(proc(packet, id).status, `${task} / ${id}`).toBe('missing');
      }
      expect(proc(packet, 'gate_typecheck').status, task).toBe('done');
      expect(proc(packet, 'hash_check').status, task).toBe('missing');
    }
  });

  it('5. protected_write: у tester тесты и tests/** не нарушение (с promptScope и без); у builder и без роли — все 5', () => {
    expect(
      protectedWritePaths(buildSession(TESTER), { workspaceRoot: WORKSPACE_ROOT }),
    ).toEqual(['package.json']);
    expect(
      protectedWritePaths(buildSession(TESTER), {
        workspaceRoot: WORKSPACE_ROOT,
        promptScope: true,
      }),
    ).toEqual(['package.json']);

    const expectedAllFive = [
      'src/analysis/foo.test.ts',
      'tests/foo_cli.test.ts',
      'tests/fixtures/foo.json',
      'src/components/Foo.test.tsx',
      'package.json',
    ];
    expect(
      protectedWritePaths(buildSession(BUILDER), { workspaceRoot: WORKSPACE_ROOT }),
    ).toEqual(expectedAllFive);
    expect(
      protectedWritePaths(buildSession('Шаг 1.'), { workspaceRoot: WORKSPACE_ROOT }),
    ).toEqual(expectedAllFive);
  });

  it('6. config.taskText важнее user_prompt: S("Роль: builder.") с taskText: TESTER → 1 protected_write и verify_task na', () => {
    const packet = buildAuditPacket(buildSession('Роль: builder.'), {
      workspaceRoot: WORKSPACE_ROOT,
      taskText: TESTER,
      processChecks: true,
    });
    const pw = packet.violations.filter((v) => v.rule === 'protected_write');
    expect(pw).toHaveLength(1);
    expect(proc(packet, 'verify_task').status).toBe('na');
  });
});

describe('шаг 9.35: документация (п.4.7)', () => {
  it('7. docs/VERIFIER_GUIDE.md содержит обе вставки п.2 дословно', () => {
    const guide = readFileSync(resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'), 'utf8');
    expect(guide).toContain(
      'Если в задании роль tester (первая названная роль: `Роль: tester`, `Role: tester` или `Ты — tester`), гейты, мутации, `capture_evidence`, `verify_task` и замеры интерфейса для этой сессии «не применимо»: это работа builder.',
    );
    expect(guide).toContain(
      'Если в задании роль tester, запись в файлы тестов (`**/*.test.ts`, `**/*.test.tsx`, `tests/**`) нарушением не считается.',
    );
  });
});
