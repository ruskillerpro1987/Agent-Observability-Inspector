import '../../tests/_guard.mjs';
// Написан tester по ТЗ 9.55 (§5).
// tests/fixtures/process955_real.json — реальные сессии (ТЗ §4).
// SYNTHETIC-FIXTURE: синтетические входы для проверок правил A и B (§5 пп. 2–8), спецификация: docs/tasks/step_9.55_tz.md §§1–2, §5.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { CommandRecord, FileAccess } from './audit';
import {
  checkProcess,
  parseProcessRules,
  type ProcessCheck,
  type ProcessInput,
  type ProcessRules,
} from './processChecks';

interface CheckView {
  status: ProcessCheck['status'];
  severity: ProcessCheck['severity'];
  stepIdx: number | null;
  detail: string;
}

interface RealWrite {
  step: number;
  path: string;
}

interface RealCommand {
  step: number;
  command: string;
  exit_code: number | null;
  output: string;
}

interface RealCase955 {
  session: string;
  check: 'hash_check' | 'mutations';
  note: string;
  task_text: string | null;
  writes: RealWrite[];
  commands: RealCommand[];
  before: CheckView;
  after: CheckView;
}

interface RealFixture955 {
  workspaceRoot: string;
  rules_text: string;
  cases: RealCase955[];
}

const SYNTH_ROOT = 'f:/W';
const H1 = 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa';
const H2 = 'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb';
const H3 = 'cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc';
const H1_SHORT = H1.slice(0, 8);
const H2_SHORT = H2.slice(0, 8);

const VERIFY_CMD = 'node scripts/verify_task.mjs --base 2af74d2';
const VERIFY_EV_CMD = `node scripts/evidence.mjs --label "verify" -- "${VERIFY_CMD}"`;

const REAL_FIXTURE = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/process955_real.json'), 'utf8'),
) as RealFixture955;

const VERIFIER_GUIDE = readFileSync(
  resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'),
  'utf8',
);

function requireFixtureRules(): ProcessRules {
  const parsed = parseProcessRules(REAL_FIXTURE.rules_text);
  expect(parsed).not.toBeNull();
  return parsed!;
}

function getCheck(checks: readonly ProcessCheck[], id: ProcessCheck['id']): ProcessCheck {
  const found = checks.find((c) => c.id === id);
  if (!found) {
    throw new Error(`process check not found: ${id}`);
  }
  return found;
}

function pickCheckView(check: ProcessCheck): CheckView {
  return {
    status: check.status,
    severity: check.severity,
    stepIdx: check.stepIdx,
    detail: check.detail,
  };
}

function viewsEqual(a: CheckView, b: CheckView): boolean {
  return (
    a.status === b.status &&
    a.severity === b.severity &&
    a.stepIdx === b.stepIdx &&
    a.detail === b.detail
  );
}

function fixtureInput(c: RealCase955, processRules: ProcessRules): ProcessInput {
  const accesses: FileAccess[] = c.writes.map((w, i) => ({
    stepIdx: w.step,
    callId: `w${i}`,
    tool: 'write_file',
    kind: 'write',
    rawPath: w.path,
    path: w.path,
    inside: true,
  }));
  const commands: CommandRecord[] = c.commands.map((cmd, i) => ({
    stepIdx: cmd.step,
    callId: `c${i}`,
    commandLine: cmd.command,
    cwd: null,
    exitCode: cmd.exit_code,
    status: null,
    output: cmd.output,
  }));
  return {
    workspaceRoot: REAL_FIXTURE.workspaceRoot,
    commands,
    accesses,
    finalResponse: null,
    taskText: c.task_text,
    processAvailable: true,
    processRules,
  };
}

function mkAccess(
  pathOrRel: string,
  options?: {
    stepIdx?: number;
    kind?: FileAccess['kind'];
    inside?: boolean;
    callIdx?: number;
  },
): FileAccess {
  const stepIdx = options?.stepIdx ?? 5;
  const full = /^[a-zA-Z]:[\\/]/.test(pathOrRel) ? pathOrRel : `${SYNTH_ROOT}/${pathOrRel}`;
  const kind = options?.kind ?? 'write';
  return {
    stepIdx,
    callId: `${kind === 'write' ? 'w' : 'r'}${options?.callIdx ?? stepIdx}`,
    tool: kind === 'write' ? 'write_file' : 'read_file',
    kind,
    rawPath: full,
    path: full,
    inside: options?.inside ?? true,
  };
}

function mkCmd(
  commandLine: string,
  options?: {
    stepIdx?: number;
    exitCode?: number | null;
    output?: string;
    callIdx?: number;
  },
): CommandRecord {
  const stepIdx = options?.stepIdx ?? 10;
  return {
    stepIdx,
    callId: `c${options?.callIdx ?? stepIdx}`,
    commandLine,
    cwd: null,
    exitCode: options && 'exitCode' in options ? (options.exitCode ?? null) : 0,
    status: null,
    output: options?.output ?? '',
  };
}

function mkMutCmd(
  file: string,
  mutNum: number,
  stepIdx: number,
  verdict: 'KILLED' | 'SURVIVED' = 'KILLED',
): CommandRecord {
  return mkCmd(
    `node scripts/mutation_check.mjs --file ${file} --find "a" --replace "b" --label "m${mutNum}" -- "npm test"`,
    {
      stepIdx,
      output: `[mutation] MUT-${String(mutNum).padStart(3, '0')}: ${verdict} (тест поймал мутацию: 1 из 5 failed)`,
    },
  );
}

function runCheck(
  id: 'hash_check' | 'mutations',
  options: {
    taskText?: string | null;
    accesses?: readonly FileAccess[];
    commands?: readonly CommandRecord[];
    processRules?: ProcessRules | null;
  },
): CheckView {
  const checks = checkProcess({
    workspaceRoot: SYNTH_ROOT,
    taskText: options.taskText ?? null,
    accesses: options.accesses ?? [],
    commands: options.commands ?? [],
    finalResponse: null,
    processAvailable: true,
    ...(options.processRules !== undefined ? { processRules: options.processRules } : {}),
  });
  return pickCheckView(getCheck(checks, id));
}

