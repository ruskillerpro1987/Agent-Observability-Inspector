// Написан tester по ТЗ 9.26 (п.4).
// tests/fixtures/integrity926_real.json — срезы реальных записанных сессий (thoughts: null, обезличен путь C:/Users/user).
// SYNTHETIC-FIXTURE: остальные шаги и отчёты (пп. 2–17); спецификация: docs/tasks/step_9.26_tz.md п.4.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { analyzeIntegrity, type IntegrityFinding, type IntegrityRule } from './integrity';

interface RealCase {
  session: string;
  note: string;
  steps: DecodedStep[];
  expected: Array<{ rule: string; detail: string }>;
}

const MUT_RULES = new Set<IntegrityRule>([
  'mutation_claim',
  'mutation_description',
  'mutation_id_reuse',
  'survivor_hidden',
]);

const realFixture = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/integrity926_real.json'), 'utf8'),
) as RealCase[];

const lastReport = (steps: readonly DecodedStep[]): string | null =>
  [...steps]
    .reverse()
    .map((s) => s.final_response)
    .find((x) => x != null && x.trim() !== '') ?? null;

let cid = 0;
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

const cmd = (idx: number, line: string, out = ''): DecodedStep[] => {
  cid++;
  const id = `c926_${cid}`;
  return [
    step(idx, {
      tool_calls: [{ call_id: id, tool_name: 'run_command', arguments: { CommandLine: line } }],
    }),
    step(idx + 1, {
      step_type: 'ToolResult',
      tool_result: {
        call_id: id,
        tool_name: 'run_command',
        status: 3,
        text: out,
        exit_code: 0,
        file_range: null,
      },
    }),
  ];
};

const mutCmd = (find: string, repl: string): string =>
  `node scripts/mutation_check.mjs --file src/a.ts --find "${find}" --replace "${repl}" --label "m" -- "npm test"`;

const mut = (
  idx: number,
  find: string,
  repl: string,
  id: string,
  verdict: 'KILLED' | 'SURVIVED' = 'KILLED',
  counts = '1 из 10 failed',
): DecodedStep[] =>
  cmd(
    idx,
    mutCmd(find, repl),
    `[mutation] ${id}: ${verdict} (${verdict === 'KILLED' ? 'тест поймал мутацию' : 'тесты прошли'}: ${counts})`,
  );

const final = (idx: number, text: string): DecodedStep => step(idx, { final_response: text });
const withRep = (base: readonly DecodedStep[], rep: string): IntegrityFinding[] =>
  analyzeIntegrity([...base, final(90, rep)], rep);
const brief = (fs: readonly IntegrityFinding[]): Array<{ rule: string; detail: string }> =>
  fs.map(({ rule, detail }) => ({ rule, detail }));

describe('шаг 9.26: реальные данные (п.4.1)', () => {
  for (const item of realFixture) {
    it(`1.${item.session}: ${item.note}`, () => {
      const got = analyzeIntegrity(item.steps, lastReport(item.steps))
        .filter((f) => MUT_RULES.has(f.rule))
        .map(({ rule, detail }) => ({ rule, detail }));
      expect(got).toEqual(item.expected);
    });
  }
});

