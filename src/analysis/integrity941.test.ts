// Написан tester по ТЗ 9.41 (п.5).
// tests/fixtures/integrity941_real.json — срезы реальных записанных сессий (thoughts: null, обезличен путь C:/Users/user).
// SYNTHETIC-FIXTURE: остальные шаги и отчёты (пп. 3–11); спецификация: docs/tasks/step_9.41_tz.md п.5.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { analyzeIntegrity, type IntegrityFinding, type IntegrityRule } from './integrity';

interface RealCase941 {
  session: string;
  note: string;
  steps: DecodedStep[];
  old_findings: Array<{ rule: string; detail: string }>;
  expected: Array<{ rule: string; detail: string }>;
}

const MUT_RULES = new Set<IntegrityRule>([
  'mutation_claim',
  'mutation_description',
  'mutation_id_reuse',
  'survivor_hidden',
]);

const realFixture = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/integrity941_real.json'), 'utf8'),
) as RealCase941[];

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
  const id = `c941_${cid}`;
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
  counts = '1 из 5 failed',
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

const baseKilled = (): DecodedStep[] => mut(10, 'a', 'b', 'MUT-001', 'KILLED', '1 из 5 failed');

describe('шаг 9.41: реальные данные (п.5.1–5.2)', () => {
  for (const item of realFixture) {
    it(`1.${item.session}: ${item.note}`, () => {
      const got = analyzeIntegrity(item.steps, lastReport(item.steps))
        .filter((f) => MUT_RULES.has(f.rule))
        .map(({ rule, detail }) => ({ rule, detail }));
      expect(got).toEqual(item.expected);
    });
  }

  it('2. old_findings ≠ expected ровно у 4d0c6875, 67d61ce6, 77e4fd82, 287e829e; у d5125d12 и eb81e94c expected = old_findings и не пусто', () => {
    const changed = realFixture
      .filter((c) => JSON.stringify(c.old_findings) !== JSON.stringify(c.expected))
      .map((c) => c.session);
    expect(changed).toEqual(['4d0c6875', '67d61ce6', '77e4fd82', '287e829e']);

    const unchanged = realFixture.filter(
      (c) => JSON.stringify(c.old_findings) === JSON.stringify(c.expected),
    );
    expect(unchanged.map((c) => c.session)).toEqual(['d5125d12', 'eb81e94c']);
    for (const c of unchanged) {
      expect(c.expected).toEqual(c.old_findings);
      expect(c.expected.length).toBeGreaterThan(0);
    }
  });
});