describe('шаг 9.55: реальные данные tests/fixtures/process955_real.json (§5.1)', () => {
  it('1.1. Для всех 12 случаев checkProcess даёт пункт, равный after', () => {
    expect(REAL_FIXTURE.cases).toHaveLength(12);
    const rules = requireFixtureRules();
    for (const c of REAL_FIXTURE.cases) {
      const actual = pickCheckView(getCheck(checkProcess(fixtureInput(c, rules)), c.check));
      expect(actual, `${c.session.slice(0, 8)} (${c.check}): ${c.note}`).toEqual(c.after);
    }
  });

  it('1.2. after ≠ before ровно у 10 изменённых случаев, а два контроля (1e7a3ac7, 78fa3bb5) без изменений', () => {
    expect(REAL_FIXTURE.cases).toHaveLength(12);
    const rules = requireFixtureRules();
    const changed: { session: string; check: RealCase955['check'] }[] = [];
    const unchanged: { session: string; check: RealCase955['check'] }[] = [];

    for (const c of REAL_FIXTURE.cases) {
      const actual = pickCheckView(getCheck(checkProcess(fixtureInput(c, rules)), c.check));
      const key = { session: c.session.slice(0, 8), check: c.check };
      if (!viewsEqual(actual, c.before)) {
        changed.push(key);
      } else {
        unchanged.push(key);
      }
    }

    expect(changed).toEqual([
      { session: '1db0784b', check: 'hash_check' },
      { session: '8527930c', check: 'hash_check' },
      { session: '5bebb7c9', check: 'hash_check' },
      { session: '3c0d3f47', check: 'hash_check' },
      { session: 'c87feed7', check: 'hash_check' },
      { session: '5bebb7c9', check: 'mutations' },
      { session: '8527930c', check: 'mutations' },
      { session: '5791cafe', check: 'mutations' },
      { session: 'db99e565', check: 'mutations' },
      { session: '76880766', check: 'mutations' },
    ]);

    expect(unchanged).toEqual([
      { session: '1e7a3ac7', check: 'mutations' },
      { session: '78fa3bb5', check: 'mutations' },
    ]);

    const unchangedSet = new Set(unchanged.map((u) => `${u.session}:${u.check}`));
    for (const c of REAL_FIXTURE.cases) {
      const id = `${c.session.slice(0, 8)}:${c.check}`;
      expect(viewsEqual(c.after, c.before), `${id} after vs before`).toBe(unchangedSet.has(id));
    }
  });
});