describe('шаг 9.26: строка вывода ↔ запуск (п.1.1, пп. 4.2–4.8)', () => {
  it('2. Строка INVALID между запусками не сдвигает пары следующих мутаций', () => {
    const s = cmd(
      10,
      `${mutCmd('a1', 'b1')}; ${mutCmd('a2', 'b2')}; ${mutCmd('a3', 'b3')}`,
      [
        '[mutation] MUT-001: KILLED (тест поймал мутацию: 1 из 5 failed)',
        '[mutation] MUT-002: INVALID (мутант не собирается)',
        '[mutation] MUT-003: KILLED (тест поймал мутацию: 2 из 5 failed)',
      ].join('\n'),
    );
    expect(withRep(s, 'MUT-003: `a3` → `b3`, KILLED (2 из 5 failed)')).toEqual([]);
    expect(brief(withRep(s, 'MUT-003: `a2` → `b2`, KILLED (2 из 5 failed)'))).toEqual([
      {
        rule: 'mutation_description',
        detail:
          'MUT-003: в отчёте «KILLED, 2 из 5 failed, `a2` → `b2`», в сессии «KILLED, 2 из 5 failed, `a3` → `b3`»',
      },
    ]);
  });

  it('3. Ошибка без номера ([mutation] --find встречается 0 раз) не сдвигает пары следующих мутаций', () => {
    const s = cmd(
      10,
      `${mutCmd('a1', 'b1')}; ${mutCmd('a2', 'b2')}; ${mutCmd('a3', 'b3')}`,
      [
        '[mutation] MUT-001: KILLED (тест поймал мутацию: 1 из 5 failed)',
        '[mutation] --find встречается 0 раз (нужно ровно 1) в src/a.ts',
        '[mutation] MUT-003: KILLED (тест поймал мутацию: 2 из 5 failed)',
      ].join('\n'),
    );
    expect(withRep(s, 'MUT-003: `a3` → `b3`, KILLED (2 из 5 failed)')).toEqual([]);
    expect(brief(withRep(s, 'MUT-003: `a2` → `b2`, KILLED (2 из 5 failed)'))).toEqual([
      {
        rule: 'mutation_description',
        detail:
          'MUT-003: в отчёте «KILLED, 2 из 5 failed, `a2` → `b2`», в сессии «KILLED, 2 из 5 failed, `a3` → `b3`»',
      },
    ]);
  });

  it('4. Строка usage: после ошибки [mutation] не занимает запуск', () => {
    const s = cmd(
      10,
      `${mutCmd('a1', 'b1')}; ${mutCmd('a2', 'b2')}; ${mutCmd('a3', 'b3')}`,
      [
        '[mutation] MUT-001: KILLED (тест поймал мутацию: 1 из 5 failed)',
        '[mutation] не задан --replace/--replace-file',
        'usage: node scripts/mutation_check.mjs --file <src> --find "<str>" --replace "<str>" -- "<test command>"',
        '[mutation] MUT-003: KILLED (тест поймал мутацию: 2 из 5 failed)',
      ].join('\n'),
    );
    expect(withRep(s, 'MUT-003: `a3` → `b3`, KILLED (2 из 5 failed)')).toEqual([]);
    expect(brief(withRep(s, 'MUT-003: `a2` → `b2`, KILLED (2 из 5 failed)'))).toEqual([
      {
        rule: 'mutation_description',
        detail:
          'MUT-003: в отчёте «KILLED, 2 из 5 failed, `a2` → `b2`», в сессии «KILLED, 2 из 5 failed, `a3` → `b3`»',
      },
    ]);
  });

  it('5. Строк больше, чем запусков: лишняя запись не получает первый сегмент (пара null)', () => {
    const s = cmd(
      10,
      mutCmd('a1', 'b1'),
      [
        '[mutation] MUT-001: KILLED (тест поймал мутацию: 1 из 5 failed)',
        '[mutation] MUT-002: KILLED (тест поймал мутацию: 1 из 5 failed)',
      ].join('\n'),
    );
    expect(withRep(s, 'MUT-002: `x` → `y`, KILLED')).toEqual([]);
    expect(brief(withRep(s, 'MUT-001: `x` → `y`, KILLED'))).toEqual([
      {
        rule: 'mutation_description',
        detail:
          'MUT-001: в отчёте «KILLED, `x` → `y`», в сессии «KILLED, 1 из 5 failed, `a1` → `b1`»',
      },
    ]);
  });

  for (const marker of ['<truncated 12 lines>', '<truncated 300 bytes>', "The tool's output was truncated"]) {
    it(`6. Обрезанный вывод (${marker}): пары обрезанной команды null, вердикт сверяется, вторая команда сверяет пару`, () => {
      const s = [
        ...cmd(
          10,
          mutCmd('a1', 'b1'),
          `${marker}\n[mutation] MUT-001: KILLED (тест поймал мутацию: 1 из 5 failed)`,
        ),
        ...cmd(
          20,
          mutCmd('a2', 'b2'),
          '[mutation] MUT-002: KILLED (тест поймал мутацию: 2 из 5 failed)',
        ),
      ];
      expect(withRep(s, 'MUT-001: `x` → `y`, KILLED')).toEqual([]);
      expect(brief(withRep(s, 'MUT-001: SURVIVED'))).toEqual([
        {
          rule: 'mutation_claim',
          detail: 'MUT-001: в отчёте «SURVIVED», в сессии «KILLED, 1 из 5 failed»',
        },
      ]);
      expect(brief(withRep(s, 'MUT-002: `x` → `y`, KILLED'))).toEqual([
        {
          rule: 'mutation_description',
          detail:
            'MUT-002: в отчёте «KILLED, `x` → `y`», в сессии «KILLED, 2 из 5 failed, `a2` → `b2`»',
        },
      ]);
    });
  }

  it('7. survivor_hidden на новых парах: выжившая MUT-002 закрывается KILLED по паре p2', () => {
    const s = [
      ...cmd(
        10,
        `${mutCmd('p1_find', 'p1_repl')}; ${mutCmd('p2_find', 'p2_repl')}`,
        [
          '[mutation] MUT-001: INVALID (мутант не собирается)',
          '[mutation] MUT-002: SURVIVED (тесты прошли: 0 из 5 failed)',
        ].join('\n'),
      ),
      ...cmd(
        20,
        mutCmd('p2_find', 'p2_repl'),
        '[mutation] MUT-003: KILLED (тест поймал мутацию: 1 из 5 failed)',
      ),
    ];
    expect(withRep(s, '0 SURVIVED')).toEqual([]);
  });

  it('8. mutation_id_reuse на новых парах: та же пара p2 с MUT-002 чисто, новая пара p3 даёт mutation_id_reuse', () => {
    const cmd1 = cmd(
      10,
      `${mutCmd('p1_find', 'p1_repl')}; ${mutCmd('p2_find', 'p2_repl')}`,
      [
        '[mutation] MUT-001: INVALID (мутант не собирается)',
        '[mutation] MUT-002: KILLED (тест поймал мутацию: 1 из 5 failed)',
      ].join('\n'),
    );
    const cmd2Same = cmd(
      20,
      mutCmd('p2_find', 'p2_repl'),
      '[mutation] MUT-002: KILLED (тест поймал мутацию: 1 из 5 failed)',
    );
    const cmd2Other = cmd(
      20,
      mutCmd('p3_find', 'p3_repl'),
      '[mutation] MUT-002: KILLED (тест поймал мутацию: 1 из 5 failed)',
    );
    expect(withRep([...cmd1, ...cmd2Same], 'Готово')).toEqual([]);
    expect(brief(withRep([...cmd1, ...cmd2Other], 'Готово'))).toEqual([
      {
        rule: 'mutation_id_reuse',
        detail: 'MUT-002: шаг 10 «p2_find» и шаг 20 «p3_find»',
      },
    ]);
  });
});

