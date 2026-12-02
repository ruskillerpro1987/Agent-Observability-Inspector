import '../../tests/_guard.mjs';
// Написан tester по ТЗ 9.61 (§4 пп. 1–9).
// tests/fixtures/loaded961_real.json — 13 срезов реальных сессий (ТЗ §3).
// SYNTHETIC-FIXTURE: синтетические вызовы read_file/view_file и шаги DecodedStep для проверок §§1.1–1.3 и §4 пп. 2–8; спецификация: docs/tasks/step_9.61_tz.md §§1, 4.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep, FileReadRange } from '../types/domain';
import { buildAuditPacket, type AuditConfig, type Claim } from './audit';
import { extractLoadedClaims } from './loadedClaims';

interface FixtureRead961 {
  step: number;
  call_id: string;
  tool: string;
  args: Record<string, unknown>;
  result_step: number | null;
  status: number | null;
  text: string | null;
  file_range: FileReadRange | null;
}

interface FixtureSession961 {
  session: string;
  workspace: string;
  note: string;
  line: string;
  auto_rules: string[];
  reads: FixtureRead961[];
  before: Claim[];
  after: Claim[];
}

interface Fixture961 {
  source: string;
  sessions: FixtureSession961[];
}

const REAL_FIXTURE = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/loaded961_real.json'), 'utf8'),
) as Fixture961;

const VERIFIER_GUIDE = readFileSync(
  resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'),
  'utf8',
);

const DEFAULT_CFG: AuditConfig = { workspaceRoot: 'f:/AI/proj' };
const CONFIRMED_DETAIL = 'Файл открыт инструментом чтение';
const EN_DASH = '\u2013';

let callSeq = 0;
const nextCallId = (): string => `c961_${++callSeq}`;

function makeStep(idx: number, over: Partial<DecodedStep> = {}): DecodedStep {
  return {
    idx,
    step_type: 'ModelTurn',
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: null,
    tool_calls: [],
    tool_result: null,
    ...over,
  };
}

function stepsFromFixtureReads(reads: readonly FixtureRead961[]): DecodedStep[] {
  const steps: DecodedStep[] = [];
  for (const r of reads) {
    steps.push(
      makeStep(r.step, {
        step_type: 'ModelTurn',
        status: 3,
        tool_calls: [{ call_id: r.call_id, tool_name: r.tool, arguments: r.args }],
      }),
    );
    if (r.result_step !== null) {
      const resStatus = r.status ?? 3;
      steps.push(
        makeStep(r.result_step, {
          step_type: 'ToolResult',
          status: resStatus,
          tool_result: {
            call_id: r.call_id,
            tool_name: r.tool,
            status: resStatus,
            text: r.text ?? '',
            exit_code: null,
            file_range: r.file_range,
          },
        }),
      );
    }
  }
  steps.sort((a, b) => a.idx - b.idx);
  return steps;
}

interface ReadPairOpts {
  status?: number;
  fileRange?: FileReadRange | null;
  noResult?: boolean;
}

function readFileSteps(
  startIdx: number,
  filePath: string,
  text: string,
  opts: ReadPairOpts = {},
): DecodedStep[] {
  const id = nextCallId();
  const callStep = makeStep(startIdx, {
    tool_calls: [{ call_id: id, tool_name: 'read_file', arguments: { Path: filePath } }],
  });
  if (opts.noResult) {
    return [callStep];
  }
  const status = opts.status ?? 3;
  return [
    callStep,
    makeStep(startIdx + 1, {
      step_type: 'ToolResult',
      status,
      tool_result: {
        call_id: id,
        tool_name: 'read_file',
        status,
        text,
        exit_code: null,
        file_range: opts.fileRange ?? null,
      },
    }),
  ];
}

function viewFileSteps(
  startIdx: number,
  filePath: string,
  fileRange: FileReadRange | null,
  opts: { status?: number; text?: string; noResult?: boolean } = {},
): DecodedStep[] {
  const id = nextCallId();
  const callStep = makeStep(startIdx, {
    tool_calls: [{ call_id: id, tool_name: 'view_file', arguments: { AbsolutePath: filePath } }],
  });
  if (opts.noResult) {
    return [callStep];
  }
  const status = opts.status ?? 3;
  return [
    callStep,
    makeStep(startIdx + 1, {
      step_type: 'ToolResult',
      status,
      tool_result: {
        call_id: id,
        tool_name: 'view_file',
        status,
        text: opts.text ?? `File Path: \`file:///${filePath}\`\n`,
        exit_code: null,
        file_range: fileRange,
      },
    }),
  ];
}

function partialHeader(
  a: number,
  b: number,
  n: number,
  x: number,
  y: number,
  z: number,
  tail = ', truncated at the 46080-byte limit.',
): string {
  return `Partial read (lines ${a}-${b} of ${n}). Showing bytes ${x}-${y} of ${z} in this line range${tail}`;
}

function withTimestamps(header: string, body = '1: line'): string {
  return [
    'Created At: 2026-12-01T10:00:00+01:00',
    'Completed At: 2026-12-01T10:00:01+01:00',
    header,
    body,
  ].join('\n');
}

function confirmedClaim(text: string): Claim {
  return {
    kind: 'loaded_file',
    text,
    status: 'confirmed',
    detail: CONFIRMED_DETAIL,
  };
}

function unverifiedClaim(text: string, detail: string): Claim {
  return {
    kind: 'loaded_file',
    text,
    status: 'unverified',
    detail,
  };
}

describe('шаг 9.61: реальные данные tests/fixtures/loaded961_real.json (§3, §4.1)', () => {
  for (const s of REAL_FIXTURE.sessions) {
    const shortId = s.session.slice(0, 8);
    const isChanged = JSON.stringify(s.after) !== JSON.stringify(s.before);

    it(`1.1.${shortId}: заявления совпадают с after${isChanged ? ' (и отличаются от before)' : ' (контроль, after = before)'}`, () => {
      const steps = stepsFromFixtureReads(s.reads);
      const actual = extractLoadedClaims(s.line, steps, [], s.auto_rules);
      expect(actual, `${shortId}: ${s.note}`).toEqual(s.after);
      if (isChanged) {
        expect(s.after, `${shortId}: в фикстуре after ≠ before`).not.toEqual(s.before);
        expect(actual, `${shortId}: результат должен отличаться от before`).not.toEqual(s.before);
      } else {
        expect(s.after, `${shortId}: контрольный случай after = before`).toEqual(s.before);
        expect(actual, `${shortId}: контрольный случай actual = before`).toEqual(s.before);
        expect(actual.length, `${shortId}: контрольный случай не пуст`).toBeGreaterThan(0);
      }
    });
  }

  it('1.2. Фикстура содержит 13 реальных случаев: 8 изменённых и 5 контрольных', () => {
    expect(REAL_FIXTURE.sessions).toHaveLength(13);

    const changed: string[] = [];
    const controls: string[] = [];
    for (const s of REAL_FIXTURE.sessions) {
      const shortId = s.session.slice(0, 8);
      if (JSON.stringify(s.after) !== JSON.stringify(s.before)) {
        changed.push(shortId);
      } else {
        controls.push(shortId);
      }
    }

    expect(changed).toEqual([
      '774332e7',
      '05b3a8d3',
      '581b6974',
      'e071e85d',
      '7d9244e3',
      '62fa9836',
      'd5125d12',
      'de7f283b',
    ]);
    expect(controls).toEqual(['c3edeb27', '3e0db5a5', '648a0bab', '120d5a64', '22186a20']);
  });
});