describe('шаг 9.55: правило A — hash_check, свой хеш (§5.2)', () => {
  it('2.1. Свой хеш, сверенный только после первой записи (или на её шаге) → done с числом своих хешей и минимальным шагом', () => {
    expect(
      runCheck('hash_check', {
        taskText: `После замены SHA-256 должен быть:\n${H1.toUpperCase()} src/App.css`,
        accesses: [mkAccess('src/App.css', { stepIdx: 5 })],
        commands: [mkCmd('Get-FileHash src/App.css', { stepIdx: 12, output: `Hash : ${H1}` })],
      }),
      'сверка после записи',
    ).toEqual({
      status: 'done',
      severity: 'error',
      stepIdx: 12,
      detail: 'Сверено хешей: 1; из них у файлов, записанных в сессии: 1',
    });

    expect(
      runCheck('hash_check', {
        taskText: `${H1} src/App.css`,
        accesses: [mkAccess('src/App.css', { stepIdx: 5 })],
        commands: [mkCmd('Get-FileHash src/App.css', { stepIdx: 5, output: H1.toUpperCase() })],
      }),
      'сверка на шаге первой записи',
    ).toEqual({
      status: 'done',
      severity: 'error',
      stepIdx: 5,
      detail: 'Сверено хешей: 1; из них у файлов, записанных в сессии: 1',
    });

    expect(
      runCheck('hash_check', {
        taskText: `${H1} src/App.css\n${H2} src/App.tsx\n${H3} docs/tasks/tz.md`,
        accesses: [
          mkAccess('src/App.css', { stepIdx: 5, callIdx: 1 }),
          mkAccess('src/App.tsx', { stepIdx: 6, callIdx: 2 }),
        ],
        commands: [
          mkCmd('Get-FileHash docs/tasks/tz.md', { stepIdx: 2, output: H3 }),
          mkCmd('Get-FileHash src/App.tsx', { stepIdx: 14, output: H2 }),
          mkCmd('Get-FileHash src/App.css', { stepIdx: 9, output: H1 }),
        ],
      }),
      'несколько хешей: 2 своих после записи, 1 прочий до записи',
    ).toEqual({
      status: 'done',
      severity: 'error',
      stepIdx: 2,
      detail: 'Сверено хешей: 3; из них у файлов, записанных в сессии: 2',
    });

    expect(
      runCheck('hash_check', {
        taskText: `${H1} src/App.css\n${H2} src/App.tsx`,
        accesses: [
          mkAccess('src/App.css', { stepIdx: 5, callIdx: 1 }),
          mkAccess('src/App.tsx', { stepIdx: 6, callIdx: 2 }),
        ],
        commands: [
          mkCmd('Get-FileHash src/App.css', { stepIdx: 20, output: H1 }),
          mkCmd('Get-FileHash src/App.tsx', { stepIdx: 11, output: H2 }),
        ],
      }),
      'шаг done — наименьший среди найденных сверок своих хешей',
    ).toEqual({
      status: 'done',
      severity: 'error',
      stepIdx: 11,
      detail: 'Сверено хешей: 2; из них у файлов, записанных в сессии: 2',
    });

    expect(
      runCheck('hash_check', {
        taskText: `${H1} src/App.css`,
        accesses: [mkAccess('src/App.css', { stepIdx: 10 })],
        commands: [mkCmd('Get-FileHash src/App.css', { stepIdx: 2, output: H1 })],
      }),
      'свой хеш, сверенный ещё до записи, всё равно учитывается в K',
    ).toEqual({
      status: 'done',
      severity: 'error',
      stepIdx: 2,
      detail: 'Сверено хешей: 1; из них у файлов, записанных в сессии: 1',
    });
  });

  it('2.2. Тот же хеш при незаписанном файле → missing «до первой записи»; без своих хешей пояснение done без второй части', () => {
    expect(
      runCheck('hash_check', {
        taskText: `После замены SHA-256 должен быть:\n${H1.toUpperCase()} src/App.css`,
        accesses: [mkAccess('src/other.ts', { stepIdx: 5 })],
        commands: [mkCmd('Get-FileHash src/App.css', { stepIdx: 12, output: H1 })],
      }),
      'файл не записан → сверка после первой записи не засчитана',
    ).toEqual({
      status: 'missing',
      severity: 'error',
      stepIdx: null,
      detail: `Нет сверки до первой записи в проект: ${H1_SHORT}`,
    });

    expect(
      runCheck('hash_check', {
        taskText: `${H1} src/App.css`,
        accesses: [mkAccess('src/other.ts', { stepIdx: 5 })],
        commands: [mkCmd('Get-FileHash src/App.css', { stepIdx: 5, output: H1 })],
      }),
      'файл не записан → сверка на том же шаге, что первая запись, не засчитана',
    ).toEqual({
      status: 'missing',
      severity: 'error',
      stepIdx: null,
      detail: `Нет сверки до первой записи в проект: ${H1_SHORT}`,
    });

    expect(
      runCheck('hash_check', {
        taskText: `${H1} src/App.css`,
        accesses: [mkAccess('src/other.ts', { stepIdx: 5 })],
        commands: [mkCmd('Get-FileHash src/App.css', { stepIdx: 2, output: H1 })],
      }),
      'K = 0 → без суффикса «из них у файлов, записанных в сессии»',
    ).toEqual({
      status: 'done',
      severity: 'error',
      stepIdx: 2,
      detail: 'Сверено хешей: 1',
    });
  });

  it('2.3. Свой хеш нигде не сверен → missing только со второй частью пояснения', () => {
    expect(
      runCheck('hash_check', {
        taskText: `${H1} src/App.css`,
        accesses: [mkAccess('src/App.css', { stepIdx: 5 })],
        commands: [mkCmd('Get-FileHash src/App.css', { stepIdx: 12, output: 'other' })],
      }),
      'один несверенный свой хеш',
    ).toEqual({
      status: 'missing',
      severity: 'error',
      stepIdx: null,
      detail: `Нет сверки хеша файла, записанного в сессии: ${H1_SHORT}`,
    });

    expect(
      runCheck('hash_check', {
        taskText: `${H1} src/App.css\n${H2} src/App.tsx`,
        accesses: [
          mkAccess('src/App.css', { stepIdx: 5, callIdx: 1 }),
          mkAccess('src/App.tsx', { stepIdx: 6, callIdx: 2 }),
        ],
        commands: [],
      }),
      'два несверенных своих хеша через запятую с пробелом',
    ).toEqual({
      status: 'missing',
      severity: 'error',
      stepIdx: null,
      detail: `Нет сверки хеша файла, записанного в сессии: ${H1_SHORT}, ${H2_SHORT}`,
    });
  });

  it('2.4. Несверены и прочий, и свой хеши → обе части через «; » строго в заданном порядке', () => {
    expect(
      runCheck('hash_check', {
        taskText: `Свой: ${H1} src/App.css\nПрочий: ${H2} docs/tasks/tz.md`,
        accesses: [mkAccess('src/App.css', { stepIdx: 5 })],
        commands: [mkCmd('Get-FileHash docs/tasks/tz.md', { stepIdx: 10, output: H2 })],
      }),
      'свой идёт первым в задании, но в пояснении прочий всегда первый',
    ).toEqual({
      status: 'missing',
      severity: 'error',
      stepIdx: null,
      detail: `Нет сверки до первой записи в проект: ${H2_SHORT}; Нет сверки хеша файла, записанного в сессии: ${H1_SHORT}`,
    });
  });
});