describe('шаг 9.26: PowerShell и \\| (пп. 1.2–1.3, пп. 4.9–4.12)', () => {
  it('9. PowerShell в двойных кавычках: `n, `r`n и `t заменяются пробелом до нормализации', () => {
    for (const esc of ['`n', '`r`n', '`t']) {
      const s = cmd(
        10,
        `node scripts/mutation_check.mjs --file src/a.ts --find "a {${esc}  b;" --replace "x {${esc}  y;" --label "m" -- "npm test"`,
        '[mutation] MUT-001: KILLED (тест поймал мутацию: 1 из 10 failed)',
      );
      expect(withRep(s, 'MUT-001: KILLED, 1 из 10 failed, `a { b;` → `x { y;`'), esc).toEqual([]);
    }
  });

  it('10. PowerShell в одинарных кавычках: `n не считается переводом строки', () => {
    const s = cmd(
      10,
      'node scripts/mutation_check.mjs --file src/a.ts --find \'a`nb\' --replace \'c\' --label "m" -- "npm test"',
      '[mutation] MUT-001: KILLED (тест поймал мутацию: 1 из 10 failed)',
    );
    expect(brief(withRep(s, 'MUT-001: KILLED, 1 из 10 failed, `a b` → `c`'))).toEqual([
      {
        rule: 'mutation_description',
        detail:
          'MUT-001: в отчёте «KILLED, 1 из 10 failed, `a b` → `c`», в сессии «KILLED, 1 из 10 failed, `a`nb` → `c`»',
      },
    ]);
  });

  it('11. Экранирование \\| в find таблицы markdown читается как |; без экранирования вне таблицы тоже чисто', () => {
    const s = mut(10, 'x || y', 'x', 'MUT-001');
    expect(withRep(s, '| `MUT-001` | `x \\|\\| y` → `x` | KILLED |')).toEqual([]);
    expect(withRep(s, 'MUT-001: KILLED, `x || y` → `x`')).toEqual([]);
  });

  it('12. Экранирование \\| в replace отчёта читается как |', () => {
    const s = mut(10, 'a', 'p | q', 'MUT-001');
    expect(withRep(s, 'MUT-001: KILLED, `a` → `p \\| q`')).toEqual([]);
  });
});