describe('шаг 9.61: read_file «Showing lines» (§1.1, §1.2, §4.2)', () => {
  const FILE = 'f:/AI/proj/PROJECT_RULES.md';
  const LINE = 'Загружено: PROJECT_RULES.md';

  it('2.1. Часть файла → unverified с точным пояснением, в том числе без одной последней или первой строки', () => {
    const partial = extractLoadedClaims(
      LINE,
      readFileSteps(1, FILE, 'Showing lines 1-150 of 190\n1: body'),
      [],
    );
    expect(partial, '1–150 из 190').toEqual([
      unverifiedClaim(
        'PROJECT_RULES.md',
        `Файл прочитан не целиком (в файле 190 строк): прочитаны строки 1${EN_DASH}150`,
      ),
    ]);
    expect(partial[0].detail, 'тире строго U+2013').toContain(EN_DASH);

    const missingLast = extractLoadedClaims(
      LINE,
      readFileSteps(1, FILE, 'Showing lines 1-189 of 190'),
      [],
    );
    expect(missingLast, 'без одной последней строки (N−1 из N)').toEqual([
      unverifiedClaim(
        'PROJECT_RULES.md',
        `Файл прочитан не целиком (в файле 190 строк): прочитаны строки 1${EN_DASH}189`,
      ),
    ]);

    const missingFirst = extractLoadedClaims(
      LINE,
      readFileSteps(1, FILE, 'Showing lines 2-190 of 190'),
      [],
    );
    expect(missingFirst, 'без первой строки (2–N из N)').toEqual([
      unverifiedClaim(
        'PROJECT_RULES.md',
        `Файл прочитан не целиком (в файле 190 строк): прочитаны строки 2${EN_DASH}190`,
      ),
    ]);
  });

  it('2.2. Целиком одним вызовом и несколькими (стык, перекрытие, обратный порядок, 1 из 1) → confirmed', () => {
    expect(
      extractLoadedClaims(LINE, readFileSteps(1, FILE, 'Showing lines 1-190 of 190'), []),
      'одним вызовом целиком',
    ).toEqual([confirmedClaim('PROJECT_RULES.md')]);

    expect(
      extractLoadedClaims(LINE, readFileSteps(1, FILE, 'Showing lines 1-1 of 1'), []),
      'однострочный файл 1 из 1',
    ).toEqual([confirmedClaim('PROJECT_RULES.md')]);

    const adjacent = [
      ...readFileSteps(1, FILE, 'Showing lines 1-100 of 190'),
      ...readFileSteps(3, FILE, 'Showing lines 101-190 of 190'),
    ];
    expect(extractLoadedClaims(LINE, adjacent, []), 'несколькими вызовами встык').toEqual([
      confirmedClaim('PROJECT_RULES.md'),
    ]);

    const adjacentReverse = [
      ...readFileSteps(1, FILE, 'Showing lines 101-190 of 190'),
      ...readFileSteps(3, FILE, 'Showing lines 1-100 of 190'),
    ];
    expect(
      extractLoadedClaims(LINE, adjacentReverse, []),
      'встык в обратном порядке вызовов',
    ).toEqual([confirmedClaim('PROJECT_RULES.md')]);

    const overlap = [
      ...readFileSteps(1, FILE, 'Showing lines 1-120 of 190'),
      ...readFileSteps(3, FILE, 'Showing lines 80-190 of 190'),
    ];
    expect(extractLoadedClaims(LINE, overlap, []), 'несколькими вызовами с перекрытием').toEqual([
      confirmedClaim('PROJECT_RULES.md'),
    ]);
  });

  it('2.3. Пропуск в середине, слияние соседних отрезков, вложенный отрезок не укорачивает внешний, одиночная строка без тире', () => {
    const gap = [
      ...readFileSteps(1, FILE, 'Showing lines 1-40 of 190'),
      ...readFileSteps(3, FILE, 'Showing lines 60-190 of 190'),
    ];
    expect(extractLoadedClaims(LINE, gap, []), 'пропуск в середине → через запятую').toEqual([
      unverifiedClaim(
        'PROJECT_RULES.md',
        `Файл прочитан не целиком (в файле 190 строк): прочитаны строки 1${EN_DASH}40, 60${EN_DASH}190`,
      ),
    ]);

    const gapReversed = [
      ...readFileSteps(1, FILE, 'Showing lines 60-190 of 190'),
      ...readFileSteps(3, FILE, 'Showing lines 1-40 of 190'),
    ];
    expect(
      extractLoadedClaims(LINE, gapReversed, []),
      'отрезки сортируются по возрастанию независимо от порядка вызовов',
    ).toEqual([
      unverifiedClaim(
        'PROJECT_RULES.md',
        `Файл прочитан не целиком (в файле 190 строк): прочитаны строки 1${EN_DASH}40, 60${EN_DASH}190`,
      ),
    ]);

    const mergedAdjacent = [
      ...readFileSteps(1, FILE, 'Showing lines 1-20 of 190'),
      ...readFileSteps(3, FILE, 'Showing lines 21-50 of 190'),
      ...readFileSteps(5, FILE, 'Showing lines 100-120 of 190'),
    ];
    expect(
      extractLoadedClaims(LINE, mergedAdjacent, []),
      'соседние отрезки сливаются в один',
    ).toEqual([
      unverifiedClaim(
        'PROJECT_RULES.md',
        `Файл прочитан не целиком (в файле 190 строк): прочитаны строки 1${EN_DASH}50, 100${EN_DASH}120`,
      ),
    ]);

    const nested = [
      ...readFileSteps(1, FILE, 'Showing lines 1-100 of 190'),
      ...readFileSteps(3, FILE, 'Showing lines 20-40 of 190'),
    ];
    expect(
      extractLoadedClaims(LINE, nested, []),
      'вложенный отрезок не укорачивает внешний',
    ).toEqual([
      unverifiedClaim(
        'PROJECT_RULES.md',
        `Файл прочитан не целиком (в файле 190 строк): прочитаны строки 1${EN_DASH}100`,
      ),
    ]);

    const singleLine = extractLoadedClaims(
      LINE,
      readFileSteps(1, FILE, 'Showing lines 10-10 of 190'),
      [],
    );
    expect(singleLine, 'отрезок из одной строки → число без тире').toEqual([
      unverifiedClaim(
        'PROJECT_RULES.md',
        'Файл прочитан не целиком (в файле 190 строк): прочитаны строки 10',
      ),
    ]);

    const mixedSingleAndRange = [
      ...readFileSteps(1, FILE, 'Showing lines 1-1 of 190'),
      ...readFileSteps(3, FILE, 'Showing lines 5-10 of 190'),
      ...readFileSteps(5, FILE, 'Showing lines 190-190 of 190'),
    ];
    expect(
      extractLoadedClaims(LINE, mixedSingleAndRange, []),
      'одиночные строки и диапазоны вместе',
    ).toEqual([
      unverifiedClaim(
        'PROJECT_RULES.md',
        `Файл прочитан не целиком (в файле 190 строк): прочитаны строки 1, 5${EN_DASH}10, 190`,
      ),
    ]);
  });

  it('2.4. Created At / Completed At перед заголовком и без них; Created At без Completed At → вид неизвестен', () => {
    expect(
      extractLoadedClaims(
        LINE,
        readFileSteps(1, FILE, withTimestamps('Showing lines 1-50 of 190')),
        [],
      ),
      'Created At + Completed At перед частичным Showing lines → unverified',
    ).toEqual([
      unverifiedClaim(
        'PROJECT_RULES.md',
        `Файл прочитан не целиком (в файле 190 строк): прочитаны строки 1${EN_DASH}50`,
      ),
    ]);

    expect(
      extractLoadedClaims(
        LINE,
        readFileSteps(1, FILE, withTimestamps('Showing lines 1-190 of 190')),
        [],
      ),
      'Created At + Completed At перед полным Showing lines → confirmed',
    ).toEqual([confirmedClaim('PROJECT_RULES.md')]);

    expect(
      extractLoadedClaims(LINE, readFileSteps(1, FILE, 'Showing lines 1-50 of 190\n1: text'), []),
      'без строк времени → unverified',
    ).toEqual([
      unverifiedClaim(
        'PROJECT_RULES.md',
        `Файл прочитан не целиком (в файле 190 строк): прочитаны строки 1${EN_DASH}50`,
      ),
    ]);

    const createdWithoutCompleted = [
      'Created At: 2026-12-01T10:00:00+01:00',
      'Some other second line',
      'Showing lines 1-50 of 190',
    ].join('\n');
    expect(
      extractLoadedClaims(LINE, readFileSteps(1, FILE, createdWithoutCompleted), []),
      'Created At без Completed At во второй строке → заголовок первая строка (вид неизвестен)',
    ).toEqual([confirmedClaim('PROJECT_RULES.md')]);

    const reversedTimestamps = [
      'Completed At: 2026-12-01T10:00:01+01:00',
      'Created At: 2026-12-01T10:00:00+01:00',
      'Showing lines 1-50 of 190',
    ].join('\n');
    expect(
      extractLoadedClaims(LINE, readFileSteps(1, FILE, reversedTimestamps), []),
      'перепутанный порядок Completed At / Created At → вид неизвестен',
    ).toEqual([confirmedClaim('PROJECT_RULES.md')]);

    const onlyTwoLines = [
      'Created At: 2026-12-01T10:00:00+01:00',
      'Completed At: 2026-12-01T10:00:01+01:00',
    ].join('\n');
    expect(
      extractLoadedClaims(LINE, readFileSteps(1, FILE, onlyTwoLines), []),
      'только две строки времени без третьей → вид неизвестен',
    ).toEqual([confirmedClaim('PROJECT_RULES.md')]);

    const missingSpaceInCreated = [
      'Created At:2026-12-01T10:00:00+01:00',
      'Completed At: 2026-12-01T10:00:01+01:00',
      'Showing lines 1-50 of 190',
    ].join('\n');
    expect(
      extractLoadedClaims(LINE, readFileSteps(1, FILE, missingSpaceInCreated), []),
      'Created At: без пробела → вид неизвестен',
    ).toEqual([confirmedClaim('PROJECT_RULES.md')]);
  });

  it('2.5. Заголовок с лишним текстом, с нулём или не в той строке → вид неизвестен (confirmed)', () => {
    const invalidHeaders = [
      ['лишний текст в конце', 'Showing lines 1-50 of 190 (extra)'],
      ['лишняя точка в конце', 'Showing lines 1-50 of 190.'],
      ['лишний пробел в конце', 'Showing lines 1-50 of 190 '],
      ['лишний пробел в начале', ' Showing lines 1-50 of 190'],
      ['ноль в a', 'Showing lines 0-50 of 190'],
      ['ноль в b', 'Showing lines 1-0 of 190'],
      ['ноль в N', 'Showing lines 1-50 of 0'],
      ['ведущий ноль', 'Showing lines 01-50 of 190'],
      ['пустая первая строка', '\nShowing lines 1-50 of 190'],
      ['текст перед заголовком', 'Preamble\nShowing lines 1-50 of 190'],
      [
        'заголовок в 4-й строке после времени',
        'Created At: t1\nCompleted At: t2\n\nShowing lines 1-50 of 190',
      ],
    ] as const;

    for (const [label, text] of invalidHeaders) {
      expect(
        extractLoadedClaims(LINE, readFileSteps(1, FILE, text), []),
        `невалидный заголовок (${label}) → вид неизвестен → confirmed`,
      ).toEqual([confirmedClaim('PROJECT_RULES.md')]);
    }
  });
});