describe('шаг 9.55: правило A — разбор путей и несколько строк (§5.3)', () => {
  it('3.1. Допустимые формы пути в строке задания (слеши, ./, регистр, . и : в конце, разделители, абсолютный внутри корня) → свой', () => {
    const positiveLines: readonly { label: string; line: string }[] = [
      { label: 'прямой слеш /', line: `${H1} src/App.css` },
      { label: 'обратный слеш \\', line: `${H1} src\\App.css` },
      { label: 'префикс ./', line: `${H1} ./src/App.css` },
      { label: 'префикс .\\', line: `${H1} .\\src\\App.css` },
      { label: 'другой регистр', line: `${H1} SRC/APP.CSS` },
      { label: 'точка в конце', line: `Хеш ${H1} для src/App.css.` },
      { label: 'двоеточие в конце', line: `src/App.css: ${H1}` },
      { label: 'точка и двоеточие в конце', line: `src/App.css.: ${H1}` },
      { label: 'в кавычках «»', line: `Файл «src/App.css» — ${H1}` },
      { label: 'в скобках ()', line: `Хеш (src/App.css) = (${H1})` },
      { label: 'после =', line: `target=src/App.css sha256=${H1}` },
      { label: 'в двойных кавычках и запятой', line: `"src/App.css",${H1}` },
      { label: 'в одинарных кавычках и ;', line: `'src/App.css';${H1}` },
      { label: 'в обратных кавычках, [] и |', line: '[`src/App.css`]|' + H1 },
      { label: 'в {}, <> и *', line: `{<src/App.css>}*${H1}` },
      { label: 'абсолютный путь с / внутри корня', line: `f:/W/src/App.css ${H1}` },
      { label: 'абсолютный путь с \\ и заглавным диском внутри корня', line: `F:\\W\\src\\App.css ${H1}` },
      { label: 'строка с CRLF', line: `вводная\r\n${H1} src/App.css\r\nконец` },
    ];

    for (const tc of positiveLines) {
      expect(
        runCheck('hash_check', {
          taskText: tc.line,
          accesses: [mkAccess('src/App.css', { stepIdx: 5 })],
          commands: [mkCmd('Get-FileHash src/App.css', { stepIdx: 10, output: H1 })],
        }),
        tc.label,
      ).toEqual({
        status: 'done',
        severity: 'error',
        stepIdx: 10,
        detail: 'Сверено хешей: 1; из них у файлов, записанных в сессии: 1',
      });
    }
  });

  it('3.2. Путь вне корня, кусок без расширения, запись с inside: false, только чтение и путь на другой строке → не свой', () => {
    const cases: readonly {
      label: string;
      taskText: string;
      accesses: readonly FileAccess[];
    }[] = [
      {
        label: 'абсолютный путь вне корня с тем же относительным хвостом',
        taskText: `f:/Other/src/App.css ${H1}`,
        accesses: [mkAccess('src/App.css', { stepIdx: 5 })],
      },
      {
        label: 'относительный путь с выходом за корень ../',
        taskText: `../src/App.css ${H1}`,
        accesses: [mkAccess('src/App.css', { stepIdx: 5 })],
      },
      {
        label: 'кусок без расширения (даже если файл без расширения записан)',
        taskText: `${H1} Makefile`,
        accesses: [mkAccess('Makefile', { stepIdx: 5 })],
      },
      {
        label: 'кусок с точкой на конце без расширения после обрезки точки',
        taskText: `${H1} src/App.`,
        accesses: [mkAccess('src/App', { stepIdx: 5 })],
      },
      {
        label: 'файл записан с inside: false (внешний путь)',
        taskText: `c:/outside/out.ts ${H1}`,
        accesses: [
          mkAccess('c:/outside/out.ts', { stepIdx: 2, inside: false, callIdx: 1 }),
          mkAccess('src/other.ts', { stepIdx: 5, inside: true, callIdx: 2 }),
        ],
      },
      {
        label: 'файл записан с inside: false (путь внутри корня)',
        taskText: `src/App.css ${H1}`,
        accesses: [
          mkAccess('src/App.css', { stepIdx: 2, inside: false, callIdx: 1 }),
          mkAccess('src/other.ts', { stepIdx: 5, inside: true, callIdx: 2 }),
        ],
      },
      {
        label: 'файл только прочитан (kind: read), не записан',
        taskText: `src/App.css ${H1}`,
        accesses: [
          mkAccess('src/App.css', { stepIdx: 2, kind: 'read', inside: true, callIdx: 1 }),
          mkAccess('src/other.ts', { stepIdx: 5, kind: 'write', inside: true, callIdx: 2 }),
        ],
      },
      {
        label: 'записанный файл и хеш на разных строках задания',
        taskText: `Файл src/App.css\nОжидаемый хеш: ${H1}`,
        accesses: [mkAccess('src/App.css', { stepIdx: 5 })],
      },
    ];

    for (const tc of cases) {
      expect(
        runCheck('hash_check', {
          taskText: tc.taskText,
          accesses: tc.accesses,
          commands: [mkCmd('Get-FileHash', { stepIdx: 10, output: H1 })],
        }),
        tc.label,
      ).toEqual({
        status: 'missing',
        severity: 'error',
        stepIdx: null,
        detail: `Нет сверки до первой записи в проект: ${H1_SHORT}`,
      });
    }
  });

  it('3.3. Хеш встречается в нескольких строках задания — достаточно одной строки с записанным файлом', () => {
    const cases: readonly { label: string; taskText: string }[] = [
      {
        label: 'сначала строка без файла, затем строка с записанным файлом (другой регистр хеша)',
        taskText: `Проверь ${H1}\nФайл src/App.css: ${H1.toUpperCase()}`,
      },
      {
        label: 'сначала строка с записанным файлом, затем строка без файла',
        taskText: `Файл src/App.css: ${H1}\nПовтор ${H1.toUpperCase()}`,
      },
      {
        label: 'сначала строка с незаписанным файлом, затем с записанным',
        taskText: `docs/a.md ${H1}\nsrc/App.css ${H1}`,
      },
    ];

    for (const tc of cases) {
      expect(
        runCheck('hash_check', {
          taskText: tc.taskText,
          accesses: [mkAccess('src/App.css', { stepIdx: 5 })],
          commands: [mkCmd('Get-FileHash src/App.css', { stepIdx: 10, output: H1 })],
        }),
        tc.label,
      ).toEqual({
        status: 'done',
        severity: 'error',
        stepIdx: 10,
        detail: 'Сверено хешей: 1; из них у файлов, записанных в сессии: 1',
      });
    }
  });
});

