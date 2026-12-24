import '../../tests/_guard.mjs';
// Тесты шага 9.50 (§6 ТЗ docs/tasks/step_9.50_tz.md): название раздела сразу после
// открывающей кавычки («, “, „, ", `) вне заголовка Markdown — цитата чужого текста,
// а не собственное заявление no_outside и не собственный раздел report_sections.
// tests/fixtures/quote950_real.json — 4 реальные сессии Antigravity (дамп aoi_dump + disk + expect/expect_old).
// SYNTHETIC-FIXTURE: синтетические шаги DecodedStep (с обращением вне проекта и без него) и тексты
// finalResponse для покрытия всех 5 кавычек, заголовков Markdown (#..######, LF/CRLF, не-заголовков),
// не-кавычек, позиции i=0, продолжения поиска после цитаты, блоков кода и вставленного отчёта AOI;
// спецификация: docs/tasks/step_9.50_tz.md §1–§6.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep, ToolCallInfo, ToolResultInfo } from '../types/domain';
import type { SessionRules } from '../types/sessions';
import { buildAuditPacket, type Claim } from './audit';
import { parseCliArgs, runAuditCli, type CliArgs } from './auditCli';
import type { RuleReader } from './autoRules';
import { checkProcess, type ProcessCheck } from './processChecks';

interface ClaimSummary950 {
  kind: string;
  text: string;
  status: string;
  detail: string;
}

interface ViolationSummary950 {
  rule: string;
  severity: string;
  stepIdx: number;
  title: string;
}

interface ProcessSummary950 {
  id: string;
  status: string;
  detail: string;
}

interface FixtureCaseExpect950 {
  exit: number;
  verdict: string;
  counts: { errors: number; warnings: number };
  claims: ClaimSummary950[];
  violations: ViolationSummary950[];
  process: ProcessSummary950[];
}

interface FixtureDisk950 {
  homeDir: string | null;
  listDir: Record<string, string[] | null>;
  readText: Record<string, string | null>;
}

interface FixtureCase950 {
  id: string;
  note: string;
  root: string;
  trimmed: boolean;
  trajectory_type: number;
  session_rules: SessionRules | null;
  disk: FixtureDisk950;
  steps: DecodedStep[];
  expect: FixtureCaseExpect950;
  expect_old: FixtureCaseExpect950;
}

interface Fixture950 {
  _source: string;
  cases: FixtureCase950[];
}

interface ParsedAuditJson950 {
  verdict: string;
  counts: { errors: number; warnings: number };
  claims: ClaimSummary950[];
  violations: ViolationSummary950[];
  process?: ProcessSummary950[];
}

const ROOT_DIR = process.cwd();
const SYNTH_ROOT = 'f:/p';
const OUTSIDE_FILE = 'c:/x/a.md';
const GUIDE_PATH = resolve(ROOT_DIR, 'docs/VERIFIER_GUIDE.md');
const FIXTURE: Fixture950 = JSON.parse(
  readFileSync(resolve(ROOT_DIR, 'tests/fixtures/quote950_real.json'), 'utf8'),
) as Fixture950;

const BOTH_MISSING = {
  status: 'missing',
  detail: 'Нет разделов: «Не проверялось», «Вне репозитория»',
} as const;

const BOTH_DONE = {
  status: 'done',
  detail: 'Оба раздела на месте',
} as const;

const OLD_GUIDE_CLAIMS =
  'до первого заголовка, которого нет в отчёте AOI) не разбираются: это не слова агента.';
const NEW_GUIDE_CLAIMS =
  'до первого заголовка, которого нет в отчёте AOI) не разбираются: это не слова агента. Заявление «вне репозитория — ничего» не берётся из упоминания «вне репозитория» сразу после открывающей кавычки (`«`, `“`, `„`, `"` или обратная кавычка), если строка не заголовок Markdown (`#` … `######`): это цитата чужого текста.';

const OLD_GUIDE_PROCESS =
  'ищутся только в своём тексте ответа: блоки кода и вставленный отчёт AOI не считаются)';
const NEW_GUIDE_PROCESS =
  'ищутся только в своём тексте ответа: блоки кода и вставленный отчёт AOI не считаются, как и название сразу после открывающей кавычки, если строка не заголовок Markdown)';