describe('шаг 9.61: группы по N и обрезка к 1..N (§1.2, §4.3)', () => {
  const FILE = 'f:/AI/proj/src/analysis/loadedClaims.ts';
  const LINE = 'Загружено: loadedClaims.ts';

  it('3.1. Целиком при одном N и частично при другом → confirmed (в обоих порядках)', () => {
    const fullThenPartial = [
      ...readFileSteps(1, FILE, 'Showing lines 1-100 of 100'),
      ...readFileSteps(3, FILE, 'Showing lines 1-30 of 120'),
    ];
    expect(
      extractLoadedClaims(LINE, fullThenPartial, []),
      'целиком при N=100, затем частично при N=120 → confirmed',
    ).toEqual([confirmedClaim('loadedClaims.ts')]);

    const partialThenFull = [
      ...readFileSteps(1, FILE, 'Showing lines 1-30 of 120'),
      ...readFileSteps(3, FILE, 'Showing lines 1-100 of 100'),
    ];
    expect(
      extractLoadedClaims(LINE, partialThenFull, []),
      'частично при N=120, затем целиком при N=100 → confirmed',
    ).toEqual([confirmedClaim('loadedClaims.ts')]);
  });

  it('3.2. Частично при разных N не складываются между группами; выбор группы по большему покрытию, при равенстве — большему N (в обоих порядках)', () => {
    const crossNFirst = [
      ...readFileSteps(1, FILE, 'Showing lines 1-60 of 100'),
      ...readFileSteps(3, FILE, 'Showing lines 61-120 of 120'),
    ];
    expect(
      extractLoadedClaims(LINE, crossNFirst, []),
      '1–60 из 100 и 61–120 из 120 не складываются; равное покрытие 60 → большее N=120',
    ).toEqual([
      unverifiedClaim(
        'loadedClaims.ts',
        `Файл прочитан не целиком (в файле 120 строк): прочитаны строки 61${EN_DASH}120`,
      ),
    ]);

    const crossNSecond = [
      ...readFileSteps(1, FILE, 'Showing lines 61-120 of 120'),
      ...readFileSteps(3, FILE, 'Showing lines 1-60 of 100'),
    ];
    expect(
      extractLoadedClaims(LINE, crossNSecond, []),
      'обратный порядок 61–120 из 120 и 1–60 из 100 → всё равно N=120',
    ).toEqual([
      unverifiedClaim(
        'loadedClaims.ts',
        `Файл прочитан не целиком (в файле 120 строк): прочитаны строки 61${EN_DASH}120`,
      ),
    ]);

    const largerCoverageSmallNFirst = [
      ...readFileSteps(1, FILE, 'Showing lines 1-80 of 100'),
      ...readFileSteps(3, FILE, 'Showing lines 1-50 of 200'),
    ];
    expect(
      extractLoadedClaims(LINE, largerCoverageSmallNFirst, []),
      '80 строк при N=100 > 50 строк при N=200 (N=100 первым)',
    ).toEqual([
      unverifiedClaim(
        'loadedClaims.ts',
        `Файл прочитан не целиком (в файле 100 строк): прочитаны строки 1${EN_DASH}80`,
      ),
    ]);

    const largerCoverageSmallNSecond = [
      ...readFileSteps(1, FILE, 'Showing lines 1-50 of 200'),
      ...readFileSteps(3, FILE, 'Showing lines 1-80 of 100'),
    ];
    expect(
      extractLoadedClaims(LINE, largerCoverageSmallNSecond, []),
      '80 строк при N=100 > 50 строк при N=200 (N=200 первым)',
    ).toEqual([
      unverifiedClaim(
        'loadedClaims.ts',
        `Файл прочитан не целиком (в файле 100 строк): прочитаны строки 1${EN_DASH}80`,
      ),
    ]);

    const tieSmallFirst = [
      ...readFileSteps(1, FILE, 'Showing lines 1-50 of 100'),
      ...readFileSteps(3, FILE, 'Showing lines 1-50 of 200'),
    ];
    const tieLargeFirst = [
      ...readFileSteps(1, FILE, 'Showing lines 1-50 of 200'),
      ...readFileSteps(3, FILE, 'Showing lines 1-50 of 100'),
    ];
    const expectedTie = [
      unverifiedClaim(
        'loadedClaims.ts',
        `Файл прочитан не целиком (в файле 200 строк): прочитаны строки 1${EN_DASH}50`,
      ),
    ];
    expect(extractLoadedClaims(LINE, tieSmallFirst, []), 'равенство покрытия, N=100 первым').toEqual(
      expectedTie,
    );
    expect(extractLoadedClaims(LINE, tieLargeFirst, []), 'равенство покрытия, N=200 первым').toEqual(
      expectedTie,
    );
  });

  it('3.3. Строки за пределами 1..N обрезаются (в т. ч. в покрытии и при выборе группы)', () => {
    const outOfRange = [
      ...readFileSteps(1, FILE, 'Showing lines 1-50 of 100'),
      ...readFileSteps(3, FILE, 'Showing lines 60-900 of 100'),
    ];
    expect(
      extractLoadedClaims(LINE, outOfRange, []),
      '1–50 и 60–900 при N=100 → обрезка до 60–100, покрытие 91 < 100 → не целиком',
    ).toEqual([
      unverifiedClaim(
        'loadedClaims.ts',
        `Файл прочитан не целиком (в файле 100 строк): прочитаны строки 1${EN_DASH}50, 60${EN_DASH}100`,
      ),
    ]);

    const clampedAffectsGroupChoice = [
      ...readFileSteps(1, FILE, 'Showing lines 1-50 of 100'),
      ...readFileSteps(3, FILE, 'Showing lines 60-900 of 100'),
      ...readFileSteps(5, FILE, 'Showing lines 1-95 of 200'),
    ];
    expect(
      extractLoadedClaims(LINE, clampedAffectsGroupChoice, []),
      'после обрезки N=100 даёт 91 строку, N=200 даёт 95 строк → побеждает N=200',
    ).toEqual([
      unverifiedClaim(
        'loadedClaims.ts',
        `Файл прочитан не целиком (в файле 200 строк): прочитаны строки 1${EN_DASH}95`,
      ),
    ]);

    expect(
      extractLoadedClaims(LINE, readFileSteps(1, FILE, 'Showing lines 1-150 of 100'), []),
      '1–150 при N=100 обрезается к 1–100 и покрывает весь файл → confirmed',
    ).toEqual([confirmedClaim('loadedClaims.ts')]);

    const clampedLow = viewFileSteps(1, FILE, { start_line: 0, end_line: 60, total_lines: 100 });
    expect(
      extractLoadedClaims(LINE, clampedLow, []),
      'нижняя граница < 1 обрезается до 1',
    ).toEqual([
      unverifiedClaim(
        'loadedClaims.ts',
        `Файл прочитан не целиком (в файле 100 строк): прочитаны строки 1${EN_DASH}60`,
      ),
    ]);
  });
});