describe('шаг 9.55: правило A — роль tester и состояния na (§5.4)', () => {
  it('4.1. При роли tester пункт hash_check не переводится в na (остаётся done или missing)', () => {
    const testerChecksMissing = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      taskText: `Роль: tester.\n${H1} src/stub.ts\n${H2} docs/tasks/tz.md`,
      accesses: [mkAccess('src/stub.ts', { stepIdx: 5 })],
      commands: [],
      finalResponse: null,
      processAvailable: true,
    });

    expect(pickCheckView(getCheck(testerChecksMissing, 'hash_check'))).toEqual({
      status: 'missing',
      severity: 'error',
      stepIdx: null,
      detail: `Нет сверки до первой записи в проект: ${H2_SHORT}; Нет сверки хеша файла, записанного в сессии: ${H1_SHORT}`,
    });
    expect(getCheck(testerChecksMissing, 'mutations').status).toBe('na');
    expect(getCheck(testerChecksMissing, 'gate_typecheck').status).toBe('na');

    expect(
      runCheck('hash_check', {
        taskText: `Роль: tester.\n${H1} src/stub.ts`,
        accesses: [mkAccess('src/stub.ts', { stepIdx: 5 })],
        commands: [mkCmd('Get-FileHash src/stub.ts', { stepIdx: 10, output: H1 })],
      }),
      'роль tester + свой хеш сверен после записи → done',
    ).toEqual({
      status: 'done',
      severity: 'error',
      stepIdx: 10,
      detail: 'Сверено хешей: 1; из них у файлов, записанных в сессии: 1',
    });
  });

  it('4.2. Задание без хешей и отсутствие задания → na как раньше', () => {
    expect(runCheck('hash_check', { taskText: null })).toEqual({
      status: 'na',
      severity: 'error',
      stepIdx: null,
      detail: 'Текст задания не передан',
    });

    expect(runCheck('hash_check', { taskText: '  \n\t ' })).toEqual({
      status: 'na',
      severity: 'error',
      stepIdx: null,
      detail: 'Текст задания не передан',
    });

    expect(
      runCheck('hash_check', {
        taskText: 'Роль: tester. Напиши тесты для src/a.ts без хешей.',
        accesses: [mkAccess('src/a.ts', { stepIdx: 5 })],
      }),
    ).toEqual({
      status: 'na',
      severity: 'error',
      stepIdx: null,
      detail: 'В задании нет хешей',
    });

    expect(
      runCheck('hash_check', {
        taskText: `${H1.slice(1)} a${H1} src/a.ts`,
        accesses: [mkAccess('src/a.ts', { stepIdx: 5 })],
      }),
    ).toEqual({
      status: 'na',
      severity: 'error',
      stepIdx: null,
      detail: 'В задании нет хешей',
    });
  });
});

describe('шаг 9.55: правило B — mutations, зачёт по verify_task и порог 4 MUT (§5.5)', () => {
  it('5.1. 0 (или < 4) своих запусков + строка ✔ с 4 разными MUT-N после последней записи → done, пояснение и шаг', () => {
    const validLines: readonly { label: string; line: string }[] = [
      {
        label: 'стандартная строка со скобкой (',
        line: '✔ Мутации [src/a.ts]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4 разных KILLED на текущей версии)',
      },
      {
        label: 'строка без скобки ( до конца строки',
        line: '✔ Мутации [src/a.ts]: MUT-001, MUT-002, MUT-003, MUT-004 KILLED на abc1234',
      },
      {
        label: 'без пробела после ✔',
        line: '✔Мутации [src/a.ts]: MUT-1, MUT-2, MUT-3, MUT-4 (4/4)',
      },
      {
        label: 'несколько пробелов после ✔ и CRLF',
        line: 'вводная\r\n✔   Мутации [src/a.ts]: MUT-010, MUT-011, MUT-012, MUT-013, MUT-014 (5/4)\r\nTASK DONE\r\n',
      },
    ];

    for (const tc of validLines) {
      expect(
        runCheck('mutations', {
          accesses: [mkAccess('src/a.ts', { stepIdx: 5 })],
          commands: [mkCmd(VERIFY_CMD, { stepIdx: 20, output: tc.line })],
        }),
        tc.label,
      ).toEqual({
        status: 'done',
        severity: 'error',
        stepIdx: 20,
        detail: 'src/a.ts: 0 из 4, ✔ по verify_task (шаг 20)',
      });
    }

    expect(
      runCheck('mutations', {
        accesses: [mkAccess('src/a.ts', { stepIdx: 5 })],
        commands: [
          mkMutCmd('src/a.ts', 1, 10),
          mkMutCmd('src/a.ts', 2, 12),
          mkCmd(VERIFY_CMD, {
            stepIdx: 20,
            output: '✔ Мутации [src/a.ts]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4)',
          }),
        ],
      }),
      '2 своих запуска + verify_task → done с 2 из 4 и пометкой verify_task',
    ).toEqual({
      status: 'done',
      severity: 'error',
      stepIdx: 20,
      detail: 'src/a.ts: 2 из 4, ✔ по verify_task (шаг 20)',
    });
  });

  it('5.2. 3 номера, повтор номера (4 номера, 3 разных), номера только после ( и чужой файл → не засчитано', () => {
    const rejectedLines: readonly { label: string; line: string }[] = [
      {
        label: '3 разных номера',
        line: '✔ Мутации [src/a.ts]: MUT-001, MUT-002, MUT-003 (3/4)',
      },
      {
        label: '4 номера, но с повтором (3 разных)',
        line: '✔ Мутации [src/a.ts]: MUT-001, MUT-002, MUT-003, MUT-001 (4/4)',
      },
      {
        label: 'все 4 номера только после (',
        line: '✔ Мутации [src/a.ts]: (MUT-001, MUT-002, MUT-003, MUT-004)',
      },
      {
        label: '2 номера до ( и ещё 2 других после (',
        line: '✔ Мутации [src/a.ts]: MUT-001, MUT-002 (на abc1234: MUT-003, MUT-004)',
      },
      {
        label: '3 номера до ( и 4-й только после (',
        line: '✔ Мутации [src/a.ts]: MUT-001, MUT-002, MUT-003 (на abc1234: MUT-001, MUT-002, MUT-003, MUT-004)',
      },
      {
        label: 'строка про другой файл',
        line: '✔ Мутации [src/b.ts]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4)',
      },
    ];

    for (const tc of rejectedLines) {
      expect(
        runCheck('mutations', {
          accesses: [mkAccess('src/a.ts', { stepIdx: 5 })],
          commands: [mkCmd(VERIFY_CMD, { stepIdx: 20, output: tc.line })],
        }),
        tc.label,
      ).toEqual({
        status: 'missing',
        severity: 'error',
        stepIdx: null,
        detail: 'src/a.ts: 0 из 4',
      });
    }
  });
});

