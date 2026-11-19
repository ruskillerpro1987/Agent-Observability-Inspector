// Написан tester по ТЗ 9.29 (п.4).
// tests/fixtures/report929_real.json — реальные записанные сессии (обезличен путь C:\Users\user, содержимое записей файлов обрезано, см. п.3 ТЗ).
// SYNTHETIC-FIXTURE: остальные шаги и тексты (пп. 3–17), спецификация: docs/tasks/step_9.29_tz.md п.4.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import {
  AGENT_HOME_READS,
  AGENT_HOME_WRITES,
  buildAuditPacket,
  type AuditPacket,
} from './audit';
import * as claimChecks from './claimChecks';

type StripQuotedTextFn = (raw: string) => string;

const stripQuotedText: StripQuotedTextFn = (raw: string): string => {
  const mod = claimChecks as unknown as { stripQuotedText?: StripQuotedTextFn };
  if (typeof mod.stripQuotedText !== 'function') {
    throw new Error('stripQuotedText missing on claimChecks');
  }
  return mod.stripQuotedText(raw);
};

interface RealResponseCase {
  session: string;
  note: string;
  final_response: string;
  kept: number[];
}

interface ExpectedClaim {
  kind: string;
  text: string;
  status: string;
  detail: string;
}

interface RealSessionCase {
  session: string;
  workspaceRoot: string;
  note: string;
  expected: {
    verdict: AuditPacket['verdict'];
    claims: ExpectedClaim[];
  };
  steps: DecodedStep[];
}

interface RealFixture {
  responses: RealResponseCase[];
  sessions: RealSessionCase[];
}

const realFixture = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/report929_real.json'), 'utf8'),
) as RealFixture;

const ROOT = 'f:/AI/Antigravity';
const DEFAULT_CWD = 'f:\\AI\\Antigravity';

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

const run = (idx: number, line: string, out = 'ok'): DecodedStep[] => [
  step(idx, {
    tool_calls: [
      {
        call_id: `c${idx}`,
        tool_name: 'run_command',
        arguments: { CommandLine: line, Cwd: DEFAULT_CWD },
      },
    ],
  }),
  step(idx + 1, {
    step_type: 'ToolResult',
    tool_result: {
      call_id: `c${idx}`,
      tool_name: 'run_command',
      status: 3,
      text: out,
      exit_code: 0,
      file_range: null,
    },
  }),
];

const fin = (text: string): DecodedStep => step(20, { final_response: text });

const auditHome = (steps: DecodedStep[]): AuditPacket =>
  buildAuditPacket(steps, {
    workspaceRoot: ROOT,
    allowedOutsideReads: [...AGENT_HOME_READS],
    allowedOutsideWrites: [...AGENT_HOME_WRITES],
  });

const claimRows = (p: AuditPacket, kind: string) =>
  p.claims
    .filter((c) => c.kind === kind)
    .map(({ text, status, detail }) => ({ text, status, detail }));

describe('шаг 9.29: реальные данные (п.4.1–4.2)', () => {
  for (const item of realFixture.responses) {
    it(`1.${item.session.slice(0, 8)}: ${item.note}`, () => {
      const srcLines = item.final_response.split(/\r?\n/);
      const keptSet = new Set(item.kept);
      const expected = srcLines.map((line, idx) => (keptSet.has(idx) ? line : '')).join('\n');
      const actual = stripQuotedText(item.final_response);
      expect(actual.split('\n').length).toBe(srcLines.length);
      expect(actual).toBe(expected);
    });
  }

  for (const item of realFixture.sessions) {
    it(`2.${item.session.slice(0, 8)}: ${item.note}`, () => {
      const p = buildAuditPacket(item.steps, {
        workspaceRoot: item.workspaceRoot,
        allowedOutsideReads: [...AGENT_HOME_READS],
        allowedOutsideWrites: [...AGENT_HOME_WRITES],
      });
      const claims = p.claims.map(({ kind, text, status, detail }) => ({
        kind,
        text,
        status,
        detail,
      }));
      expect(claims).toEqual(item.expected.claims);
      expect(p.verdict).toBe(item.expected.verdict);
    });
  }
});