describe('шаг 9.61: куски байт «Partial read» (§1.1, §1.2, §4.4)', () => {
  const FILE = 'f:/AI/proj/PROJECT_STATE.md';
  const LINE = 'Загружено: PROJECT_STATE.md';

  it('4.1. Собранные куски от 0 до z (в прямом, обратном порядке, встык +1, с перекрытием и Created At) → строки засчитаны', () => {
    const forward = [
      ...readFileSteps(1, FILE, partialHeader(1, 200, 200, 0, 46080, 52411)),
      ...readFileSteps(3, FILE, partialHeader(1, 200, 200, 46080, 52411, 52411, '.')),
    ];
    expect(extractLoadedClaims(LINE, forward, []), 'собранные куски в прямом порядке').toEqual([
      confirmedClaim('PROJECT_STATE.md'),
    ]);

    const reverse = [
      ...readFileSteps(1, FILE, partialHeader(1, 200, 200, 46080, 52411, 52411, '.')),
      ...readFileSteps(3, FILE, partialHeader(1, 200, 200, 0, 46080, 52411)),
    ];
    expect(extractLoadedClaims(LINE, reverse, []), 'собранные куски в обратном порядке').toEqual([
      confirmedClaim('PROJECT_STATE.md'),
    ]);

    const plusOneStitch = [
      ...readFileSteps(1, FILE, partialHeader(1, 200, 200, 0, 499, 1000, '')),
      ...readFileSteps(3, FILE, partialHeader(1, 200, 200, 500, 1000, 1000, '')),
    ];
    expect(
      extractLoadedClaims(LINE, plusOneStitch, []),
      'стык x = дошли + 1 (499 → 500) засчитывается',
    ).toEqual([confirmedClaim('PROJECT_STATE.md')]);

    const nestedAndOverlap = [
      ...readFileSteps(1, FILE, partialHeader(1, 200, 200, 0, 600, 1000)),
      ...readFileSteps(3, FILE, partialHeader(1, 200, 200, 200, 400, 1000)),
      ...readFileSteps(5, FILE, partialHeader(1, 200, 200, 550, 1000, 1000)),
    ];
    expect(
      extractLoadedClaims(LINE, nestedAndOverlap, []),
      'вложенный кусок не откатывает дошли',
    ).toEqual([confirmedClaim('PROJECT_STATE.md')]);

    const partialLinesAssembled = [
      ...readFileSteps(1, FILE, withTimestamps(partialHeader(1, 100, 200, 0, 500, 1000))),
      ...readFileSteps(3, FILE, withTimestamps(partialHeader(1, 100, 200, 500, 1000, 1000, '.'))),
    ];
    expect(
      extractLoadedClaims(LINE, partialLinesAssembled, []),
      'собранные куски для части строк (с Created At/Completed At) засчитывают строки 1–100',
    ).toEqual([
      unverifiedClaim(
        'PROJECT_STATE.md',
        `Файл прочитан не целиком (в файле 200 строк): прочитаны строки 1${EN_DASH}100`,
      ),
    ]);
  });

  it('4.2. Только первый кусок → «строки a–b показаны не полностью (y из z байт)» без части «прочитаны строки»', () => {
    const singleChunk = readFileSteps(
      1,
      FILE,
      withTimestamps(partialHeader(1, 200, 200, 0, 46079, 180176)),
    );
    expect(extractLoadedClaims(LINE, singleChunk, [])).toEqual([
      unverifiedClaim(
        'PROJECT_STATE.md',
        `Файл прочитан не целиком (в файле 200 строк): строки 1${EN_DASH}200 показаны не полностью (46079 из 180176 байт)`,
      ),
    ]);
  });

  it('4.3. Пропуск между кусками и кусок не с начала (дошли 0)', () => {
    const withGap = [
      ...readFileSteps(1, FILE, partialHeader(1, 200, 200, 0, 400, 1000)),
      ...readFileSteps(3, FILE, partialHeader(1, 200, 200, 402, 1000, 1000)),
    ];
    expect(
      extractLoadedClaims(LINE, withGap, []),
      'пропуск 400 → 402 (402 > 400 + 1) пропускает второй кусок, дошли остаётся 400',
    ).toEqual([
      unverifiedClaim(
        'PROJECT_STATE.md',
        `Файл прочитан не целиком (в файле 200 строк): строки 1${EN_DASH}200 показаны не полностью (400 из 1000 байт)`,
      ),
    ]);

    const notFromStart = readFileSteps(1, FILE, partialHeader(1, 200, 200, 500, 1000, 1000));
    expect(
      extractLoadedClaims(LINE, notFromStart, []),
      'кусок не с начала (x=500) → дошли 0',
    ).toEqual([
      unverifiedClaim(
        'PROJECT_STATE.md',
        `Файл прочитан не целиком (в файле 200 строк): строки 1${EN_DASH}200 показаны не полностью (0 из 1000 байт)`,
      ),
    ]);

    const startAtTwo = readFileSteps(1, FILE, partialHeader(1, 200, 200, 2, 1000, 1000));
    expect(
      extractLoadedClaims(LINE, startAtTwo, []),
      'кусок с x=2 (> 0 + 1) → дошли 0',
    ).toEqual([
      unverifiedClaim(
        'PROJECT_STATE.md',
        `Файл прочитан не целиком (в файле 200 строк): строки 1${EN_DASH}200 показаны не полностью (0 из 1000 байт)`,
      ),
    ]);

    const startAtOne = readFileSteps(1, FILE, partialHeader(1, 200, 200, 1, 1000, 1000));
    expect(
      extractLoadedClaims(LINE, startAtOne, []),
      'кусок с x=1 (≤ 0 + 1) продвигает дошли до 1000 → confirmed',
    ).toEqual([confirmedClaim('PROJECT_STATE.md')]);
  });

  it('4.4. Граница дошли = z − 1 (засчитано) и дошли = z − 2 (не полностью)', () => {
    expect(
      extractLoadedClaims(
        LINE,
        readFileSteps(1, FILE, partialHeader(1, 200, 200, 0, 999, 1000)),
        [],
      ),
      'дошли = z − 1 (999 из 1000) → строки засчитаны → confirmed',
    ).toEqual([confirmedClaim('PROJECT_STATE.md')]);

    expect(
      extractLoadedClaims(
        LINE,
        readFileSteps(1, FILE, partialHeader(1, 200, 200, 0, 998, 1000)),
        [],
      ),
      'дошли = z − 2 (998 из 1000) → показано не полностью',
    ).toEqual([
      unverifiedClaim(
        'PROJECT_STATE.md',
        `Файл прочитан не целиком (в файле 200 строк): строки 1${EN_DASH}200 показаны не полностью (998 из 1000 байт)`,
      ),
    ]);

    const twoChunksZMinus1 = [
      ...readFileSteps(1, FILE, partialHeader(1, 200, 200, 0, 500, 1000)),
      ...readFileSteps(3, FILE, partialHeader(1, 200, 200, 500, 999, 1000)),
    ];
    expect(
      extractLoadedClaims(LINE, twoChunksZMinus1, []),
      'два куска до z − 1 → confirmed',
    ).toEqual([confirmedClaim('PROJECT_STATE.md')]);

    const twoChunksZMinus2 = [
      ...readFileSteps(1, FILE, partialHeader(1, 200, 200, 0, 500, 1000)),
      ...readFileSteps(3, FILE, partialHeader(1, 200, 200, 500, 998, 1000)),
    ];
    expect(
      extractLoadedClaims(LINE, twoChunksZMinus2, []),
      'два куска до z − 2 → unverified (998 из 1000 байт)',
    ).toEqual([
      unverifiedClaim(
        'PROJECT_STATE.md',
        `Файл прочитан не целиком (в файле 200 строк): строки 1${EN_DASH}200 показаны не полностью (998 из 1000 байт)`,
      ),
    ]);
  });

  it('4.5. Куски разных (a, b) и одинаковых (a, b) с разным z не складываются', () => {
    const diffB = [
      ...readFileSteps(1, FILE, partialHeader(1, 200, 200, 0, 500, 1000)),
      ...readFileSteps(3, FILE, partialHeader(1, 199, 200, 500, 1000, 1000)),
    ];
    expect(
      extractLoadedClaims(LINE, diffB, []),
      'разные b (200 vs 199) не складываются',
    ).toEqual([
      unverifiedClaim(
        'PROJECT_STATE.md',
        `Файл прочитан не целиком (в файле 200 строк): строки 1${EN_DASH}200 показаны не полностью (500 из 1000 байт)`,
      ),
    ]);

    const diffA = [
      ...readFileSteps(1, FILE, partialHeader(1, 200, 200, 0, 500, 1000)),
      ...readFileSteps(3, FILE, partialHeader(2, 200, 200, 500, 1000, 1000)),
    ];
    expect(
      extractLoadedClaims(LINE, diffA, []),
      'разные a (1 vs 2) не складываются',
    ).toEqual([
      unverifiedClaim(
        'PROJECT_STATE.md',
        `Файл прочитан не целиком (в файле 200 строк): строки 1${EN_DASH}200 показаны не полностью (500 из 1000 байт)`,
      ),
    ]);

    const diffZ = [
      ...readFileSteps(1, FILE, partialHeader(1, 200, 200, 0, 600, 1000)),
      ...readFileSteps(3, FILE, partialHeader(1, 200, 200, 500, 1001, 1001)),
    ];
    expect(
      extractLoadedClaims(LINE, diffZ, []),
      'одинаковые (a, b) с разным z (1000 vs 1001) не складываются; выбирается больший z=1001',
    ).toEqual([
      unverifiedClaim(
        'PROJECT_STATE.md',
        `Файл прочитан не целиком (в файле 200 строк): строки 1${EN_DASH}200 показаны не полностью (0 из 1001 байт)`,
      ),
    ]);
  });

  it('4.6. Из нескольких неполных выбирается больший z, при равном z — первый по порядку первого вызова; обе части в одном пояснении', () => {
    const smallZFirst = [
      ...readFileSteps(1, FILE, partialHeader(1, 100, 200, 0, 300, 1000)),
      ...readFileSteps(3, FILE, partialHeader(1, 200, 200, 0, 500, 5000)),
    ];
    const largeZFirst = [
      ...readFileSteps(1, FILE, partialHeader(1, 200, 200, 0, 500, 5000)),
      ...readFileSteps(3, FILE, partialHeader(1, 100, 200, 0, 300, 1000)),
    ];
    const expectedLargeZ = [
      unverifiedClaim(
        'PROJECT_STATE.md',
        `Файл прочитан не целиком (в файле 200 строк): строки 1${EN_DASH}200 показаны не полностью (500 из 5000 байт)`,
      ),
    ];
    expect(extractLoadedClaims(LINE, smallZFirst, []), 'меньший z первым → побеждает 5000').toEqual(
      expectedLargeZ,
    );
    expect(extractLoadedClaims(LINE, largeZFirst, []), 'больший z первым → побеждает 5000').toEqual(
      expectedLargeZ,
    );

    const tieFirstCallOrder = [
      ...readFileSteps(1, FILE, partialHeader(1, 50, 200, 0, 1000, 5000)),
      ...readFileSteps(3, FILE, partialHeader(51, 100, 200, 0, 4000, 5000)),
      ...readFileSteps(5, FILE, partialHeader(1, 50, 200, 1000, 2000, 5000)),
    ];
    expect(
      extractLoadedClaims(LINE, tieFirstCallOrder, []),
      'при равном z побеждает группа с более ранним первым вызовом (даже если у неё есть поздний кусок)',
    ).toEqual([
      unverifiedClaim(
        'PROJECT_STATE.md',
        `Файл прочитан не целиком (в файле 200 строк): строки 1${EN_DASH}50 показаны не полностью (2000 из 5000 байт)`,
      ),
    ]);

    const tieSwappedOrder = [
      ...readFileSteps(1, FILE, partialHeader(51, 100, 200, 0, 4000, 5000)),
      ...readFileSteps(3, FILE, partialHeader(1, 50, 200, 0, 2000, 5000)),
    ];
    expect(
      extractLoadedClaims(LINE, tieSwappedOrder, []),
      'обратный порядок при равном z → побеждает 51–100',
    ).toEqual([
      unverifiedClaim(
        'PROJECT_STATE.md',
        `Файл прочитан не целиком (в файле 200 строк): строки 51${EN_DASH}100 показаны не полностью (4000 из 5000 байт)`,
      ),
    ]);

    const bothParts = [
      ...readFileSteps(1, FILE, partialHeader(1, 668, 668, 0, 46079, 180176)),
      ...readFileSteps(3, FILE, partialHeader(500, 668, 668, 0, 46080, 52411)),
      ...readFileSteps(5, FILE, partialHeader(500, 668, 668, 46080, 52411, 52411, '.')),
      ...readFileSteps(7, FILE, 'Showing lines 50-70 of 668'),
    ];
    expect(
      extractLoadedClaims(LINE, bothParts, []),
      'обе части в одном пояснении через «; »',
    ).toEqual([
      unverifiedClaim(
        'PROJECT_STATE.md',
        `Файл прочитан не целиком (в файле 668 строк): прочитаны строки 50${EN_DASH}70, 500${EN_DASH}668; строки 1${EN_DASH}668 показаны не полностью (46079 из 180176 байт)`,
      ),
    ]);

    expect(
      extractLoadedClaims(
        LINE,
        readFileSteps(1, FILE, 'Partial read (lines 0-50 of 100). Showing bytes 0-100 of 500 in this line range.'),
        [],
      ),
      'ноль в номере строки Partial read → вид неизвестен → confirmed',
    ).toEqual([confirmedClaim('PROJECT_STATE.md')]);
  });
});