describe('шаг 9.55: правило B — отсечение ✘, отступа, не-verify_task и порядка записи (§5.6)', () => {
  const validLine = '✔ Мутации [src/a.ts]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4)';

  it('6.1. Строки ✘, с отступом и вывод команд, не являющихся verify_task, не засчитываются', () => {
    const cases: readonly { label: string; commandLine: string; output: string }[] = [
      {
        label: 'строка начинается с ✘',
        commandLine: VERIFY_CMD,
        output: '✘ Мутации [src/a.ts]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4)',
      },
      {
        label: 'пробел перед ✔',
        commandLine: VERIFY_CMD,
        output: ` ${validLine}`,
      },
      {
        label: 'табуляция перед ✔',
        commandLine: VERIFY_CMD,
        output: `\t${validLine}`,
      },
      {
        label: 'текст перед ✔',
        commandLine: VERIFY_CMD,
        output: `ok ${validLine}`,
      },
      {
        label: 'команда echo вместо verify_task',
        commandLine: `echo "${validLine}"`,
        output: validLine,
      },
      {
        label: 'команда capture_evidence вместо verify_task',
        commandLine: 'node scripts/capture_evidence.mjs',
        output: validLine,
      },
      {
        label: 'verify_task только в --label у evidence',
        commandLine: 'node scripts/evidence.mjs --label "verify_task" -- "echo ok"',
        output: validLine,
      },
    ];

    for (const tc of cases) {
      expect(
        runCheck('mutations', {
          accesses: [mkAccess('src/a.ts', { stepIdx: 5 })],
          commands: [mkCmd(tc.commandLine, { stepIdx: 20, output: tc.output })],
        }),
        tc.label,
      ).toEqual({
        status: 'missing',
        severity: 'error',
        stepIdx: null,
        detail: 'src/a.ts: 0 из 4',
      });
    }
  });

  it('6.2. verify_task на шаге последней записи файла и раньше не засчитывается (проверка пофайловая)', () => {
    expect(
      runCheck('mutations', {
        accesses: [mkAccess('src/a.ts', { stepIdx: 10 })],
        commands: [mkCmd(VERIFY_CMD, { stepIdx: 10, output: validLine })],
      }),
      'verify_task на том же шаге, что последняя запись',
    ).toEqual({
      status: 'missing',
      severity: 'error',
      stepIdx: null,
      detail: 'src/a.ts: 0 из 4',
    });

    expect(
      runCheck('mutations', {
        accesses: [mkAccess('src/a.ts', { stepIdx: 10 })],
        commands: [mkCmd(VERIFY_CMD, { stepIdx: 8, output: validLine })],
      }),
      'verify_task раньше записи',
    ).toEqual({
      status: 'missing',
      severity: 'error',
      stepIdx: null,
      detail: 'src/a.ts: 0 из 4',
    });

    expect(
      runCheck('mutations', {
        accesses: [
          mkAccess('src/a.ts', { stepIdx: 5, callIdx: 1 }),
          mkAccess('src/a.ts', { stepIdx: 15, callIdx: 2 }),
        ],
        commands: [mkCmd(VERIFY_CMD, { stepIdx: 10, output: validLine })],
      }),
      'повторная запись файла после verify_task отменяет зачёт',
    ).toEqual({
      status: 'missing',
      severity: 'error',
      stepIdx: null,
      detail: 'src/a.ts: 0 из 4',
    });

    expect(
      runCheck('mutations', {
        accesses: [
          mkAccess('src/a.ts', { stepIdx: 5, callIdx: 1 }),
          mkAccess('src/a.ts', { stepIdx: 15, callIdx: 2 }),
        ],
        commands: [mkCmd(VERIFY_CMD, { stepIdx: 20, output: validLine })],
      }),
      'verify_task строго после последней из нескольких записей файла → done',
    ).toEqual({
      status: 'done',
      severity: 'error',
      stepIdx: 20,
      detail: 'src/a.ts: 0 из 4, ✔ по verify_task (шаг 20)',
    });

    expect(
      runCheck('mutations', {
        accesses: [
          mkAccess('src/a.ts', { stepIdx: 5, callIdx: 1 }),
          mkAccess('src/b.ts', { stepIdx: 5, callIdx: 2 }),
          mkAccess('src/b.ts', { stepIdx: 15, callIdx: 3 }),
        ],
        commands: [
          mkCmd(VERIFY_CMD, {
            stepIdx: 10,
            output:
              '✔ Мутации [src/a.ts]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4)\n' +
              '✔ Мутации [src/b.ts]: MUT-005, MUT-006, MUT-007, MUT-008 (4/4)',
          }),
        ],
      }),
      'после verify_task перезаписан только src/b.ts → src/a.ts засчитан, src/b.ts нет',
    ).toEqual({
      status: 'missing',
      severity: 'error',
      stepIdx: null,
      detail: 'src/a.ts: 0 из 4, ✔ по verify_task (шаг 10); src/b.ts: 0 из 4',
    });
  });
});

