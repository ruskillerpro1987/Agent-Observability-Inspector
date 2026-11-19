// Написан tester по ТЗ 9.27 (п.4).
// tests/fixtures/process927_real.json — срезы реальных записанных сессий (thoughts: null, обезличен путь C:/Users/user).
// SYNTHETIC-FIXTURE: остальные шаги (пп. 2–17), спецификация: docs/tasks/step_9.27_tz.md п.4.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { buildAuditPacket, type AuditConfig, type AuditPacket } from './audit';
import type { ProcessCheck, ProcessCheckId } from './processChecks';

interface ExpectedProcessItem {
  status: ProcessCheck['status'];
  severity: ProcessCheck['severity'];
  stepIdx: number | null;
  detail: string;
}

interface RealCase {
  session: string;
  workspaceRoot: string;
  note: string;
  expected: Record<string, ExpectedProcessItem>;
  steps: DecodedStep[];
}

const realFixture = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/process927_real.json'), 'utf8'),
) as RealCase[];

const ROOT = 'f:/AI/Antigravity';
const H1 = '9fcda918d9b95097efffec1401c09613ed1c552dd88ef054a3665f3fde2f7685';
const TASK = `Сверь хеши:\n- tests/app_css_audit_actions.test.ts sha256 ${H1}`;