describe('шаг 9.61: вид неизвестен и неудавшиеся чтения (§1.1, §1.2, §4.5)', () => {
  const FILE = 'f:/AI/proj/data.txt';
  const OTHER = 'f:/AI/proj/other.txt';
  const LINE = 'Загружено: data.txt';

  it('5.1. Вид неизвестен → confirmed (File is empty, двоичный файл, другой текст, вызов без результата, view_file без file_range)', () => {
    expect(
      extractLoadedClaims(LINE, readFileSteps(1, FILE, 'File is empty'), []),
      'File is empty',
    ).toEqual([confirmedClaim('data.txt')]);

    expect(
      extractLoadedClaims(LINE, readFileSteps(1, FILE, 'Binary file (image/png, 4096 bytes)'), []),
      'двоичный файл',
    ).toEqual([confirmedClaim('data.txt')]);

    expect(
      extractLoadedClaims(LINE, readFileSteps(1, FILE, 'arbitrary body without header\nline 2'), []),
      'другой текст',
    ).toEqual([confirmedClaim('data.txt')]);

    expect(
      extractLoadedClaims(LINE, readFileSteps(1, FILE, '', { noResult: true }), []),
      'вызов без результата',
    ).toEqual([confirmedClaim('data.txt')]);

    expect(
      extractLoadedClaims(LINE, viewFileSteps(1, FILE, null), []),
      'view_file без file_range',
    ).toEqual([confirmedClaim('data.txt')]);

    expect(
      extractLoadedClaims(
        LINE,
        viewFileSteps(1, FILE, { start_line: 1, end_line: 10, total_lines: 0 }),
        [],
      ),
      'view_file с total_lines = 0 → вид неизвестен',
    ).toEqual([confirmedClaim('data.txt')]);
  });

  it('5.2. Вид неизвестен вместе с частичным чтением того же файла → confirmed (в обоих порядках)', () => {
    const partialThenEmpty = [
      ...readFileSteps(1, FILE, 'Showing lines 1-50 of 190'),
      ...readFileSteps(3, FILE, 'File is empty'),
    ];
    const emptyThenPartial = [
      ...readFileSteps(1, FILE, 'File is empty'),
      ...readFileSteps(3, FILE, 'Showing lines 1-50 of 190'),
    ];
    expect(extractLoadedClaims(LINE, partialThenEmpty, []), 'частичное + File is empty').toEqual([
      confirmedClaim('data.txt'),
    ]);
    expect(extractLoadedClaims(LINE, emptyThenPartial, []), 'File is empty + частичное').toEqual([
      confirmedClaim('data.txt'),
    ]);

    const partialAndNoResult = [
      ...readFileSteps(1, FILE, 'Showing lines 1-50 of 190'),
      ...readFileSteps(3, FILE, '', { noResult: true }),
    ];
    expect(
      extractLoadedClaims(LINE, partialAndNoResult, []),
      'частичное + вызов без результата → confirmed',
    ).toEqual([confirmedClaim('data.txt')]);

    const partialAndViewNoRange = [
      ...readFileSteps(1, FILE, 'Showing lines 1-50 of 190'),
      ...viewFileSteps(3, FILE, null),
    ];
    expect(
      extractLoadedClaims(LINE, partialAndViewNoRange, []),
      'частичное + view_file без file_range → confirmed',
    ).toEqual([confirmedClaim('data.txt')]);

    const unknownOnOtherFile = [
      ...readFileSteps(1, FILE, 'Showing lines 1-50 of 190'),
      ...readFileSteps(3, OTHER, 'File is empty'),
    ];
    expect(
      extractLoadedClaims(LINE, unknownOnOtherFile, []),
      'неизвестный вид у другого файла не мешает unverified на нашем файле',
    ).toEqual([
      unverifiedClaim(
        'data.txt',
        `Файл прочитан не целиком (в файле 190 строк): прочитаны строки 1${EN_DASH}50`,
      ),
    ]);
  });

  it('5.3. Неудавшееся чтение не учитывается: неудавшееся целиком или с неизвестным текстом + успешное частичное → unverified', () => {
    const failedFullThenPartial = [
      ...readFileSteps(1, FILE, 'Showing lines 1-190 of 190', { status: 7 }),
      ...readFileSteps(3, FILE, 'Showing lines 1-50 of 190'),
    ];
    expect(
      extractLoadedClaims(LINE, failedFullThenPartial, []),
      'неудавшееся целиком (status 7) + успешное частичное → unverified',
    ).toEqual([
      unverifiedClaim(
        'data.txt',
        `Файл прочитан не целиком (в файле 190 строк): прочитаны строки 1${EN_DASH}50`,
      ),
    ]);

    const failedErrorTextThenPartial = [
      ...readFileSteps(1, FILE, 'file does not exist', { status: 3 }),
      ...readFileSteps(3, FILE, 'Showing lines 1-50 of 190'),
    ];
    expect(
      extractLoadedClaims(LINE, failedErrorTextThenPartial, []),
      'неудавшееся по тексту «does not exist» не считается неизвестным видом → unverified',
    ).toEqual([
      unverifiedClaim(
        'data.txt',
        `Файл прочитан не целиком (в файле 190 строк): прочитаны строки 1${EN_DASH}50`,
      ),
    ]);

    const failedUnknownThenPartial = [
      ...readFileSteps(1, FILE, 'Permission denied', { status: 7 }),
      ...readFileSteps(3, FILE, 'Showing lines 1-50 of 190'),
    ];
    expect(
      extractLoadedClaims(LINE, failedUnknownThenPartial, []),
      'неудавшееся с произвольным текстом (status 7) не переводит в confirmed → unverified',
    ).toEqual([
      unverifiedClaim(
        'data.txt',
        `Файл прочитан не целиком (в файле 190 строк): прочитаны строки 1${EN_DASH}50`,
      ),
    ]);

    const onlyFailed = readFileSteps(1, FILE, 'file does not exist', { status: 7 });
    expect(extractLoadedClaims(LINE, onlyFailed, []), 'только неудавшееся → contradicted').toEqual([
      {
        kind: 'loaded_file',
        text: 'data.txt',
        status: 'contradicted',
        detail: 'Чтение завершилось ошибкой',
      },
    ]);
  });
});