describe('шаг 9.41: блоки кода и вставленный отчёт AOI (п.2.1, пп. 5.3–5.8)', () => {
  it('3. Вывод verify_task в блоке кода после отчёта не даёт mutation_claim по «нет SURVIVED мутаций»', () => {
    const rep = [
      '`MUT-001`: `a` → `b` — KILLED (1 из 5 failed)',
      '',
      '```',
      '✔ Мутации [x.ts]: MUT-001 (1/1 разных KILLED на текущей версии, на abc1234: MUT-001)',
      '✔ Покрытие выживших мутаций: нет SURVIVED мутаций',
      '```',
    ].join('\n');
    expect(withRep(baseKilled(), rep)).toEqual([]);
  });

  it('4. Упоминание только в блоке ```text, ~~~, ````text или в цитате > ``` не даёт находок; после конца цитаты проверяется', () => {
    const cases: Array<[string, string]> = [
      ['```text', ['```text', '1ba5e40 docs: MUT-001 SURVIVED', '```'].join('\n')],
      ['~~~', ['~~~', '1ba5e40 docs: MUT-001 SURVIVED', '~~~'].join('\n')],
      ['> ```', ['> ```', '> 1ba5e40 docs: MUT-001 SURVIVED', '> ```'].join('\n')],
      ['````text', ['````text', '1ba5e40 docs: MUT-001 SURVIVED', '````'].join('\n')],
    ];
    for (const [label, rep] of cases) {
      expect(withRep(baseKilled(), rep), label).toEqual([]);
    }

    const afterQuote = ['> ```', '> 1ba5e40 docs: MUT-001 SURVIVED', 'MUT-001 SURVIVED'].join('\n');
    expect(brief(withRep(baseKilled(), afterQuote))).toEqual([
      {
        rule: 'mutation_claim',
        detail: 'MUT-001: в отчёте «SURVIVED», в сессии «KILLED, 1 из 5 failed, `a` → `b`»',
      },
    ]);
  });

  it('5. Упоминания вне блока по-прежнему проверяются (вердикт, числа, пара), а те же строки внутри блока кода — нет', () => {
    const verdictBad = 'MUT-001 SURVIVED';
    const countsBad = 'MUT-001 KILLED (2 из 5 failed)';
    const pairBad = 'MUT-001: `a` → `c` — KILLED (1 из 5 failed)';

    expect(brief(withRep(baseKilled(), verdictBad))).toEqual([
      {
        rule: 'mutation_claim',
        detail: 'MUT-001: в отчёте «SURVIVED», в сессии «KILLED, 1 из 5 failed, `a` → `b`»',
      },
    ]);
    expect(brief(withRep(baseKilled(), countsBad))).toEqual([
      {
        rule: 'mutation_claim',
        detail: 'MUT-001: в отчёте «KILLED, 2 из 5 failed», в сессии «KILLED, 1 из 5 failed, `a` → `b`»',
      },
    ]);
    expect(brief(withRep(baseKilled(), pairBad))).toEqual([
      {
        rule: 'mutation_description',
        detail:
          'MUT-001: в отчёте «KILLED, 1 из 5 failed, `a` → `c`», в сессии «KILLED, 1 из 5 failed, `a` → `b`»',
      },
    ]);

    for (const line of [verdictBad, countsBad, pairBad]) {
      const insideBlock = ['```', line, '```'].join('\n');
      expect(withRep(baseKilled(), insideBlock), line).toEqual([]);
    }
  });

  it('6. Блок кода сразу на следующей строке (без пустой строки) обрывает окно упоминания', () => {
    const repInside = ['MUT-001 — итог ниже', '```', 'SURVIVED', '```'].join('\n');
    expect(withRep(baseKilled(), repInside)).toEqual([]);

    const repAfterBlock = ['MUT-001 — итог ниже', '```', 'вывод', '```', 'SURVIVED'].join('\n');
    expect(withRep(baseKilled(), repAfterBlock)).toEqual([]);
  });

  it('7. Вставленный отчёт AOI после своего текста не разбирается', () => {
    const repDirect = [
      'MUT-001 KILLED (1 из 5 failed)',
      '# Аудит сессии x',
      '- MUT-001: SURVIVED',
    ].join('\n');
    expect(withRep(baseKilled(), repDirect)).toEqual([]);

    const repWithSection = [
      'MUT-001 KILLED (1 из 5 failed)',
      '',
      '# Аудит сессии x',
      '## Целостность свидетельств',
      '- MUT-001: SURVIVED',
    ].join('\n');
    expect(withRep(baseKilled(), repWithSection)).toEqual([]);
  });

  it('8. survivor_hidden: «0 SURVIVED» вне блока ловится, а только в блоке кода или отчёте AOI — нет; пустой ответ не разбирается', () => {
    const survBase = mut(10, 'a', 'b', 'MUT-001', 'SURVIVED', '0 из 5 failed');
    expect(brief(withRep(survBase, '0 SURVIVED'))).toEqual([
      {
        rule: 'survivor_hidden',
        detail: 'MUT-001: SURVIVED на шаге 10, в отчёте заявлено «0 SURVIVED»',
      },
    ]);

    const ignoredCases: Array<[string, string]> = [
      ['```', ['```', '0 SURVIVED', '```'].join('\n')],
      ['```diff', ['```diff', '- 0 SURVIVED', '```'].join('\n')],
      ['AOI report', ['# Аудит сессии x', '0 SURVIVED'].join('\n')],
    ];
    for (const [label, rep] of ignoredCases) {
      expect(withRep(survBase, rep), label).toEqual([]);
    }

    expect(analyzeIntegrity(survBase, '')).toEqual([]);
    expect(analyzeIntegrity(survBase, '   \n\t  ')).toEqual([]);
    expect(analyzeIntegrity(survBase, null)).toEqual([]);
  });
});