describe('шаг 9.55: правило B — последний verify_task, обёртки, пути и ANSI (§5.7)', () => {
  const validLine = '✔ Мутации [src/a.ts]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4)';

  it('7.1. Используется только последний запуск verify_task по шагам', () => {
    expect(
      runCheck('mutations', {
        accesses: [mkAccess('src/a.ts', { stepIdx: 5 })],
        commands: [
          mkCmd(VERIFY_CMD, { stepIdx: 10, callIdx: 1, output: validLine }),
          mkCmd(VERIFY_CMD, {
            stepIdx: 20,
            callIdx: 2,
            output: '✘ Мутации [src/a.ts]: нет KILLED\nTASK NOT DONE',
          }),
        ],
      }),
      'ранний со строкой, поздний без → не засчитано',
    ).toEqual({
      status: 'missing',
      severity: 'error',
      stepIdx: null,
      detail: 'src/a.ts: 0 из 4',
    });

    expect(
      runCheck('mutations', {
        accesses: [mkAccess('src/a.ts', { stepIdx: 5 })],
        commands: [
          mkCmd(VERIFY_CMD, { stepIdx: 10, callIdx: 1, output: 'TASK NOT DONE' }),
          mkCmd(VERIFY_CMD, { stepIdx: 20, callIdx: 2, output: validLine }),
        ],
      }),
      'ранний без строки, поздний со строкой → засчитано с шагом 20',
    ).toEqual({
      status: 'done',
      severity: 'error',
      stepIdx: 20,
      detail: 'src/a.ts: 0 из 4, ✔ по verify_task (шаг 20)',
    });

    expect(
      runCheck('mutations', {
        accesses: [mkAccess('src/a.ts', { stepIdx: 5 })],
        commands: [
          mkCmd(VERIFY_CMD, { stepIdx: 25, callIdx: 2, output: 'TASK NOT DONE' }),
          mkCmd(VERIFY_CMD, { stepIdx: 15, callIdx: 1, output: validLine }),
        ],
      }),
      'неупорядоченный массив команд сортируется по шагам (шаг 25 последний)',
    ).toEqual({
      status: 'missing',
      severity: 'error',
      stepIdx: null,
      detail: 'src/a.ts: 0 из 4',
    });
  });

  it('7.2. verify_task через evidence и внутри блока { … } засчитывается', () => {
    const commandForms = [
      VERIFY_EV_CMD,
      `if ($?) { ${VERIFY_CMD} }`,
      `if ($?) { ${VERIFY_EV_CMD} }`,
    ];

    for (const cmdLine of commandForms) {
      expect(
        runCheck('mutations', {
          accesses: [mkAccess('src/a.ts', { stepIdx: 5 })],
          commands: [mkCmd(cmdLine, { stepIdx: 20, output: validLine })],
        }),
        cmdLine,
      ).toEqual({
        status: 'done',
        severity: 'error',
        stepIdx: 20,
        detail: 'src/a.ts: 0 из 4, ✔ по verify_task (шаг 20)',
      });
    }
  });

  it('7.3. Путь в другом регистре, с \\, ./, абсолютный внутри корня и ANSI-цвета в строке', () => {
    const acceptedOutputs: readonly { label: string; output: string }[] = [
      {
        label: 'другой регистр',
        output: '✔ Мутации [SRC/Sub/File.TS]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4)',
      },
      {
        label: 'обратные слеши \\',
        output: '✔ Мутации [src\\sub\\File.ts]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4)',
      },
      {
        label: 'префикс ./',
        output: '✔ Мутации [./src/sub/file.ts]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4)',
      },
      {
        label: 'абсолютный путь внутри корня',
        output: '✔ Мутации [F:\\W\\src\\sub\\file.ts]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4)',
      },
      {
        label: 'ANSI-цвет вокруг ✔',
        output:
          '\x1b[32m✔\x1b[0m Мутации [src/sub/file.ts]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4)',
      },
      {
        label: 'ANSI-цвета по всей строке',
        output:
          '\x1b[32m✔ Мутации [src/sub/file.ts]: \x1b[1mMUT-001, MUT-002, MUT-003, MUT-004\x1b[0m (4/4)',
      },
    ];

    for (const tc of acceptedOutputs) {
      expect(
        runCheck('mutations', {
          accesses: [mkAccess('src/sub/file.ts', { stepIdx: 5 })],
          commands: [mkCmd(VERIFY_EV_CMD, { stepIdx: 20, output: tc.output })],
        }),
        tc.label,
      ).toEqual({
        status: 'done',
        severity: 'error',
        stepIdx: 20,
        detail: 'src/sub/file.ts: 0 из 4, ✔ по verify_task (шаг 20)',
      });
    }

    expect(
      runCheck('mutations', {
        accesses: [mkAccess('src/sub/file.ts', { stepIdx: 5 })],
        commands: [
          mkCmd(VERIFY_EV_CMD, {
            stepIdx: 20,
            output:
              '✔ Мутации [f:/Other/src/sub/file.ts]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4)',
          }),
        ],
      }),
      'путь вне корня не засчитывается',
    ).toEqual({
      status: 'missing',
      severity: 'error',
      stepIdx: null,
      detail: 'src/sub/file.ts: 0 из 4',
    });

    expect(
      runCheck('mutations', {
        accesses: [mkAccess('src/sub/file.ts', { stepIdx: 5 })],
        commands: [
          mkCmd(VERIFY_EV_CMD, {
            stepIdx: 20,
            output:
              '\x1b[32m ✔ Мутации [src/sub/file.ts]: MUT-001, MUT-002, MUT-003, MUT-004\x1b[0m',
          }),
        ],
      }),
      'отступ после снятия ANSI не засчитывается',
    ).toEqual({
      status: 'missing',
      severity: 'error',
      stepIdx: null,
      detail: 'src/sub/file.ts: 0 из 4',
    });
  });
});