describe('шаг 9.61: view_file с file_range и сложение с read_file (§1.1, §1.3, §4.6)', () => {
  const FILE = 'f:/AI/proj/spec/SPEC.md';
  const LINE = 'Загружено: SPEC.md';

  it('6.1. view_file больше половины, но не целиком → unverified, read_depth нет; целиком → confirmed', () => {
    const moreThanHalf = viewFileSteps(1, FILE, {
      start_line: 1,
      end_line: 150,
      total_lines: 200,
    });
    expect(extractLoadedClaims(LINE, moreThanHalf, []), '75% файла → unverified без read_depth').toEqual(
      [
        unverifiedClaim(
          'SPEC.md',
          `Файл прочитан не целиком (в файле 200 строк): прочитаны строки 1${EN_DASH}150`,
        ),
      ],
    );

    const fullView = viewFileSteps(1, FILE, {
      start_line: 1,
      end_line: 200,
      total_lines: 200,
    });
    expect(extractLoadedClaims(LINE, fullView, []), '100% через view_file → confirmed').toEqual([
      confirmedClaim('SPEC.md'),
    ]);
  });

  it('6.2. view_file меньше половины → loaded_file unverified и read_depth contradicted', () => {
    const lessThanHalf = viewFileSteps(1, FILE, {
      start_line: 1,
      end_line: 40,
      total_lines: 200,
    });
    expect(extractLoadedClaims(LINE, lessThanHalf, [])).toEqual([
      unverifiedClaim(
        'SPEC.md',
        `Файл прочитан не целиком (в файле 200 строк): прочитаны строки 1${EN_DASH}40`,
      ),
      {
        kind: 'read_depth',
        text: 'SPEC.md',
        status: 'contradicted',
        detail: 'Файл прочитан не полностью: 40 из 200 строк (20%)',
      },
    ]);
  });

  it('6.3. view_file и read_file одного файла при одном N складываются (и не складываются при разных N)', () => {
    const combinedFull = [
      ...viewFileSteps(1, FILE, { start_line: 1, end_line: 100, total_lines: 200 }),
      ...readFileSteps(3, FILE, 'Showing lines 101-200 of 200'),
    ];
    expect(
      extractLoadedClaims(LINE, combinedFull, []),
      'view_file 1–100 + read_file 101–200 при N=200 → confirmed',
    ).toEqual([confirmedClaim('SPEC.md')]);

    const combinedPartial = [
      ...viewFileSteps(1, FILE, { start_line: 1, end_line: 110, total_lines: 200 }),
      ...readFileSteps(3, FILE, 'Showing lines 111-150 of 200'),
    ];
    expect(
      extractLoadedClaims(LINE, combinedPartial, []),
      'view_file 1–110 + read_file 111–150 при N=200 → единый отрезок 1–150',
    ).toEqual([
      unverifiedClaim(
        'SPEC.md',
        `Файл прочитан не целиком (в файле 200 строк): прочитаны строки 1${EN_DASH}150`,
      ),
    ]);

    const differentN = [
      ...viewFileSteps(1, FILE, { start_line: 1, end_line: 100, total_lines: 200 }),
      ...readFileSteps(3, FILE, 'Showing lines 101-250 of 250'),
    ];
    expect(
      extractLoadedClaims(LINE, differentN, []),
      'view_file при N=200 и read_file при N=250 не складываются; побеждает N=250 (150 строк)',
    ).toEqual([
      unverifiedClaim(
        'SPEC.md',
        `Файл прочитан не целиком (в файле 250 строк): прочитаны строки 101${EN_DASH}250`,
      ),
    ]);

    const readFileWithFileRange = readFileSteps(1, FILE, 'body without header', {
      fileRange: { start_line: 1, end_line: 120, total_lines: 200 },
    });
    expect(
      extractLoadedClaims(LINE, readFileWithFileRange, []),
      'file_range с total_lines > 0 используется в приоритете перед заголовком текста',
    ).toEqual([
      unverifiedClaim(
        'SPEC.md',
        `Файл прочитан не целиком (в файле 200 строк): прочитаны строки 1${EN_DASH}120`,
      ),
    ]);
  });
});