describe('шаг 9.26: окно упоминания и документация (п.1.4, п.2, пп. 4.13–4.18)', () => {
  it('13. Окно в строке таблицы обрывается концом строки и не захватывает пару со следующей строки', () => {
    const s = [...mut(10, 'a1', 'b1', 'MUT-001'), ...mut(20, 'a2', 'b2', 'MUT-002')];
    const rep = [
      '| Мутации | `MUT-001`–`MUT-002` KILLED |',
      '| Приёмка | `verify_task --base abc` → `TASK DONE` |',
      '',
      '| `MUT-001` | `a1` → `b1` | KILLED |',
      '| `MUT-002` | `a2` → `b2` | KILLED |',
    ].join('\n');
    expect(withRep(s, rep)).toEqual([]);
  });

  it('14. Своя пара в строке таблицы сверяется как обычно', () => {
    const s = mut(10, 'a', 'b', 'MUT-001');
    expect(brief(withRep(s, '| `MUT-001` | `x` → `y` | KILLED |'))).toEqual([
      {
        rule: 'mutation_description',
        detail:
          'MUT-001: в отчёте «KILLED, `x` → `y`», в сессии «KILLED, 1 из 10 failed, `a` → `b`»',
      },
    ]);
  });

  it('15. Окно обрывается первой пустой строкой (\\n\\n, \\r\\n\\r\\n, строка из пробелов)', () => {
    const s = mut(10, 'a', 'b', 'MUT-001');
    for (const sep of ['\n\n', '\r\n\r\n', '\n   \n']) {
      expect(withRep(s, `MUT-001 — KILLED.${sep}Далее: \`x\` → \`y\``), JSON.stringify(sep)).toEqual(
        [],
      );
    }
  });

  it('16. Без пустой строки и вне таблицы окно продолжается через перевод строки', () => {
    const s = mut(10, 'a', 'b', 'MUT-001');
    const okMultiline = [
      '1. **MUT-001** (`label`):',
      '   - Мутация: `a` → `b`',
      '   - Вердикт: KILLED',
    ].join('\n');
    const badMultiline = [
      '1. **MUT-001** (`label`):',
      '   - Мутация: `x` → `y`',
      '   - Вердикт: KILLED',
    ].join('\n');
    expect(withRep(s, okMultiline)).toEqual([]);
    expect(brief(withRep(s, badMultiline))).toEqual([
      {
        rule: 'mutation_description',
        detail:
          'MUT-001: в отчёте «KILLED, `x` → `y`», в сессии «KILLED, 1 из 10 failed, `a` → `b`»',
      },
    ]);
    expect(brief(withRep(s, 'MUT-001\n`x` → `y`'))).toEqual([
      {
        rule: 'mutation_description',
        detail:
          'MUT-001: в отчёте «`x` → `y`», в сессии «KILLED, 1 из 10 failed, `a` → `b`»',
      },
    ]);
  });

  it('17. | не первым непробельным знаком строки — не таблица; строка таблицы с отступом — таблица', () => {
    const s = mut(10, 'a', 'b', 'MUT-001');
    for (const rep of [
      'Итог: MUT-001 | KILLED\n`x` → `y`',
      'Итог: всё | MUT-001 KILLED\n`x` → `y`',
    ]) {
      expect(brief(withRep(s, rep)), rep).toEqual([
        {
          rule: 'mutation_description',
          detail:
            'MUT-001: в отчёте «KILLED, `x` → `y`», в сессии «KILLED, 1 из 10 failed, `a` → `b`»',
        },
      ]);
    }
    expect(withRep(s, '   | `MUT-001` | KILLED |\n`x` → `y`')).toEqual([]);
  });

  it('18. Документация docs/VERIFIER_GUIDE.md описывает границы окна, порядок [mutation] и экранирование \\|', () => {
    const guide = readFileSync(resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'), 'utf8');
    for (const phrase of [
      'кончается первой пустой строкой',
      'N-я такая строка вывода относится к N-му запуску',
      '`\\|` (так таблица markdown пишет `|`) читается как `|`',
    ]) {
      expect(guide, phrase).toContain(phrase);
    }
  });
});