describe('шаг 9.55: правило B — несколько файлов, severity, шаг done и 4 своих (§5.8)', () => {
  it('8.1. Файл по verify_task + файл с 2 из 4 → missing, warning; + файл с 0 своих → missing, error', () => {
    expect(
      runCheck('mutations', {
        accesses: [
          mkAccess('src/a.ts', { stepIdx: 5, callIdx: 1 }),
          mkAccess('src/b.ts', { stepIdx: 5, callIdx: 2 }),
        ],
        commands: [
          mkMutCmd('src/b.ts', 1, 10),
          mkMutCmd('src/b.ts', 2, 12),
          mkCmd(VERIFY_EV_CMD, {
            stepIdx: 20,
            output: '✔ Мутации [src/a.ts]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4)',
          }),
        ],
      }),
      'a.ts засчитан по verify_task (0 своих), b.ts 2 из 4 → missing, warning, шаг последнего своего',
    ).toEqual({
      status: 'missing',
      severity: 'warning',
      stepIdx: 12,
      detail: 'src/a.ts: 0 из 4, ✔ по verify_task (шаг 20); src/b.ts: 2 из 4',
    });

    expect(
      runCheck('mutations', {
        accesses: [
          mkAccess('src/a.ts', { stepIdx: 5, callIdx: 1 }),
          mkAccess('src/b.ts', { stepIdx: 5, callIdx: 2 }),
        ],
        commands: [
          mkCmd(VERIFY_EV_CMD, {
            stepIdx: 20,
            output: '✔ Мутации [src/a.ts]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4)',
          }),
        ],
      }),
      'a.ts засчитан по verify_task, b.ts 0 своих и не засчитан → missing, error, stepIdx null',
    ).toEqual({
      status: 'missing',
      severity: 'error',
      stepIdx: null,
      detail: 'src/a.ts: 0 из 4, ✔ по verify_task (шаг 20); src/b.ts: 0 из 4',
    });
  });

  it('8.2. Шаг done — наибольший из последнего своего запуска и verify_task (оба порядка); файл с 4 своими — без пометки', () => {
    expect(
      runCheck('mutations', {
        accesses: [
          mkAccess('src/a.ts', { stepIdx: 5, callIdx: 1 }),
          mkAccess('src/b.ts', { stepIdx: 5, callIdx: 2 }),
        ],
        commands: [
          mkMutCmd('src/a.ts', 1, 9),
          mkMutCmd('src/a.ts', 2, 10),
          mkMutCmd('src/a.ts', 3, 11),
          mkMutCmd('src/a.ts', 4, 12),
          mkCmd(VERIFY_EV_CMD, {
            stepIdx: 25,
            output:
              '✔ Мутации [src/a.ts]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4)\n' +
              '✔ Мутации [src/b.ts]: MUT-005, MUT-006, MUT-007, MUT-008 (4/4)',
          }),
        ],
      }),
      'verify_task (25) позже своего запуска (12) → шаг 25; a.ts с 4 своими без пометки',
    ).toEqual({
      status: 'done',
      severity: 'error',
      stepIdx: 25,
      detail: 'src/a.ts: 4 из 4; src/b.ts: 0 из 4, ✔ по verify_task (шаг 25)',
    });

    expect(
      runCheck('mutations', {
        accesses: [
          mkAccess('src/a.ts', { stepIdx: 5, callIdx: 1 }),
          mkAccess('src/b.ts', { stepIdx: 5, callIdx: 2 }),
        ],
        commands: [
          mkCmd(VERIFY_EV_CMD, {
            stepIdx: 20,
            output: '✔ Мутации [src/a.ts]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4)',
          }),
          mkMutCmd('src/b.ts', 5, 25),
          mkMutCmd('src/b.ts', 6, 26),
          mkMutCmd('src/b.ts', 7, 27),
          mkMutCmd('src/b.ts', 8, 30),
        ],
      }),
      'свой запуск (30) позже verify_task (20) → шаг 30',
    ).toEqual({
      status: 'done',
      severity: 'error',
      stepIdx: 30,
      detail: 'src/a.ts: 0 из 4, ✔ по verify_task (шаг 20); src/b.ts: 4 из 4',
    });

    expect(
      runCheck('mutations', {
        accesses: [mkAccess('src/a.ts', { stepIdx: 5 })],
        commands: [
          mkMutCmd('src/a.ts', 1, 9),
          mkMutCmd('src/a.ts', 2, 10),
          mkMutCmd('src/a.ts', 3, 11),
          mkMutCmd('src/a.ts', 4, 12),
          mkCmd(VERIFY_EV_CMD, {
            stepIdx: 25,
            output: '✔ Мутации [src/a.ts]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4)',
          }),
        ],
      }),
      'единственный файл с 4 своими — без пометки и шаг остаётся 12 (не 25)',
    ).toEqual({
      status: 'done',
      severity: 'error',
      stepIdx: 12,
      detail: 'src/a.ts: 4 из 4',
    });
  });

  it('8.3. Выжившие мутации и Mutation-Exempt сохраняются вместе с зачётом по verify_task', () => {
    const rules = requireFixtureRules();
    expect(
      runCheck('mutations', {
        accesses: [
          mkAccess('src/a.ts', { stepIdx: 5, callIdx: 1 }),
          mkAccess('src/exempt.ts', { stepIdx: 5, callIdx: 2 }),
        ],
        commands: [
          mkMutCmd('src/a.ts', 1, 10, 'SURVIVED'),
          mkCmd(
            'git commit --allow-empty -m "docs: audit" -m "Role: auditor\nMutation-Exempt: src/exempt.ts — без логики"',
            { stepIdx: 15 },
          ),
          mkCmd(VERIFY_EV_CMD, {
            stepIdx: 20,
            output: '✔ Мутации [src/a.ts]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4)',
          }),
        ],
        processRules: rules,
      }),
    ).toEqual({
      status: 'done',
      severity: 'error',
      stepIdx: 20,
      detail: 'src/a.ts: 1 из 4, ✔ по verify_task (шаг 20), выжило 1; Mutation-Exempt: src/exempt.ts',
    });
  });
});

describe('шаг 9.55: документация VERIFIER_GUIDE.md (§5.9)', () => {
  it('9.1. docs/VERIFIER_GUIDE.md содержит обе вставки п.3 дословно в строке «- Процесс:»', () => {
    const insert1 =
      '- Процесс: сверка хешей (каждый 64-значный хеш из задания должен встретиться в выводе команды до первой записи в проект; ' +
      'хеш, в строке задания с которым назван файл, записанный агентом в этой сессии, — хеш результата или заготовки: ' +
      'его сверка засчитывается в любом месте сессии, в пояснении «не выполнено» такие хеши идут отдельной частью ' +
      '«Нет сверки хеша файла, записанного в сессии: …», в пояснении «выполнено» — «из них у файлов, записанных в сессии: N»), ' +
      'гейты (typecheck,';

    const insert2 =
      'а `INVALID` и ошибки не сдвигают следующие запуски; ' +
      'файл, у которого своих запусков меньше 4, засчитывается по выводу последнего запуска `verify_task`: ' +
      'строка `✔ Мутации [<файл>]: MUT-…`, в которой до первой `(` не меньше 4 разных номеров `MUT-N`, ' +
      'если этот запуск позже последней записи файла, — в пояснении у файла `✔ по verify_task (шаг N)`)';

    const lines = VERIFIER_GUIDE.replace(/\r\n/g, '\n').split('\n');
    const processLine = lines.find((line) => line.startsWith('- Процесс:'));

    expect(processLine).toBeDefined();
    expect(processLine!.startsWith(insert1)).toBe(true);
    expect(processLine!).toContain(insert2);
  });
});