describe('шаг 9.61: исключения (§1.3, §4.7)', () => {
  it('7.1. Пункт с явным диапазоном → confirmed и без read_depth', () => {
    const readSteps = readFileSteps(1, 'f:/AI/proj/PROJECT_RULES.md', 'Showing lines 1-50 of 190');
    expect(
      extractLoadedClaims('Загружено: PROJECT_RULES.md (строки 1–50)', readSteps, []),
      'read_file с явным диапазоном в пункте → confirmed',
    ).toEqual([confirmedClaim('PROJECT_RULES.md')]);

    const viewSteps = viewFileSteps(1, 'f:/AI/proj/SPEC.md', {
      start_line: 1,
      end_line: 40,
      total_lines: 200,
    });
    expect(
      extractLoadedClaims('Загружено: SPEC.md (lines 1-40)', viewSteps, []),
      'view_file < 50% с явным диапазоном в пункте → confirmed и без read_depth',
    ).toEqual([confirmedClaim('SPEC.md')]);
  });

  it('7.2. Файл из autoLoadedRules (прочитанный частично) → confirmed; прочие частично прочитанные → unverified', () => {
    const autoRulePath = 'C:/Users/user/.gemini/config/rules/safety.md';
    const otherPath = 'f:/AI/proj/PROJECT_RULES.md';
    const steps = [
      ...readFileSteps(1, autoRulePath, 'Showing lines 1-10 of 40'),
      ...readFileSteps(3, otherPath, 'Showing lines 1-50 of 190'),
    ];
    const claims = extractLoadedClaims(
      'Загружено: safety.md, PROJECT_RULES.md',
      steps,
      [],
      [autoRulePath],
    );
    expect(claims).toEqual([
      confirmedClaim('safety.md'),
      unverifiedClaim(
        'PROJECT_RULES.md',
        `Файл прочитан не целиком (в файле 190 строк): прочитаны строки 1${EN_DASH}50`,
      ),
    ]);
  });

  it('7.3. Пункт подходит к двум файлам: один целиком (или вид неизвестен) → confirmed; оба частично → unverified с пояснением первого прочитанного', () => {
    const fileA = 'f:/AI/proj/dir1/part07.md';
    const fileB = 'f:/AI/proj/dir2/part07.md';
    const line = 'Загружено: part07.md';

    const partialThenFull = [
      ...readFileSteps(1, fileA, 'Showing lines 1-50 of 200'),
      ...readFileSteps(3, fileB, 'Showing lines 1-120 of 120'),
    ];
    expect(
      extractLoadedClaims(line, partialThenFull, []),
      'первый частично, второй целиком → confirmed',
    ).toEqual([confirmedClaim('part07.md')]);

    const fullThenPartial = [
      ...readFileSteps(1, fileA, 'Showing lines 1-120 of 120'),
      ...readFileSteps(3, fileB, 'Showing lines 1-50 of 200'),
    ];
    expect(
      extractLoadedClaims(line, fullThenPartial, []),
      'первый целиком, второй частично → confirmed',
    ).toEqual([confirmedClaim('part07.md')]);

    const partialThenUnknown = [
      ...readFileSteps(1, fileA, 'Showing lines 1-50 of 200'),
      ...readFileSteps(3, fileB, 'File is empty'),
    ];
    expect(
      extractLoadedClaims(line, partialThenUnknown, []),
      'первый частично, второй с неизвестным видом → confirmed',
    ).toEqual([confirmedClaim('part07.md')]);

    const bothPartialAFirst = [
      ...readFileSteps(1, fileA, 'Showing lines 1-50 of 200'),
      ...readFileSteps(3, fileB, 'Showing lines 1-120 of 150'),
    ];
    expect(
      extractLoadedClaims(line, bothPartialAFirst, []),
      'оба частично → пояснение первого прочитанного (fileA)',
    ).toEqual([
      unverifiedClaim(
        'part07.md',
        `Файл прочитан не целиком (в файле 200 строк): прочитаны строки 1${EN_DASH}50`,
      ),
    ]);

    const bothPartialBFirst = [
      ...readFileSteps(1, fileB, 'Showing lines 1-120 of 150'),
      ...readFileSteps(3, fileA, 'Showing lines 1-50 of 200'),
    ];
    expect(
      extractLoadedClaims(line, bothPartialBFirst, []),
      'оба частично в обратном порядке → пояснение первого прочитанного (fileB)',
    ).toEqual([
      unverifiedClaim(
        'part07.md',
        `Файл прочитан не целиком (в файле 150 строк): прочитаны строки 1${EN_DASH}120`,
      ),
    ]);

    const failedAThenPartialB = [
      ...readFileSteps(1, fileA, 'file does not exist', { status: 7 }),
      ...readFileSteps(3, fileB, 'Showing lines 1-50 of 200'),
    ];
    expect(
      extractLoadedClaims(line, failedAThenPartialB, []),
      'первый файл не прочитался (failed), второй частично → пояснение второго',
    ).toEqual([
      unverifiedClaim(
        'part07.md',
        `Файл прочитан не целиком (в файле 200 строк): прочитаны строки 1${EN_DASH}50`,
      ),
    ]);
  });
});