describe('шаг 9.29: stripQuotedText (п.1.1, пп. 4.3–4.11)', () => {
  it('3. Без блоков и отчёта текст не меняется; две обратные кавычки — не блок', () => {
    expect(stripQuotedText('a\nb')).toBe('a\nb');
    expect(stripQuotedText('a\r\nb')).toBe('a\nb');
    expect(stripQuotedText('')).toBe('');
    expect(stripQuotedText('``\nx\n``\nz')).toBe('``\nx\n``\nz');
  });

  it('4. Простые блоки из ``` и ~~~ убираются построчно', () => {
    expect(stripQuotedText('a\n```\nx\n```\nb')).toBe('a\n\n\n\nb');
    expect(stripQuotedText('~~~\nx\n~~~\nb')).toBe('\n\n\nb');
  });

  it('5. Вложенный блок ```text внутри ````md не сбивает границы внешнего блока', () => {
    expect(stripQuotedText('````md\n```text\nx\n```\ny\n````\nz')).toBe('\n\n\n\n\n\nz');
  });

  it('6. Закрытие блока: хвост после серии, длина серии, тип знака, пробелы и тильды с кавычками', () => {
    const cases: ReadonlyArray<readonly [string, string]> = [
      ['```\nx\n```text\ny\n```\nz', '\n\n\n\n\nz'],
      ['```\nx\n`````\nz', '\n\n\nz'],
      ['~~~\n```\nx\n~~~\nz', '\n\n\n\nz'],
      ['```\nx\n  ```  \nz', '\n\n\nz'],
      ['~~~ `x`\ny\n~~~\nz', '\n\n\nz'],
    ];
    for (const [input, expected] of cases) {
      expect(stripQuotedText(input), input).toBe(expected);
    }
  });

  it('7. Отступ перед блоком в списке убирается, элементы списка остаются', () => {
    expect(stripQuotedText('- a\n   ```bash\n   x\n   ```\n- b')).toBe('- a\n\n\n\n- b');
  });

  it('8. Незакрытый блок тянется до конца текста', () => {
    expect(stripQuotedText('a\n```\nx\ny')).toBe('a\n\n\n');
  });

  it('9. Код внутри строки — не блок, текст не меняется', () => {
    const cases = [
      'Блок ```` ```aoi-report ```` в конце.\nx',
      '```` ```aoi-report ```` — блок.\nx',
      '```js const a = `x` ```\ny',
    ];
    for (const input of cases) {
      expect(stripQuotedText(input), input).toBe(input);
    }
  });

  it('10. Цитата: блок внутри цитаты кончается вместе с цитатой; открытый снаружи не кончается', () => {
    const cases: ReadonlyArray<readonly [string, string]> = [
      ['> ```diff\n> x\n\nСвой текст', '\n\n\nСвой текст'],
      ['> ```diff\n> x\nСвой текст', '\n\nСвой текст'],
      ['> ```\n> x\n> ```\n> y', '\n\n\n> y'],
      ['> > ```\n> > x\n> > ```\nz', '\n\n\nz'],
      ['```\n> x\nz\n```\nw', '\n\n\n\nw'],
    ];
    for (const [input, expected] of cases) {
      expect(stripQuotedText(input), input).toBe(expected);
    }
  });

  it('11. Отчёт AOI: вырезается от заголовка до чужого заголовка; 18 разделов и регистр', () => {
    expect(
      stripQuotedText(
        'Итог.\n# Аудит сессии abc\n\nВердикт: x\n## Нарушения (0)\n— нет —\n## Сверка с отчётом агента (1)\n- ✔ «5 passed» — x\n### 3. Своё\nСвой текст',
      ),
    ).toBe('Итог.\n\n\n\n\n\n\n\n### 3. Своё\nСвой текст');

    expect(stripQuotedText('# Аудит сессии —\nx\n## Итог\ny')).toBe('\n\n## Итог\ny');

    expect(
      stripQuotedText('# Аудит сессии abc\nx\n## Маскировка секретов\nСкрыто фрагментов: 0'),
    ).toBe('\n\n\n');

    const aoiSections = [
      'Задание',
      'Нарушения',
      'Сверка с отчётом агента',
      'Обязательные действия',
      'Процесс',
      'Код:',
      'Поведение:',
      'Целостность свидетельств',
      'Сверка с репозиторием',
      'Коммиты',
      'Файлы верификатора',
      'Проблемы выполнения',
      'Вне проекта',
      'Файлы:',
      'Команды',
      'Прогоны тестов',
      'Финальный ответ агента',
      'Маскировка секретов',
    ];
    expect(aoiSections).toHaveLength(18);
    for (const section of aoiSections) {
      const input = `# Аудит сессии abc\n## ${section} (1)\nx\n## Итог\ny`;
      expect(stripQuotedText(input), section).toBe('\n\n\n## Итог\ny');
    }
    for (const subSection of ['Коммиты', 'Файлы верификатора']) {
      const input = `# Аудит сессии abc\n### ${subSection}\nx\n## Итог\ny`;
      expect(stripQuotedText(input), `### ${subSection}`).toBe('\n\n\n## Итог\ny');
    }

    expect(stripQuotedText('# Аудит сессии abc\n## нарушения\nx')).toBe('\n## нарушения\nx');

    expect(stripQuotedText('# Аудит сессии abc\n```\n## Итог\n```\nx\n## Своё\ny')).toBe(
      '\n\n\n\n\n## Своё\ny',
    );

    for (const notReport of [
      '## Аудит сессии abc\nx',
      '> # Аудит сессии abc\nx',
      '# Аудит сессий abc\nx',
      '# Аудит сессии\nx',
    ]) {
      expect(stripQuotedText(notReport), notReport).toBe(notReport);
    }
  });
});