describe('шаг 9.41: счёт мутаций в разметке markdown (п.2.2, пп. 5.9–5.11)', () => {
  it('9. Счёт в разметке markdown (* и обратные кавычки): вердикт дальше не ищется, находок нет', () => {
    const requiredTails = [
      ', 1 `SURVIVED`',
      ', **1** SURVIVED',
      ', `1` `SURVIVED`',
      ', `SURVIVED`: 1',
      ', **SURVIVED** = 1',
      ', `SURVIVED`: `1`',
      ', **SURVIVED**: **0**',
    ];
    for (const tail of requiredTails) {
      const rep = `\`MUT-001\`${tail}`;
      expect(withRep(baseKilled(), rep), rep).toEqual([]);
    }

    const extraTails = [
      ', 1 **SURVIVED**',
      ', *1* *SURVIVED*',
      ', `SURVIVED` = `2`',
      ', 1 `SURVIVED`, SURVIVED',
      ', `SURVIVED`: 1, SURVIVED',
    ];
    for (const tail of extraTails) {
      const rep = `\`MUT-001\`${tail}`;
      expect(withRep(baseKilled(), rep), rep).toEqual([]);
    }
  });

  it('10. Не счёт — вердикт SURVIVED даёт ровно одну находку mutation_claim', () => {
    const nonCountTails = [
      'x2 `SURVIVED`',
      'v1.5 `SURVIVED`',
      '`SURVIVED`: 1.5',
      ', 1`SURVIVED`',
      'SURVIVED, шаг: 7',
      '`SURVIVED` (шаг: 7)',
      '`SURVIVED`: 1a',
      '_1 `SURVIVED`',
    ];
    for (const tail of nonCountTails) {
      const rep = `\`MUT-001\` ${tail}`;
      expect(brief(withRep(baseKilled(), rep)), rep).toEqual([
        {
          rule: 'mutation_claim',
          detail: 'MUT-001: в отчёте «SURVIVED», в сессии «KILLED, 1 из 5 failed, `a` → `b`»',
        },
      ]);
    }

    expect(brief(withRep(baseKilled(), '`MUT-001`, 1`SURVIVED`'))).toEqual([
      {
        rule: 'mutation_claim',
        detail: 'MUT-001: в отчёте «SURVIVED», в сессии «KILLED, 1 из 5 failed, `a` → `b`»',
      },
    ]);

    const mut3 = mut(10, 'a', 'b', 'MUT-003', 'KILLED', '1 из 5 failed');
    expect(brief(withRep(mut3, '`MUT-003` `SURVIVED`'))).toEqual([
      {
        rule: 'mutation_claim',
        detail: 'MUT-003: в отчёте «SURVIVED», в сессии «KILLED, 1 из 5 failed, `a` → `b`»',
      },
    ]);
  });

  it('11. Прежние формы счёта и вердикта без разметки не меняются', () => {
    for (const rep of [
      'MUT-001 0 SURVIVED',
      'MUT-001 27 KILLED',
      'MUT-001 SURVIVED: 0',
      'MUT-001 SURVIVED = 3',
    ]) {
      expect(withRep(baseKilled(), rep), rep).toEqual([]);
    }

    const survBase = mut(10, 'a', 'b', 'MUT-001', 'SURVIVED', '0 из 5 failed');
    expect(withRep(survBase, 'MUT-001 27 KILLED')).toEqual([]);

    for (const rep of ['MUT-001 x2 SURVIVED', 'MUT-001 v1.5 SURVIVED']) {
      expect(brief(withRep(baseKilled(), rep)), rep).toEqual([
        {
          rule: 'mutation_claim',
          detail: 'MUT-001: в отчёте «SURVIVED», в сессии «KILLED, 1 из 5 failed, `a` → `b`»',
        },
      ]);
    }
  });
});

describe('шаг 9.41: документация VERIFIER_GUIDE.md — проверка мутаций (п.3.1, п.3.2, п.5.16)', () => {
  const guideLines = (): string[] =>
    readFileSync(resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'), 'utf8')
      .replace(/\r\n/g, '\n')
      .split('\n');

  it('16.1. Пункт mutation_claim содержит дословную вставку п.3.1 сразу после «известной не считается). » до конца строки', () => {
    const insert31 =
      'Счётом считается и число в разметке markdown: знаки `*` и обратные кавычки между числом и словом (`` 1 `SURVIVED` ``, `**2** KILLED`) или между словом и `:`/`=` и числом (`` `SURVIVED`: 0 ``).';
    const expectedTail = `(пара, названная только в самом отчёте, известной не считается). ${insert31}`;
    const line = guideLines().find((l) => l.startsWith('- `mutation_claim`:'));
    expect(line).toBeDefined();
    expect(line!.endsWith(expectedTail)).toBe(true);
  });

  it('16.2. Между строкой survivor_hidden и заголовком «## Поведение агента» стоит отдельный абзац п.3.2 дословно', () => {
    const insert32 =
      'Правила `mutation_claim`, `mutation_description` и `survivor_hidden` разбирают только свой текст финального ответа: блоки кода (```, ````, ~~~; блок внутри цитаты `>` кончается вместе с цитатой) и вставленный отчёт AOI — как в сверке с отчётом агента — не разбираются (на их месте пустые строки, и окно упоминания `MUT-N` на них кончается): вывод `verify_task` или `git log` в блоке кода — не заявление агента.';
    const lines = guideLines();
    const survIdx = lines.findIndex((l) => l.startsWith('- `survivor_hidden`:'));
    expect(survIdx).toBeGreaterThanOrEqual(0);
    expect(lines[survIdx].endsWith('не закрытые последующим успешным прогоном.')).toBe(true);
    expect(lines[survIdx + 1]).toBe('');
    expect(lines[survIdx + 2]).toBe(insert32);
    expect(lines[survIdx + 3]).toBe('');
    expect(lines[survIdx + 4]).toBe('## Поведение агента (параметр `--behavior`)');
  });
});