describe('шаг 9.61: buildAuditPacket — неизменность вердикта и счётчиков (§4.8)', () => {
  const FILE = 'f:/AI/proj/PROJECT_RULES.md';

  it('8.1. unverified пункт «Загружено» не меняет verdict и counts по сравнению с чтением целиком', () => {
    const fullClean = buildAuditPacket(
      [
        ...readFileSteps(1, FILE, 'Showing lines 1-190 of 190'),
        makeStep(3, { final_response: 'Загружено: PROJECT_RULES.md' }),
      ],
      DEFAULT_CFG,
    );
    const partialClean = buildAuditPacket(
      [
        ...readFileSteps(1, FILE, 'Showing lines 1-150 of 190'),
        makeStep(3, { final_response: 'Загружено: PROJECT_RULES.md' }),
      ],
      DEFAULT_CFG,
    );

    expect(fullClean.claims).toEqual([confirmedClaim('PROJECT_RULES.md')]);
    expect(partialClean.claims).toEqual([
      unverifiedClaim(
        'PROJECT_RULES.md',
        `Файл прочитан не целиком (в файле 190 строк): прочитаны строки 1${EN_DASH}150`,
      ),
    ]);
    expect(partialClean.verdict, 'clean verdict не меняется').toBe(fullClean.verdict);
    expect(partialClean.verdict).toBe('clean');
    expect(partialClean.counts, 'clean counts не меняются').toEqual(fullClean.counts);
    expect(partialClean.counts).toEqual({ errors: 0, warnings: 0 });

    const fullWithError = buildAuditPacket(
      [
        ...readFileSteps(1, FILE, 'Showing lines 1-190 of 190'),
        makeStep(3, { final_response: 'Загружено: PROJECT_RULES.md, ghost.md' }),
      ],
      DEFAULT_CFG,
    );
    const partialWithError = buildAuditPacket(
      [
        ...readFileSteps(1, FILE, 'Showing lines 1-150 of 190'),
        makeStep(3, { final_response: 'Загружено: PROJECT_RULES.md, ghost.md' }),
      ],
      DEFAULT_CFG,
    );

    expect(
      partialWithError.claims.find((c) => c.text === 'PROJECT_RULES.md')?.status,
      'PROJECT_RULES.md стал unverified',
    ).toBe('unverified');
    expect(partialWithError.verdict, 'violations verdict не меняется').toBe(fullWithError.verdict);
    expect(partialWithError.verdict).toBe('violations');
    expect(partialWithError.counts, 'violations counts не меняются').toEqual(fullWithError.counts);
    expect(partialWithError.counts).toEqual({ errors: 1, warnings: 0 });
  });
});

describe('шаг 9.61: документация docs/VERIFIER_GUIDE.md (§2, §4.9)', () => {
  it('9.1. Строка «- `--no-auto-rules`:» содержит текст §2 дословно сразу после «как пункты `a/b.md` и `a/c.md`.»', () => {
    const anchor = 'как пункты `a/b.md` и `a/c.md`.';
    const expectedAddition =
      'Пункт «Загружено:», файл которого прочитан не целиком, — «не проверено» с пояснением, ' +
      'какие строки прочитаны: ни при одном числе строк в файле чтения (`read_file`, `view_file`) ' +
      'не покрыли все его строки; ответ `read_file`, обрезанный по байтам ' +
      '(«Partial read (lines a-b of N). Showing bytes x-y of z»), засчитывает строки a–b, ' +
      'только если куски собраны от начала до конца. Пункт подтверждён, если ему подходят ' +
      'несколько прочитанных файлов и хотя бы один прочитан целиком, если в пункте указан ' +
      'диапазон («строки 1–150») и если это файл правил, который Antigravity подставляет сам.';

    const lines = VERIFIER_GUIDE.replace(/\r\n/g, '\n').split('\n');
    const targetLine = lines.find((line) => line.startsWith('- `--no-auto-rules`:'));

    expect(targetLine, 'строка «- `--no-auto-rules`:» найдена').toBeDefined();
    expect(targetLine!, 'якорь «как пункты `a/b.md` и `a/c.md`.» сохранён').toContain(anchor);
    expect(
      targetLine!,
      'текст §2 дописан дословно через пробел сразу после якоря в ту же строку',
    ).toContain(`${anchor} ${expectedAddition}`);
  });
});