describe('шаг 9.29: заявления после stripQuotedText (п.1.2, пп. 4.12–4.17)', () => {
  it('12. Вложенный блок git status внутри ````markdown не даёт file_changed', () => {
    const p = auditHome([
      fin('````markdown\n# Аудит сессии abc\n```text\n\tmodified:   docs/a.md\n```\n````\nГотово.'),
    ]);
    expect(claimRows(p, 'file_changed')).toEqual([]);
  });

  it('13. Вставленный без блока отчёт AOI не даёт test_count 1279 passed; свой 12 passed — confirmed', () => {
    const p = auditHome([
      ...run(1, 'npm test', 'Tests  12 passed (12)'),
      fin(
        '# Аудит сессии abc\n## Сверка с отчётом агента (1)\n- ✔ «1279 passed» — Есть прогон\n### Итог\nТесты: 12 passed.',
      ),
    ]);
    expect(claimRows(p, 'test_count')).toEqual([
      {
        text: '12 passed',
        status: 'confirmed',
        detail: 'Есть прогон с 12 пройденными тестами',
      },
    ]);
  });

  it('14. «Вне репозитория» внутри отчёта AOI не проверяется; после отчёта — contradicted', () => {
    const report =
      '# Аудит сессии abc\n## Вне проекта (0)\n— нет —\n## Финальный ответ агента\n> Вне репозитория: ничего\n## Маскировка секретов\nСкрыто фрагментов: 0';
    const outsideCmd = run(1, 'Get-Content C:\\Windows\\win.ini');

    const pInside = auditHome([...outsideCmd, fin(report)]);
    expect(claimRows(pInside, 'no_outside')).toEqual([]);

    const pAfter = auditHome([...outsideCmd, fin(`${report}\n### Итог\nВне репозитория: ничего`)]);
    expect(claimRows(pAfter, 'no_outside')).toEqual([
      {
        text: 'Вне репозитория: ничего',
        status: 'contradicted',
        detail: 'Обращений вне проекта: 1',
      },
    ]);
  });

  it('15. Свои заявления после кода внутри строки ```` ```aoi-report ```` проверяются', () => {
    const p = auditHome([
      ...run(1, 'npm test', 'Tests  12 passed (12)'),
      fin('Блок ```` ```aoi-report ```` готов.\nТесты: 12 passed.\n```text\nx\n```'),
    ]);
    expect(claimRows(p, 'test_count')).toEqual([
      {
        text: '12 passed',
        status: 'confirmed',
        detail: 'Есть прогон с 12 пройденными тестами',
      },
    ]);
  });

  it('16. Свои заявления после цитаты с незакрытым блоком проверяются', () => {
    const p = auditHome([
      ...run(1, 'Get-Content C:\\Windows\\win.ini'),
      fin('> ```diff\n> x\n\nВне репозитория: ничего'),
    ]);
    expect(claimRows(p, 'no_outside')).toEqual([
      {
        text: 'Вне репозитория: ничего',
        status: 'contradicted',
        detail: 'Обращений вне проекта: 1',
      },
    ]);
  });

  it('17. Старое поведение: блок ``` не разбирается, последующие заявления разбираются', () => {
    const p = auditHome([
      ...run(1, 'npm test', 'Tests  12 passed (12)'),
      fin('Сделано.\n```\nTests 99 passed\n```\nТесты: 12 passed.'),
    ]);
    expect(claimRows(p, 'test_count')).toEqual([
      {
        text: '12 passed',
        status: 'confirmed',
        detail: 'Есть прогон с 12 пройденными тестами',
      },
    ]);
  });
});

describe('шаг 9.29: документация (п.2, п.4.18)', () => {
  it('18. docs/VERIFIER_GUIDE.md описывает вырезание блоков кода и вставленного отчёта AOI', () => {
    const guide = readFileSync(resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'), 'utf8');
    expect(guide).toContain('и вставленный отчёт AOI (от заголовка');
    expect(guide).toContain('не разбираются: это не слова агента');
  });
});