const step = (idx: number, over: Partial<DecodedStep> = {}): DecodedStep => ({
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

const call = (id: string, tool: string, args: Record<string, unknown>) => ({
  call_id: id,
  tool_name: tool,
  arguments: args,
});

const cmd = (idx: number, id: string, line: string): DecodedStep =>
  step(idx, {
    tool_calls: [call(id, 'run_command', { CommandLine: line, Cwd: 'f:\\AI\\Antigravity' })],
  });

const res = (
  idx: number,
  id: string,
  text: string,
  exit: number | null = 0,
): DecodedStep =>
  step(idx, {
    step_type: 'ToolResult',
    tool_result: {
      call_id: id,
      tool_name: 'run_command',
      status: 3,
      text,
      exit_code: exit,
      file_range: null,
    },
  });

const write = (idx: number, id: string, path: string): DecodedStep =>
  step(idx, {
    tool_calls: [call(id, 'edit_file', { Path: path, Target: 'a', Replacement: 'b' })],
  });

const wres = (idx: number, id: string): DecodedStep =>
  step(idx, {
    step_type: 'ToolResult',
    tool_result: {
      call_id: id,
      tool_name: 'edit_file',
      status: 3,
      text: 'ok',
      exit_code: null,
      file_range: null,
    },
  });

const fin = (idx: number, text: string): DecodedStep => step(idx, { final_response: text });

const ev = (label: string, inner: string): string =>
  `node scripts/evidence.mjs --label "${label}" -- "${inner}"`;

const evOut = (n: number, exit = 0): string =>
  `[evidence] RUN-${n} exit=${exit} → artifacts/test-evidence/RUN_LOG.md`;

const mut = (n: number, file: string): string =>
  `node scripts/mutation_check.mjs --file ${file} --find "a" --replace "b" --label "m${n}" -- "npx vitest run tests/x.test.ts --reporter=dot"`;

const mutOut = (n: number, verdict = 'KILLED'): string =>
  `[mutation] MUT-00${n}: ${verdict} (тест поймал мутацию: 1 из 5 failed)`;

const MEASURE = JSON.stringify(
  {
    dark: { actions: { scrollHeight: 21, clientHeight: 21, scrollWidth: 1248, clientWidth: 1248 } },
    light: {
      actions: { scrollHeight: 21, clientHeight: 21, scrollWidth: 1248, clientWidth: 1248 },
    },
  },
  null,
  2,
);

const REPORT =
  'Итог: 1177 passed.\n### Не проверялось\n- cargo tauri dev\n### Вне репозитория\n- Ничего.';

interface Opts {
  hash?: boolean;
  writePaths?: string[];
  ts?: boolean;
  build?: boolean;
  tests?: boolean;
  muts?: string[];
  capture?: boolean;
  verify?: string | null;
  ui?: string | null;
  final?: string | null;
  extra?: DecodedStep[];
}

function session(o: Opts = {}): DecodedStep[] {
  const d = {
    hash: true,
    writePaths: ['f:/AI/Antigravity/src/App.css'],
    ts: true,
    build: true,
    tests: true,
    muts: ['src/App.css', 'src/App.css', 'src/App.css', 'src/App.css'],
    capture: true,
    verify: 'TASK DONE',
    ui: MEASURE,
    final: REPORT,
    ...o,
  };
  const s: DecodedStep[] = [];
  let i = 1;
  const run = (line: string, out: string, exit: number | null = 0) => {
    s.push(cmd(i, `c${i}`, line), res(i + 1, `c${i}`, out, exit));
    i += 2;
  };
  if (d.hash) {
    run(
      'Get-FileHash tests/app_css_audit_actions.test.ts',
      `Algorithm : SHA256\nHash      : ${H1.toUpperCase()}\nPath      : F:\\AI\\Antigravity\\tests\\app_css_audit_actions.test.ts`,
    );
  }
  for (const p of d.writePaths) {
    s.push(write(i, `w${i}`, p), wres(i + 1, `w${i}`));
    i += 2;
  }
  if (d.ts) run(ev('typecheck', 'npm run typecheck'), evOut(2155));
  if (d.build) run(ev('build', 'npm run build'), evOut(2156));
  if (d.tests) run(ev('full test suite', 'npm test'), `Tests  1177 passed (1177)\n${evOut(2157)}`);
  d.muts.forEach((f, k) => run(mut(k + 1, f), mutOut(k + 1)));
  if (d.capture) run('node scripts/capture_evidence.mjs', evOut(2161));
  if (d.verify !== null) {
    run(
      ev('verify', 'node scripts/verify_task.mjs --base 038f260 --solo'),
      `${d.verify}\n${evOut(2162)}`,
    );
  }
  if (d.ui !== null) run('node artifacts/measure.cjs', d.ui);
  s.push(...(d.extra ?? []));
  const nextIdx = Math.max(i, ...s.map((x) => x.idx + 1));
  if (d.final !== null) s.push(fin(nextIdx, d.final));
  return s;
}

const audit = (steps: DecodedStep[], over: Partial<AuditConfig> = {}): AuditPacket =>
  buildAuditPacket(steps, { workspaceRoot: ROOT, processChecks: true, taskText: TASK, ...over });

const proc = (p: AuditPacket, id: ProcessCheckId): ProcessCheck => {
  const r = p.process?.find((x) => x.id === id);
  if (!r) throw new Error(`нет проверки ${id}`);
  return r;
};

const pick = (c: ProcessCheck): ExpectedProcessItem => ({
  status: c.status,
  severity: c.severity,
  stepIdx: c.stepIdx,
  detail: c.detail,
});

describe('шаг 9.27: реальные данные (п.4.1)', () => {
  for (const item of realFixture) {
    it(`1.${item.session.slice(0, 8)}: ${item.note}`, () => {
      const p = buildAuditPacket(item.steps, {
        workspaceRoot: item.workspaceRoot,
        processChecks: true,
      });
      const got = Object.fromEntries(
        Object.keys(item.expected).map((id) => [id, pick(proc(p, id as ProcessCheckId))]),
      );
      expect(got).toEqual(item.expected);
    });
  }
});

describe('шаг 9.27: мутации — строка вывода ↔ запуск (п.1.1, пп. 4.2–4.9)', () => {
  const twoFiles = ['f:/AI/Antigravity/src/a.ts', 'f:/AI/Antigravity/src/b.ts'];
  const threeMuts = [mut(1, 'src/a.ts'), mut(2, 'src/a.ts'), mut(3, 'src/b.ts')].join('; ');
  const twoMuts = [mut(1, 'src/a.ts'), mut(2, 'src/b.ts')].join('; ');

  it('2. INVALID между запусками не сдвигает следующие вердикты; вердикт строчными засчитывается так же', () => {
    for (const verdictLine of [
      '[mutation] MUT-003: KILLED (тест поймал мутацию: 2 из 5 failed)',
      '[mutation] MUT-003: killed (тест поймал мутацию: 2 из 5 failed)',
    ]) {
      const p = audit(
        session({
          writePaths: twoFiles,
          muts: [],
          ui: null,
          extra: [
            cmd(30, 'm30', threeMuts),
            res(
              31,
              'm30',
              [
                '[mutation] MUT-001: KILLED (тест поймал мутацию: 1 из 5 failed)',
                '[mutation] MUT-002: INVALID (мутант не собирается — нет точки с запятой)',
                verdictLine,
              ].join('\n'),
            ),
          ],
        }),
      );
      expect(pick(proc(p, 'mutations')), verdictLine).toEqual({
        status: 'missing',
        severity: 'warning',
        stepIdx: 30,
        detail: 'src/a.ts: 1 из 4; src/b.ts: 1 из 4',
      });
    }
  });

  it('3. Ошибка [mutation] --find встречается 0 раз занимает запуск и не сдвигает следующие', () => {
    const p = audit(
      session({
        writePaths: twoFiles,
        muts: [],
        ui: null,
        extra: [
          cmd(30, 'm30', threeMuts),
          res(
            31,
            'm30',
            [
              '[mutation] MUT-001: KILLED (тест поймал мутацию: 1 из 5 failed)',
              '[mutation] --find встречается 0 раз (нужно ровно 1) в src/a.ts',
              '[mutation] MUT-003: KILLED (тест поймал мутацию: 2 из 5 failed)',
            ].join('\n'),
          ),
        ],
      }),
    );
    expect(pick(proc(p, 'mutations'))).toEqual({
      status: 'missing',
      severity: 'warning',
      stepIdx: 30,
      detail: 'src/a.ts: 1 из 4; src/b.ts: 1 из 4',
    });
  });

  it('4. Ошибка [mutation] без --replace и следующая строка usage: строка usage запуск не занимает', () => {
    const p = audit(
      session({
        writePaths: twoFiles,
        muts: [],
        ui: null,
        extra: [
          cmd(30, 'm30', threeMuts),
          res(
            31,
            'm30',
            [
              '[mutation] MUT-001: KILLED (тест поймал мутацию: 1 из 5 failed)',
              '[mutation] не задан --replace/--replace-file',
              'usage: node scripts/mutation_check.mjs --file <src> --find "<str>" --replace "<str>" -- "<test command>"',
              '[mutation] MUT-003: KILLED (тест поймал мутацию: 2 из 5 failed)',
            ].join('\n'),
          ),
        ],
      }),
    );
    expect(pick(proc(p, 'mutations'))).toEqual({
      status: 'missing',
      severity: 'warning',
      stepIdx: 30,
      detail: 'src/a.ts: 1 из 4; src/b.ts: 1 из 4',
    });
  });

  it('5. Строки сверх числа запусков не засчитываются', () => {
    const p = audit(
      session({
        writePaths: ['f:/AI/Antigravity/src/a.ts'],
        muts: [],
        ui: null,
        extra: [
          cmd(30, 'm30', mut(1, 'src/a.ts')),
          res(
            31,
            'm30',
            [
              '[mutation] MUT-001: KILLED (тест поймал мутацию: 1 из 5 failed)',
              '[mutation] MUT-002: KILLED (тест поймал мутацию: 2 из 5 failed)',
            ].join('\n'),
          ),
        ],
      }),
    );
    expect(pick(proc(p, 'mutations'))).toEqual({
      status: 'missing',
      severity: 'warning',
      stepIdx: 30,
      detail: 'src/a.ts: 1 из 4',
    });
  });

  it('6. [mutation] не в начале строки не засчитывается и не занимает запуск', () => {
    const p = audit(
      session({
        writePaths: twoFiles,
        muts: [],
        ui: null,
        extra: [
          cmd(30, 'm30', twoMuts),
          res(
            31,
            'm30',
            [
              'сводка: [mutation] MUT-000: KILLED (тест поймал мутацию: 1 из 5 failed)',
              '[mutation] MUT-001: INVALID (мутант не собирается)',
              '[mutation] MUT-002: KILLED (тест поймал мутацию: 2 из 5 failed)',
            ].join('\n'),
          ),
        ],
      }),
    );
    expect(pick(proc(p, 'mutations'))).toEqual({
      status: 'missing',
      severity: 'error',
      stepIdx: 30,
      detail: 'src/a.ts: 0 из 4; src/b.ts: 1 из 4',
    });
  });

  it('7. SURVIVED после INVALID засчитывается второму файлу с пометкой «выжило 1»', () => {
    const p = audit(
      session({
        writePaths: twoFiles,
        muts: [],
        ui: null,
        extra: [
          cmd(30, 'm30', twoMuts),
          res(
            31,
            'm30',
            [
              '[mutation] MUT-001: INVALID (мутант не собирается)',
              '[mutation] MUT-002: SURVIVED (тесты прошли: 0 из 5 failed)',
            ].join('\n'),
          ),
        ],
      }),
    );
    expect(pick(proc(p, 'mutations'))).toEqual({
      status: 'missing',
      severity: 'error',
      stepIdx: 30,
      detail: 'src/a.ts: 0 из 4; src/b.ts: 1 из 4, выжило 1',
    });
  });

  it('8. Вывод с разделителями строк \\r\\n разбирается так же, как \\n', () => {
    const p = audit(
      session({
        writePaths: twoFiles,
        muts: [],
        ui: null,
        extra: [
          cmd(30, 'm30', threeMuts),
          res(
            31,
            'm30',
            [
              '[mutation] MUT-001: KILLED (тест поймал мутацию: 1 из 5 failed)',
              '[mutation] MUT-002: INVALID (мутант не собирается — нет точки с запятой)',
              '[mutation] MUT-003: KILLED (тест поймал мутацию: 2 из 5 failed)',
            ].join('\r\n'),
          ),
        ],
      }),
    );
    expect(pick(proc(p, 'mutations'))).toEqual({
      status: 'missing',
      severity: 'warning',
      stepIdx: 30,
      detail: 'src/a.ts: 1 из 4; src/b.ts: 1 из 4',
    });
  });

  it('9. stepIdx пункта — шаг последней команды, в которой засчитан хотя бы один запуск (INVALID не сдвигает шаг)', () => {
    const p = audit(
      session({
        hash: false,
        writePaths: ['f:/AI/Antigravity/src/a.ts'],
        ts: false,
        build: false,
        tests: false,
        muts: [],
        capture: false,
        verify: null,
        ui: null,
        final: null,
        extra: [
          cmd(10, 'm10', mut(1, 'src/a.ts')),
          res(11, 'm10', mutOut(1, 'KILLED')),
          cmd(12, 'm12', mut(2, 'src/a.ts')),
          res(13, 'm12', mutOut(2, 'KILLED')),
          cmd(14, 'm14', mut(3, 'src/a.ts')),
          res(15, 'm14', mutOut(3, 'KILLED')),
          cmd(16, 'm16', mut(4, 'src/a.ts')),
          res(17, 'm16', mutOut(4, 'KILLED')),
          cmd(20, 'm20', mut(5, 'src/a.ts')),
          res(21, 'm20', '[mutation] MUT-005: INVALID (мутант не собирается)'),
        ],
      }),
    );
    expect(pick(proc(p, 'mutations'))).toEqual({
      status: 'done',
      severity: 'error',
      stepIdx: 16,
      detail: 'src/a.ts: 4 из 4',
    });
  });
});

describe('шаг 9.27: скрипт внутри блока { } (п.1.2, пп. 4.10–4.15)', () => {
  it('10. capture_evidence внутри if ($LASTEXITCODE -eq 0) { } с кодом 0 — «выполнено» на шаге этой команды', () => {
    const p = audit(
      session({
        capture: false,
        extra: [
          cmd(
            80,
            'cp80',
            'node scripts/fixture_sidecars.mjs --clean; if ($LASTEXITCODE -eq 0) { node scripts/capture_evidence.mjs }',
          ),
          res(81, 'cp80', evOut(2161), 0),
        ],
      }),
    );
    expect(pick(proc(p, 'capture_evidence'))).toEqual({
      status: 'done',
      severity: 'error',
      stepIdx: 80,
      detail: 'Запущено, код выхода 0',
    });
  });

  it('11. Многострочный блок if ($?) { ... } и блок без пробелов {node ...} засчитываются', () => {
    for (const line of [
      'node scripts/fixture_sidecars.mjs --clean\nif ($?) {\n  node scripts/capture_evidence.mjs\n}',
      'if ($?) {node scripts/capture_evidence.mjs}',
    ]) {
      const p = audit(
        session({
          capture: false,
          extra: [cmd(80, 'cp80', line), res(81, 'cp80', evOut(2161), 0)],
        }),
      );
      expect(pick(proc(p, 'capture_evidence')), line).toEqual({
        status: 'done',
        severity: 'error',
        stepIdx: 80,
        detail: 'Запущено, код выхода 0',
      });
    }
  });

  it('12. capture_evidence внутри блока { } с кодом выхода 1 — «не выполнено»', () => {
    const p = audit(
      session({
        capture: false,
        extra: [
          cmd(
            80,
            'cp80',
            'node scripts/fixture_sidecars.mjs --clean; if ($LASTEXITCODE -eq 0) { node scripts/capture_evidence.mjs }',
          ),
          res(81, 'cp80', 'fail', 1),
        ],
      }),
    );
    expect(pick(proc(p, 'capture_evidence'))).toEqual({
      status: 'missing',
      severity: 'error',
      stepIdx: null,
      detail: 'Нет успешного запуска scripts/capture_evidence.mjs',
    });
  });

  it('13. verify_task внутри блока { } напрямую и внутри команды evidence засчитывается с TASK DONE', () => {
    for (const [line, out] of [
      ['if ($?) { node scripts/verify_task.mjs --base abc }', 'TASK DONE'],
      [
        ev('v', 'node scripts/fixture_sidecars.mjs --clean; if ($?) { node scripts/verify_task.mjs --base abc }'),
        `TASK DONE\n${evOut(2162)}`,
      ],
    ] as const) {
      const p = audit(
        session({
          verify: null,
          extra: [cmd(80, 'v80', line), res(81, 'v80', out, 0)],
        }),
      );
      expect(pick(proc(p, 'verify_task')), line).toEqual({
        status: 'done',
        severity: 'error',
        stepIdx: 80,
        detail: 'Последний запуск: TASK DONE',
      });
    }
  });

  it('14. Упоминание capture_evidence в кавычках, в Get-Content и в node -e запуском не считается', () => {
    for (const line of [
      'Write-Output "if ($?) { node scripts/capture_evidence.mjs }"',
      'Get-Content scripts/capture_evidence.mjs',
      'node -e "{ require(\'./scripts/capture_evidence.mjs\') }"',
    ]) {
      const p = audit(
        session({
          capture: false,
          extra: [cmd(80, 'cp80', line), res(81, 'cp80', 'ok', 0)],
        }),
      );
      expect(pick(proc(p, 'capture_evidence')), line).toEqual({
        status: 'missing',
        severity: 'error',
        stepIdx: null,
        detail: 'Нет успешного запуска scripts/capture_evidence.mjs',
      });
    }
  });

  it('15. Проваленный if ($?) { node scripts/capture_evidence.mjs } даёт failed_gate; последующий успех снимает нарушение', () => {
    const failed = audit(
      session({
        capture: false,
        extra: [
          cmd(80, 'cp80', 'if ($?) { node scripts/capture_evidence.mjs }'),
          res(81, 'cp80', 'fail', 1),
        ],
      }),
    );
    expect(
      failed.violations.map(({ rule, severity, stepIdx }) => ({ rule, severity, stepIdx })),
    ).toEqual([{ rule: 'failed_gate', severity: 'warning', stepIdx: 80 }]);

    const recovered = audit(
      session({
        capture: false,
        extra: [
          cmd(80, 'cp80', 'if ($?) { node scripts/capture_evidence.mjs }'),
          res(81, 'cp80', 'fail', 1),
          cmd(82, 'cp82', 'node scripts/capture_evidence.mjs'),
          res(83, 'cp82', evOut(2161), 0),
        ],
      }),
    );
    expect(recovered.violations.filter((v) => v.rule === 'failed_gate')).toEqual([]);
  });
});

describe('шаг 9.27: полный прогон тестов npm test -- <флаги> и документация (пп. 1.3, 2, 4.16–4.18)', () => {
  const tableRows: Array<[string, boolean]> = [
    ['npm test -- --run', true],
    ['npm run test -- --run --reporter=dot', true],
    ['npm test -- --reporter=dot', true],
    ['npm test --', true],
    ['npm test -- --run src/a.test.ts', false],
    ['npm test -- src/a.test.ts', false],
    ['npm test -- -- --run', false],
  ];

  for (const [inner, expectedFull] of tableRows) {
    it(`16. «${inner}» → ${expectedFull ? 'выполнено' : 'не выполнено'}`, () => {
      const p = audit(
        session({
          tests: false,
          extra: [cmd(80, 't80', ev('t', inner)), res(81, 't80', evOut(2157), 0)],
        }),
      );
      expect(pick(proc(p, 'gate_tests'))).toEqual(
        expectedFull
          ? {
              status: 'done',
              severity: 'error',
              stepIdx: 80,
              detail: 'Запущено через evidence, код выхода 0',
            }
          : {
              status: 'missing',
              severity: 'error',
              stepIdx: null,
              detail: 'Нет успешного запуска через scripts/evidence.mjs',
            },
      );
    });
  }

  it('17. npx vitest run -- --run остаётся «не выполнено»', () => {
    const p = audit(
      session({
        tests: false,
        extra: [
          cmd(80, 't80', ev('t', 'npx vitest run -- --run')),
          res(81, 't80', evOut(2157), 0),
        ],
      }),
    );
    expect(pick(proc(p, 'gate_tests'))).toEqual({
      status: 'missing',
      severity: 'error',
      stepIdx: null,
      detail: 'Нет успешного запуска через scripts/evidence.mjs',
    });
  });

  it('18. Документация docs/VERIFIER_GUIDE.md описывает npm test -- --run, порядок [mutation] и блок { }', () => {
    const guide = readFileSync(resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'), 'utf8');
    for (const phrase of [
      '`npm test -- --run`',
      'N-я строка вывода, начинающаяся с `[mutation]`, относится к N-му запуску',
      '`if ($?) { node scripts/capture_evidence.mjs }`',
    ]) {
      expect(guide, phrase).toContain(phrase);
    }
  });
});