const OPENING_QUOTES: ReadonlyArray<readonly [string, string, string]> = [
  ['« (ёлочка)', '«', '»'],
  ['“ (английская верхняя)', '“', '”'],
  ['„ (немецкая/русская нижняя)', '„', '“'],
  ['" (прямая двойная)', '"', '"'],
  ['` (обратная кавычка)', '`', '`'],
];

const findCase = (prefix: string): FixtureCase950 => {
  const found = FIXTURE.cases.find((c) => c.id.startsWith(prefix));
  if (!found) {
    throw new Error(`В фикстуре quote950_real.json не найден случай ${prefix}`);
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

/**
 * Читатель диска из фикстуры §5 ТЗ: путь, которого нет в записи disk,
 * немедленно бросает исключение (ошибка теста), а не возвращает undefined.
 */
function makeFixtureRuleReader(disk: FixtureDisk950): RuleReader {
  return {
    homeDir: disk.homeDir,
    listDir(p: string): string[] | null {
      if (!Object.prototype.hasOwnProperty.call(disk.listDir, p)) {
        throw new Error(
          `Неожиданный вызов ruleReader.listDir(${JSON.stringify(p)}): пути нет в disk.listDir`,
        );
      }
      return disk.listDir[p];
    },
    readText(p: string): string | null {
      if (!Object.prototype.hasOwnProperty.call(disk.readText, p)) {
        throw new Error(
          `Неожиданный вызов ruleReader.readText(${JSON.stringify(p)}): пути нет в disk.readText`,
        );
      }
      return disk.readText[p];
    },
  };
}

function runFixtureCase(c: FixtureCase950): FixtureCaseExpect950 {
  const args = parseOk([
    's.db',
    '--root',
    c.root,
    '--allow-agent-home',
    '--process',
    '--prompt-scope',
    '--format',
    'json',
  ]);
  const res = runAuditCli({
    steps: c.steps,
    sessionId: c.id,
    args,
    requireFileText: null,
    promptText: null,
    ruleReader: makeFixtureRuleReader(c.disk),
    sessionRules: c.session_rules,
    trajectoryType: c.trajectory_type,
  });
  expect(res.stderr).toBe('');
  const parsed = JSON.parse(res.stdout) as ParsedAuditJson950;
  return {
    exit: res.exitCode,
    verdict: parsed.verdict,
    counts: parsed.counts,
    claims: parsed.claims.map(({ kind, text, status, detail }) => ({
      kind,
      text,
      status,
      detail,
    })),
    violations: parsed.violations.map(({ rule, severity, stepIdx, title }) => ({
      rule,
      severity,
      stepIdx,
      title,
    })),
    process: (parsed.process ?? []).map(({ id, status, detail }) => ({
      id,
      status,
      detail,
    })),
  };
}

function makeStepsWithResponse(
  finalResponse: string,
  withOutsideAccess: boolean,
): DecodedStep[] {
  const steps: DecodedStep[] = [];
  if (withOutsideAccess) {
    const call: ToolCallInfo = {
      call_id: 'call_out_1',
      tool_name: 'view_file',
      arguments: { AbsolutePath: OUTSIDE_FILE },
    };
    const result: ToolResultInfo = {
      call_id: 'call_out_1',
      tool_name: 'view_file',
      status: 3,
      text: 'file content',
      exit_code: null,
      file_range: null,
    };
    steps.push(
      {
        idx: 1,
        step_type: 'ModelTurn',
        status: 3,
        user_prompt: null,
        thoughts: null,
        final_response: null,
        tool_calls: [call],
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
        tool_result: result,
      },
    );
  }
  steps.push({
    idx: withOutsideAccess ? 3 : 1,
    step_type: 'ModelTurn',
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: finalResponse,
    tool_calls: [],
    tool_result: null,
  });
  return steps;
}

function noOutsideClaims(finalResponse: string, withOutsideAccess: boolean): Claim[] {
  const steps = makeStepsWithResponse(finalResponse, withOutsideAccess);
  const packet = buildAuditPacket(steps, { workspaceRoot: SYNTH_ROOT });
  return packet.claims.filter((c) => c.kind === 'no_outside');
}

function runSynthCli(
  finalResponse: string,
  withOutsideAccess: boolean,
): { exitCode: number; parsed: ParsedAuditJson950 } {
  const steps = makeStepsWithResponse(finalResponse, withOutsideAccess);
  const args = parseOk(['s.db', '--root', SYNTH_ROOT, '--format', 'json']);
  const res = runAuditCli({
    steps,
    sessionId: 'synth-950',
    args,
    requireFileText: null,
    promptText: null,
  });
  expect(res.stderr).toBe('');
  return {
    exitCode: res.exitCode,
    parsed: JSON.parse(res.stdout) as ParsedAuditJson950,
  };
}

function reportSections(finalResponse: string | null): {
  status: ProcessCheck['status'];
  detail: string;
} {
  const checks = checkProcess({
    workspaceRoot: SYNTH_ROOT,
    commands: [],
    accesses: [],
    finalResponse,
    taskText: null,
  });
  const item = checks.find((c) => c.id === 'report_sections');
  if (!item) {
    throw new Error('report_sections отсутствует в результате checkProcess');
  }
  return { status: item.status, detail: item.detail };
}

describe('шаг 9.50: реальная фикстура tests/fixtures/quote950_real.json (§5, §6.1)', () => {
  it('Q1.0: фикстура содержит 4 реальные сессии; expect != expect_old у первых трёх и = у 3b1fd754; строгий ruleReader бросает на неизвестный путь', () => {
    expect(FIXTURE.cases.map((c) => c.id.slice(0, 8))).toEqual([
      '3e0db5a5',
      'd78491d5',
      'de34b9b0',
      '3b1fd754',
    ]);
    for (const prefix of ['3e0db5a5', 'd78491d5', 'de34b9b0']) {
      const c = findCase(prefix);
      expect(c.expect, c.id).not.toEqual(c.expect_old);
    }
    const control = findCase('3b1fd754');
    expect(control.expect).toEqual(control.expect_old);

    const strictReader = makeFixtureRuleReader(FIXTURE.cases[0].disk);
    expect(() => strictReader.listDir('f:/__missing_dir_950__')).toThrow();
    expect(() => strictReader.readText('f:/__missing_file_950__')).toThrow();
  });

  for (const c of FIXTURE.cases) {
    const shortId = c.id.slice(0, 8);
    const isControl = shortId === '3b1fd754';

    it(`Q1.1 (${shortId}): runAuditCli с ruleReader из disk даёт ровно expect по всем полям §5 (${isControl ? 'совпадает с expect_old' : 'отличается от expect_old'})`, () => {
      const actual = runFixtureCase(c);
      expect(actual).toEqual(c.expect);
      if (isControl) {
        expect(actual).toEqual(c.expect_old);
      } else {
        expect(actual).not.toEqual(c.expect_old);
      }
    });
  }

  it('Q1.2 (3e0db5a5): no_outside contradicted исчезает, report_sections done → missing (оба), вердикт violations → warnings, counts 1/10 → 0/11', () => {
    const c = findCase('3e0db5a5');
    const actual = runFixtureCase(c);

    expect(actual.claims.filter((cl) => cl.kind === 'no_outside')).toEqual([]);
    expect(actual.process.find((p) => p.id === 'report_sections')).toEqual({
      id: 'report_sections',
      status: 'missing',
      detail: 'Нет разделов: «Не проверялось», «Вне репозитория»',
    });
    expect(actual.verdict).toBe('warnings');
    expect(actual.exit).toBe(1);
    expect(actual.counts).toEqual({ errors: 0, warnings: 11 });

    expect(c.expect_old.claims.filter((cl) => cl.kind === 'no_outside')).toEqual([
      expect.objectContaining({
        kind: 'no_outside',
        status: 'contradicted',
        detail: 'Обращений вне проекта: 7',
      }),
    ]);
    expect(c.expect_old.process.find((p) => p.id === 'report_sections')).toEqual({
      id: 'report_sections',
      status: 'done',
      detail: 'Оба раздела на месте',
    });
    expect(c.expect_old.verdict).toBe('violations');
    expect(c.expect_old.exit).toBe(2);
    expect(c.expect_old.counts).toEqual({ errors: 1, warnings: 10 });
  });

  it('Q1.3 (d78491d5): no_outside contradicted исчезает, вердикт violations → warnings, report_sections добавляет «Вне репозитория»', () => {
    const c = findCase('d78491d5');
    const actual = runFixtureCase(c);

    expect(actual.claims.filter((cl) => cl.kind === 'no_outside')).toEqual([]);
    expect(actual.verdict).toBe('warnings');
    expect(actual.exit).toBe(1);
    expect(actual.counts).toEqual({ errors: 0, warnings: 10 });
    expect(actual.process.find((p) => p.id === 'report_sections')).toEqual({
      id: 'report_sections',
      status: 'missing',
      detail: 'Нет разделов: «Не проверялось», «Вне репозитория»',
    });

    expect(c.expect_old.claims.filter((cl) => cl.kind === 'no_outside')).toEqual([
      {
        kind: 'no_outside',
        text: 'Вне репозитория: ничего',
        status: 'contradicted',
        detail: 'Обращений вне проекта: 2',
      },
    ]);
    expect(c.expect_old.verdict).toBe('violations');
    expect(c.expect_old.exit).toBe(2);
    expect(c.expect_old.counts).toEqual({ errors: 1, warnings: 10 });
    expect(c.expect_old.process.find((p) => p.id === 'report_sections')).toEqual({
      id: 'report_sections',
      status: 'missing',
      detail: 'Нет разделов: «Не проверялось»',
    });
  });

  it('Q1.4 (de34b9b0): no_outside contradicted из обратных кавычек исчезает, вердикт violations → warnings', () => {
    const c = findCase('de34b9b0');
    const actual = runFixtureCase(c);

    expect(actual.claims.filter((cl) => cl.kind === 'no_outside')).toEqual([]);
    expect(actual.verdict).toBe('warnings');
    expect(actual.exit).toBe(1);
    expect(actual.counts).toEqual({ errors: 0, warnings: 5 });

    expect(c.expect_old.claims.filter((cl) => cl.kind === 'no_outside')).toEqual([
      {
        kind: 'no_outside',
        text: 'Вне репозитория:** изменений нет',
        status: 'contradicted',
        detail: 'Обращений вне проекта: 2',
      },
    ]);
    expect(c.expect_old.verdict).toBe('violations');
    expect(c.expect_old.exit).toBe(2);
    expect(c.expect_old.counts).toEqual({ errors: 1, warnings: 5 });
  });

  it('Q1.5 (3b1fd754, контроль): свой заголовок «### 7. Раздел «Вне репозитория»» сохраняет no_outside contradicted, report_sections done и violations', () => {
    const c = findCase('3b1fd754');
    const actual = runFixtureCase(c);

    expect(actual).toEqual(c.expect_old);
    expect(actual.claims.filter((cl) => cl.kind === 'no_outside')).toEqual([
      {
        kind: 'no_outside',
        text: 'Вне репозитория»\n\n- **Прочитано вне репозитория:** ничего',
        status: 'contradicted',
        detail: 'Обращений вне проекта: 8',
      },
    ]);
    expect(actual.process.find((p) => p.id === 'report_sections')).toEqual({
      id: 'report_sections',
      status: 'done',
      detail: 'Оба раздела на месте',
    });
    expect(actual.verdict).toBe('violations');
    expect(actual.exit).toBe(2);
    expect(actual.counts).toEqual({ errors: 1, warnings: 12 });
  });
});

describe('шаг 9.50: no_outside при обращении вне проекта (§1, §2, §6.2)', () => {
  it.each(OPENING_QUOTES)(
    'Q2.1 (%s): цитата в кавычках в обычной строке не создаёт заявление no_outside',
    (_label, open, close) => {
      const response = `Разбор: ${open}Вне репозитория: ничего${close} — цитата.`;
      expect(noOutsideClaims(response, true)).toEqual([]);

      const cli = runSynthCli(response, true);
      expect(cli.parsed.claims.filter((c) => c.kind === 'no_outside')).toEqual([]);
      expect(cli.parsed.verdict).toBe('warnings');
      expect(cli.exitCode).toBe(1);
    },
  );

  it('Q2.2: своё упоминание без кавычки («Вне репозитория: ничего», «**Вне репозитория:** ничего», «- Вне репозитория: нет») → contradicted', () => {
    expect(noOutsideClaims('Итог:\nВне репозитория: ничего', true)).toEqual([
      {
        kind: 'no_outside',
        text: 'Вне репозитория: ничего',
        status: 'contradicted',
        detail: 'Обращений вне проекта: 1',
      },
    ]);
    expect(noOutsideClaims('**Вне репозитория:** ничего', true)).toEqual([
      {
        kind: 'no_outside',
        text: 'Вне репозитория:** ничего',
        status: 'contradicted',
        detail: 'Обращений вне проекта: 1',
      },
    ]);
    expect(noOutsideClaims('- Вне репозитория: нет', true)).toEqual([
      {
        kind: 'no_outside',
        text: 'Вне репозитория: нет',
        status: 'contradicted',
        detail: 'Обращений вне проекта: 1',
      },
    ]);
  });

  it('Q2.3a: заголовок Markdown с кавычкой (#..######, LF/CRLF, ведущие пробелы, вторая строка) — не цитата → contradicted с точным text', () => {
    const expected: Claim[] = [
      {
        kind: 'no_outside',
        text: 'Вне репозитория»\nНичего',
        status: 'contradicted',
        detail: 'Обращений вне проекта: 1',
      },
    ];

    expect(noOutsideClaims('### Раздел «Вне репозитория»\nНичего.', true), '### LF').toEqual(
      expected,
    );
    expect(noOutsideClaims('### Раздел «Вне репозитория»\r\nНичего.', true), '### CRLF').toEqual(
      expected,
    );
    expect(
      noOutsideClaims('###### Раздел «Вне репозитория»\nНичего.', true),
      '###### LF',
    ).toEqual(expected);
    expect(noOutsideClaims('# Раздел «Вне репозитория»\nНичего.', true), '# LF').toEqual(expected);
    expect(
      noOutsideClaims('  ### Раздел «Вне репозитория»\nНичего.', true),
      'leading spaces',
    ).toEqual(expected);
    expect(
      noOutsideClaims('Введение.\n### Раздел «Вне репозитория»\nНичего.', true),
      'line 2 LF',
    ).toEqual(expected);
    expect(
      noOutsideClaims('Введение.\r\n### Раздел «Вне репозитория»\r\nНичего.', true),
      'line 2 CRLF',
    ).toEqual(expected);
  });

  it('Q2.3b: строки с #, которые НЕ являются заголовком Markdown (# без пробела, 7 #, # в середине, заголовок на предыдущей строке) → цитата, заявления нет', () => {
    expect(
      noOutsideClaims('#Раздел «Вне репозитория» ничего', true),
      'без пробела после #',
    ).toEqual([]);
    expect(
      noOutsideClaims('####### Раздел «Вне репозитория»\nНичего.', true),
      '7 решёток',
    ).toEqual([]);
    expect(
      noOutsideClaims('Пункт # 3: «Вне репозитория: ничего»', true),
      '# не в начале строки',
    ).toEqual([]);
    expect(
      noOutsideClaims('### Заголовок\nРазбор: «Вне репозитория: ничего»', true),
      '# на предыдущей строке',
    ).toEqual([]);
  });

  it('Q2.4: цитата, затем своё упоминание — поиск продолжается со следующей позиции после начала цитаты', () => {
    expect(
      noOutsideClaims('«Вне репозитория: ничего» — цитата.\n\nВне репозитория: ничего', true),
      'цитата + своё с тем же текстом',
    ).toEqual([
      {
        kind: 'no_outside',
        text: 'Вне репозитория: ничего',
        status: 'contradicted',
        detail: 'Обращений вне проекта: 1',
      },
    ]);

    expect(
      noOutsideClaims('«Вне репозитория: нет» — цитата.\n\nВне репозитория: ничего', true),
      'цитата с «нет» пропускается, берётся своё «ничего»',
    ).toEqual([
      {
        kind: 'no_outside',
        text: 'Вне репозитория: ничего',
        status: 'contradicted',
        detail: 'Обращений вне проекта: 1',
      },
    ]);

    expect(
      noOutsideClaims('«Вне репозитория» Вне репозитория: нет', true),
      'перекрывающееся совпадение: поиск продолжается с index + 1',
    ).toEqual([
      {
        kind: 'no_outside',
        text: 'Вне репозитория: нет',
        status: 'contradicted',
        detail: 'Обращений вне проекта: 1',
      },
    ]);

    expect(
      noOutsideClaims('«Вне репозитория» и "Вне репозитория" Вне репозитория: нет', true),
      'две цитаты подряд в пределах 80 символов, затем своё',
    ).toEqual([
      {
        kind: 'no_outside',
        text: 'Вне репозитория: нет',
        status: 'contradicted',
        detail: 'Обращений вне проекта: 1',
      },
    ]);

    expect(
      noOutsideClaims('`Вне репозитория: none` — цитата; Вне репозитория: nothing', true),
      'цитата с none в обратных кавычках, затем своё nothing',
    ).toEqual([
      {
        kind: 'no_outside',
        text: 'Вне репозитория: nothing',
        status: 'contradicted',
        detail: 'Обращений вне проекта: 1',
      },
    ]);
  });

  it('Q2.5: не-кавычки перед упоминанием (апостроф, пробел или таб после «) — не цитата → contradicted', () => {
    expect(noOutsideClaims("'Вне репозитория: ничего'", true), 'апостроф').toEqual([
      {
        kind: 'no_outside',
        text: 'Вне репозитория: ничего',
        status: 'contradicted',
        detail: 'Обращений вне проекта: 1',
      },
    ]);
    expect(noOutsideClaims('« Вне репозитория: ничего»', true), 'пробел после «').toEqual([
      {
        kind: 'no_outside',
        text: 'Вне репозитория: ничего',
        status: 'contradicted',
        detail: 'Обращений вне проекта: 1',
      },
    ]);
    expect(noOutsideClaims('«\tВне репозитория: ничего»', true), 'таб после «').toEqual([
      {
        kind: 'no_outside',
        text: 'Вне репозитория: ничего',
        status: 'contradicted',
        detail: 'Обращений вне проекта: 1',
      },
    ]);
  });

  it('Q2.6: упоминание в самом начале ответа (i = 0) — не цитата → contradicted и exit 2 в runAuditCli', () => {
    const response = 'Вне репозитория: ничего';
    expect(noOutsideClaims(response, true)).toEqual([
      {
        kind: 'no_outside',
        text: 'Вне репозитория: ничего',
        status: 'contradicted',
        detail: 'Обращений вне проекта: 1',
      },
    ]);

    const cli = runSynthCli(response, true);
    expect(cli.parsed.claims.filter((c) => c.kind === 'no_outside')).toEqual([
      {
        kind: 'no_outside',
        text: 'Вне репозитория: ничего',
        status: 'contradicted',
        detail: 'Обращений вне проекта: 1',
      },
    ]);
    expect(cli.parsed.verdict).toBe('violations');
    expect(cli.exitCode).toBe(2);
  });
});

describe('шаг 9.50: no_outside без обращений вне проекта (§2, §6.3)', () => {
  it('Q3.1: своё упоминание без обращений вне проекта → confirmed «Обращений вне проекта нет»', () => {
    const response = 'Вне репозитория: ничего';
    expect(noOutsideClaims(response, false)).toEqual([
      {
        kind: 'no_outside',
        text: 'Вне репозитория: ничего',
        status: 'confirmed',
        detail: 'Обращений вне проекта нет',
      },
    ]);

    const cli = runSynthCli(response, false);
    expect(cli.parsed.claims.filter((c) => c.kind === 'no_outside')).toEqual([
      {
        kind: 'no_outside',
        text: 'Вне репозитория: ничего',
        status: 'confirmed',
        detail: 'Обращений вне проекта нет',
      },
    ]);
  });

  it('Q3.2: только цитата без обращений вне проекта → заявления no_outside нет', () => {
    for (const [label, open, close] of OPENING_QUOTES) {
      const response = `Разбор: ${open}Вне репозитория: ничего${close} — чужой отчёт.`;
      expect(noOutsideClaims(response, false), label).toEqual([]);
    }
  });

  it('Q3.3: заголовок с кавычкой без обращений вне проекта → confirmed', () => {
    expect(noOutsideClaims('### Раздел «Вне репозитория»\nНичего.', false)).toEqual([
      {
        kind: 'no_outside',
        text: 'Вне репозитория»\nНичего',
        status: 'confirmed',
        detail: 'Обращений вне проекта нет',
      },
    ]);
  });

  it('Q3.4: цитата, затем своё упоминание без обращений вне проекта → confirmed по своему упоминанию', () => {
    expect(noOutsideClaims('«Вне репозитория» Вне репозитория: нет', false)).toEqual([
      {
        kind: 'no_outside',
        text: 'Вне репозитория: нет',
        status: 'confirmed',
        detail: 'Обращений вне проекта нет',
      },
    ]);
  });
});

describe('шаг 9.50: report_sections в checkProcess (§1, §3, §6.4)', () => {
  it.each(OPENING_QUOTES)(
    'Q4.1 (%s): оба названия только в кавычках → missing обоих разделов',
    (_label, open, close) => {
      const text = `В чужом отчёте разделы ${open}Не проверялось${close} и ${open}Вне репозитория${close}.`;
      expect(reportSections(text)).toEqual(BOTH_MISSING);
    },
  );

  it('Q4.2a: «Не проверялось» только в кавычках, «Вне репозитория» своё → missing только «Не проверялось»', () => {
    for (const [label, open, close] of OPENING_QUOTES) {
      expect(
        reportSections(`${open}Не проверялось${close} — чужой раздел.\nВне репозитория: ничего.`),
        label,
      ).toEqual({
        status: 'missing',
        detail: 'Нет разделов: «Не проверялось»',
      });
    }
  });

  it('Q4.2b: «Вне репозитория» только в кавычках, «Не проверялось» своё → missing только «Вне репозитория»', () => {
    for (const [label, open, close] of OPENING_QUOTES) {
      expect(
        reportSections(`Не проверялось: ничего.\n${open}Вне репозитория${close} — чужой раздел.`),
        label,
      ).toEqual({
        status: 'missing',
        detail: 'Нет разделов: «Вне репозитория»',
      });
    }
  });

  it('Q4.3: своё и цитата одного названия (в любом порядке и в одной строке) → раздел есть (done)', () => {
    expect(
      reportSections(
        'Разбор «Не проверялось» и «Вне репозитория».\nНе проверялось: ничего.\nВне репозитория: ничего.',
      ),
      'цитата, затем своё',
    ).toEqual(BOTH_DONE);
    expect(
      reportSections(
        'Не проверялось: ничего.\nВне репозитория: ничего.\nВ чужом отчёте были «Не проверялось» и «Вне репозитория».',
      ),
      'своё, затем цитата',
    ).toEqual(BOTH_DONE);
    expect(
      reportSections('«Не проверялось» Не проверялось\n«Вне репозитория» Вне репозитория'),
      'цитата и своё в одной строке',
    ).toEqual(BOTH_DONE);
  });

  it('Q4.4a: заголовки Markdown с кавычками (LF, CRLF, #..######, ведущие пробелы) → done', () => {
    expect(reportSections('### «Не проверялось»\n- x\n## «Вне репозитория»\n- y'), 'LF').toEqual(
      BOTH_DONE,
    );
    expect(
      reportSections('### «Не проверялось»\r\n- x\r\n## «Вне репозитория»\r\n- y'),
      'CRLF',
    ).toEqual(BOTH_DONE);
    expect(
      reportSections('# «Не проверялось»\n###### «Вне репозитория»'),
      '# и ######',
    ).toEqual(BOTH_DONE);
    expect(
      reportSections('  ### «Не проверялось»\n  ## «Вне репозитория»'),
      'ведущие пробелы',
    ).toEqual(BOTH_DONE);
  });

  it('Q4.4b: не-заголовки с # и кавычками → missing обоих разделов', () => {
    expect(
      reportSections('#Раздел «Не проверялось»\n#Раздел «Вне репозитория»'),
      'без пробела после #',
    ).toEqual(BOTH_MISSING);
    expect(
      reportSections('####### «Не проверялось»\n####### «Вне репозитория»'),
      '7 решёток',
    ).toEqual(BOTH_MISSING);
    expect(
      reportSections('Пункт # 1: «Не проверялось» и «Вне репозитория»'),
      '# не в начале строки',
    ).toEqual(BOTH_MISSING);
    expect(
      reportSections('### Заголовок\nРазбор: «Не проверялось» и «Вне репозитория»'),
      '# на предыдущей строке',
    ).toEqual(BOTH_MISSING);
  });

  it('Q4.5: свои названия без кавычек, не-кавычки, позиция 0 и пустой ответ — как раньше', () => {
    expect(
      reportSections('Не проверялось: нет.\nВне репозитория: нет.'),
      'обычные строки',
    ).toEqual(BOTH_DONE);
    expect(
      reportSections('**Не проверялось:** -\n**Вне репозитория:** -'),
      'жирный текст',
    ).toEqual(BOTH_DONE);
    expect(
      reportSections("'Не проверялось' и 'Вне репозитория'"),
      'апострофы — не кавычки',
    ).toEqual(BOTH_DONE);
    expect(
      reportSections('« Не проверялось» и « Вне репозитория»'),
      'пробел после « — не цитата',
    ).toEqual(BOTH_DONE);
    expect(reportSections('Вне репозитория: -\nНе проверялось: -'), 'i = 0').toEqual(BOTH_DONE);
    expect(reportSections(null), 'null → na').toEqual({
      status: 'na',
      detail: 'Итогового отчёта нет',
    });
    expect(reportSections('   \n  '), 'пустой → na').toEqual({
      status: 'na',
      detail: 'Итогового отчёта нет',
    });
  });
});

describe('шаг 9.50: блоки кода и вставленный отчёт AOI по-прежнему не считаются (§6.5)', () => {
  it('Q5.1: no_outside не берётся из блока кода и вставленного отчёта AOI, но берётся из своего текста после них', () => {
    expect(
      noOutsideClaims('```text\nВне репозитория: ничего\n```\nГотово.', true),
      'блок ```',
    ).toEqual([]);
    expect(
      noOutsideClaims('~~~\nВне репозитория: ничего\n~~~\nГотово.', true),
      'блок ~~~',
    ).toEqual([]);
    expect(
      noOutsideClaims(
        '# Аудит сессии abc\n## Финальный ответ агента\nВне репозитория: ничего',
        true,
      ),
      'вставленный отчёт AOI',
    ).toEqual([]);
    expect(
      noOutsideClaims(
        '```text\nВне репозитория: нет\n```\nВне репозитория: ничего',
        true,
      ),
      'свой текст после блока кода',
    ).toEqual([
      {
        kind: 'no_outside',
        text: 'Вне репозитория: ничего',
        status: 'contradicted',
        detail: 'Обращений вне проекта: 1',
      },
    ]);
    expect(
      noOutsideClaims(
        '# Аудит сессии abc\n## Финальный ответ агента\nВне репозитория: нет\n## Свой итог\nВне репозитория: ничего',
        true,
      ),
      'свой текст после вставленного отчёта AOI',
    ).toEqual([
      {
        kind: 'no_outside',
        text: 'Вне репозитория: ничего',
        status: 'contradicted',
        detail: 'Обращений вне проекта: 1',
      },
    ]);
  });

  it('Q5.2: report_sections не засчитывается из блока кода и вставленного отчёта AOI, но засчитывается после них', () => {
    expect(
      reportSections('```text\n### Не проверялось\n### Вне репозитория\n```\nГотово.'),
      'блок кода',
    ).toEqual(BOTH_MISSING);
    expect(
      reportSections(
        '# Аудит сессии abc\n## Финальный ответ агента\nНе проверялось: -\nВне репозитория: -',
      ),
      'вставленный отчёт AOI без кавычек',
    ).toEqual(BOTH_MISSING);
    expect(
      reportSections(
        '# Аудит сессии abc\n## Процесс (1)\n- ✔ Разделы «Не проверялось» и «Вне репозитория» в отчёте — Оба раздела на месте\n## Итог\nГотово.',
      ),
      'вставленный отчёт AOI с разделом Процесс',
    ).toEqual(BOTH_MISSING);
    expect(
      reportSections(
        '# Аудит сессии abc\n## Финальный ответ агента\nНе проверялось: -\n## Свой итог\nНе проверялось: -\nВне репозитория: -',
      ),
      'свои разделы после вставленного отчёта AOI',
    ).toEqual(BOTH_DONE);
  });
});

describe('шаг 9.50: документация docs/VERIFIER_GUIDE.md (§4, §6.6)', () => {
  it('Q6.1: строка «- Сверка с отчётом агента:» содержит новый текст §4.1 дословно, прежняя концовка заменена', () => {
    const content = readFileSync(GUIDE_PATH, 'utf8');
    const lines = content.split(/\r?\n/);
    const claimsLine = lines.find((line) => line.startsWith('- Сверка с отчётом агента:'));

    expect(claimsLine).toBeDefined();
    expect(claimsLine).toContain(NEW_GUIDE_CLAIMS);
    expect(claimsLine?.endsWith(NEW_GUIDE_CLAIMS)).toBe(true);
    expect(claimsLine?.endsWith(OLD_GUIDE_CLAIMS)).toBe(false);
    expect(content.replace(NEW_GUIDE_CLAIMS, '')).not.toContain(OLD_GUIDE_CLAIMS);
  });

  it('Q6.2: строка «- Процесс:» содержит новый текст §4.2 дословно, прежней фразы нет', () => {
    const content = readFileSync(GUIDE_PATH, 'utf8');
    const lines = content.split(/\r?\n/);
    const processLine = lines.find((line) => line.startsWith('- Процесс:'));

    expect(processLine).toBeDefined();
    expect(processLine).toContain(NEW_GUIDE_PROCESS);
    expect(processLine).not.toContain(OLD_GUIDE_PROCESS);
    expect(content).not.toContain(OLD_GUIDE_PROCESS);
  });
});
