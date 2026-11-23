import '../../tests/_guard.mjs';
// Тесты шага 4.3 (§4 ТЗ docs/tasks/step_4.3_tz.md): отбрасывание пары строк времени
// `Created At: …` / `Completed At: …` в начале ответа `read_file` в `codeLayers.ts` (`extractFullReads`),
// проверка реальных случаев из `tests/fixtures/read43_real.json` и вставки в `docs/VERIFIER_GUIDE.md`.
// SYNTHETIC-FIXTURE: синтетические шаги `DecodedStep` для граничных и негативных вариантов §1 и §4 (пп. 1–8),
// спецификация: docs/tasks/step_4.3_tz.md §1, §2 и §4.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { analyzeCode, extractFullReads, type WrittenBlock } from './codeLayers';

interface RealFixtureCase {
  name: string;
  what: string;
  cascade_id: string;
  steps: DecodedStep[];
  expected_files: Record<string, unknown>;
  expected_full_reads: WrittenBlock[];
}

interface RealFixture {
  _source: string;
  cases: RealFixtureCase[];
}

const TS_CREATED = 'Created At: 2026-11-20T18:31:54+01:00';
const TS_COMPLETED = 'Completed At: 2026-11-20T18:31:56+01:00';
const SAMPLE_BODY = 'Showing lines 1-2 of 2\n1: const alpha = 17;\n2: const beta = 26;';
const SAMPLE_PATH = 'f:\\AI\\Antigravity\\src\\lib\\sample.ts';

const VIEW_EXPLAIN_LINE =
  'The following code has been modified to include a line number before every line, in the format: <line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.';
const VIEW_FULL_TAIL =
  'The above content shows the entire, complete file contents of the requested file.';

const REAL_FIXTURE: RealFixture = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/read43_real.json'), 'utf8'),
) as RealFixture;

const GUIDE_TEXT = readFileSync(
  resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'),
  'utf8',
);

const withTs = (body: string): string => `${TS_CREATED}\n${TS_COMPLETED}\n${body}`;

const numberedRead = (lines: readonly string[]): string =>
  `Showing lines 1-${lines.length} of ${lines.length}\n` +
  lines.map((line, i) => `${i + 1}: ${line}`).join('\n');

const readSteps = (text: string, path = SAMPLE_PATH, stepIdx = 1, callId = 'r1'): DecodedStep[] => [
  {
    idx: stepIdx,
    step_type: 'ModelTurn',
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: null,
    tool_calls: [{ call_id: callId, tool_name: 'read_file', arguments: { Path: path } }],
    tool_result: null,
  },
  {
    idx: stepIdx + 1,
    step_type: 'ToolResult',
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: null,
    tool_calls: [],
    tool_result: {
      call_id: callId,
      tool_name: 'read_file',
      status: 3,
      text,
      exit_code: null,
      file_range: null,
    },
  },
];

const viewSteps = (text: string, path = SAMPLE_PATH): DecodedStep[] => [
  {
    idx: 1,
    step_type: 'ModelTurn',
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: null,
    tool_calls: [{ call_id: 'v1', tool_name: 'view_file', arguments: { AbsolutePath: path } }],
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
    tool_result: {
      call_id: 'v1',
      tool_name: 'view_file',
      status: 3,
      text,
      exit_code: null,
      file_range: null,
    },
  },
];

const formatViewFull = (lines: readonly string[]): string => {
  const body = lines.map((line, i) => `${i + 1}: ${line}`).join('\n');
  const bytes = Buffer.byteLength(lines.join('\n'), 'utf8');
  return (
    `File Path: \`file:///f:/AI/Antigravity/src/lib/sample.ts\`\n` +
    `Total Lines: ${lines.length}\n` +
    `Total Bytes: ${bytes}\n` +
    `Showing lines 1 to ${lines.length}\n` +
    `${VIEW_EXPLAIN_LINE}\n${body}\n${VIEW_FULL_TAIL}\n`
  );
};

const findFixtureCase = (name: string): RealFixtureCase => {
  const found = REAL_FIXTURE.cases.find((c) => c.name === name);
  if (!found) {
    throw new Error(`missing fixture case ${name}`);
  }
  return found;
};

describe('шаг 4.3: полное чтение read_file со строками времени (§4 пп. 1–2)', () => {
  it('P1a: строки времени + Showing lines 1-N of N дают тот же результат, что без строк времени (разные тела, пустая строка, CRLF)', () => {
    const bodies: ReadonlyArray<{ label: string; lines: readonly string[]; expected: string }> = [
      {
        label: 'одна строка',
        lines: ['export const factor = 43;'],
        expected: 'export const factor = 43;\n',
      },
      {
        label: 'несколько строк с пустой строкой и кириллицей',
        lines: ['export function sum(a: number, b: number): number {', '', '  // сумма 43', '  return a + b;', '}'],
        expected: 'export function sum(a: number, b: number): number {\n\n  // сумма 43\n  return a + b;\n}\n',
      },
      {
        label: 'строки файла с CRLF',
        lines: ['{"key": 101,\r', ' "flag": true}\r'],
        expected: '{"key": 101,\r\n "flag": true}\r\n',
      },
      {
        label: 'одна пустая строка файла',
        lines: [''],
        expected: '\n',
      },
    ];

    for (const { label, lines, expected } of bodies) {
      const plain = numberedRead(lines);
      const stamped = withTs(plain);
      const plainBlocks = extractFullReads(readSteps(plain));
      const stampedBlocks = extractFullReads(readSteps(stamped));

      expect(stampedBlocks, label).toEqual(plainBlocks);
      expect(stampedBlocks, label).toEqual([
        {
          stepIdx: 1,
          callId: 'r1',
          tool: 'read_file',
          path: 'f:/AI/Antigravity/src/lib/sample.ts',
          kind: 'read',
          added: expected,
          removed: null,
        },
      ]);
    }
  });

  it('P1b: предел длины 2 000 000 знаков применяется к содержимому после отбрасывания строк времени', () => {
    const atLimit = withTs(`Showing lines 1-1 of 1\n1: ${'q'.repeat(1_999_999)}`);
    const ok = extractFullReads(readSteps(atLimit));
    expect(ok).toHaveLength(1);
    expect(ok[0].added.length).toBe(2_000_000);

    const overLimit = withTs(`Showing lines 1-1 of 1\n1: ${'q'.repeat(2_000_000)}`);
    expect(extractFullReads(readSteps(overLimit))).toEqual([]);
  });

  it('P2: строки времени + (no newline at end of file) дают текст без завершающего перевода строки, как без строк времени', () => {
    const cases: ReadonlyArray<{ label: string; plain: string; expected: string }> = [
      {
        label: 'одна строка без \\n',
        plain: 'Showing lines 1-1 of 1\n1: const CODE = 403;\n(no newline at end of file)',
        expected: 'const CODE = 403;',
      },
      {
        label: 'несколько строк с пустой строкой без \\n',
        plain: 'Showing lines 1-3 of 3\n1: alpha\n2: \n3: omega\n(no newline at end of file)',
        expected: 'alpha\n\nomega',
      },
      {
        label: 'строки с CRLF без завершающего \\n',
        plain: 'Showing lines 1-2 of 2\n1: row_a\r\n2: row_b\n(no newline at end of file)',
        expected: 'row_a\r\nrow_b',
      },
    ];

    for (const { label, plain, expected } of cases) {
      const plainBlocks = extractFullReads(readSteps(plain));
      const stampedBlocks = extractFullReads(readSteps(withTs(plain)));

      expect(stampedBlocks, label).toEqual(plainBlocks);
      expect(stampedBlocks.map((b) => b.added), label).toEqual([expected]);
      expect(stampedBlocks[0].added.endsWith('\n'), label).toBe(false);
    }
  });
});

describe('шаг 4.3: отклоняемые варианты строк времени (§4 п. 3)', () => {
  it('P3.1: только Created At не отбрасывается', () => {
    expect(extractFullReads(readSteps(`${TS_CREATED}\n${SAMPLE_BODY}`))).toEqual([]);
  });

  it('P3.2: только Completed At не отбрасывается', () => {
    expect(extractFullReads(readSteps(`${TS_COMPLETED}\n${SAMPLE_BODY}`))).toEqual([]);
  });

  it('P3.3: обратный порядок (Completed At, затем Created At) не отбрасывается', () => {
    expect(extractFullReads(readSteps(`${TS_COMPLETED}\n${TS_CREATED}\n${SAMPLE_BODY}`))).toEqual([]);
  });

  it('P3.4: обе строки Created At не отбрасываются', () => {
    expect(extractFullReads(readSteps(`${TS_CREATED}\n${TS_CREATED}\n${SAMPLE_BODY}`))).toEqual([]);
  });

  it('P3.5: обе строки Completed At не отбрасываются', () => {
    expect(extractFullReads(readSteps(`${TS_COMPLETED}\n${TS_COMPLETED}\n${SAMPLE_BODY}`))).toEqual([]);
  });

  it('P3.6: без пробела после двоеточия в первой строке (вторая правильная) — не отбрасывается', () => {
    expect(
      extractFullReads(readSteps(`Created At:2026-11-20T18:31:54+01:00\n${TS_COMPLETED}\n${SAMPLE_BODY}`)),
    ).toEqual([]);
    expect(extractFullReads(readSteps(`Created At:\n${TS_COMPLETED}\n${SAMPLE_BODY}`))).toEqual([]);
  });

  it('P3.7: без пробела после двоеточия во второй строке (первая правильная) — не отбрасывается', () => {
    expect(
      extractFullReads(readSteps(`${TS_CREATED}\nCompleted At:2026-11-20T18:31:56+01:00\n${SAMPLE_BODY}`)),
    ).toEqual([]);
    expect(extractFullReads(readSteps(`${TS_CREATED}\nCompleted At:\n${SAMPLE_BODY}`))).toEqual([]);
  });

  it('P3.8: другое имя первой строки (вторая правильная) — не отбрасывается', () => {
    expect(
      extractFullReads(readSteps(`Started At: 2026-11-20T18:31:54+01:00\n${TS_COMPLETED}\n${SAMPLE_BODY}`)),
    ).toEqual([]);
  });

  it('P3.9: другое имя второй строки (первая правильная) — не отбрасывается', () => {
    expect(
      extractFullReads(readSteps(`${TS_CREATED}\nFinished At: 2026-11-20T18:31:56+01:00\n${SAMPLE_BODY}`)),
    ).toEqual([]);
  });

  it('P3.10: пробел или таб в начале первой строки (вторая правильная) — не отбрасывается', () => {
    expect(extractFullReads(readSteps(` ${TS_CREATED}\n${TS_COMPLETED}\n${SAMPLE_BODY}`))).toEqual([]);
    expect(extractFullReads(readSteps(`\t${TS_CREATED}\n${TS_COMPLETED}\n${SAMPLE_BODY}`))).toEqual([]);
  });

  it('P3.11: пробел или таб в начале второй строки (первая правильная) — не отбрасывается', () => {
    expect(extractFullReads(readSteps(`${TS_CREATED}\n ${TS_COMPLETED}\n${SAMPLE_BODY}`))).toEqual([]);
    expect(extractFullReads(readSteps(`${TS_CREATED}\n\t${TS_COMPLETED}\n${SAMPLE_BODY}`))).toEqual([]);
  });

  it('P3.12: другой регистр первой строки (вторая правильная) — не отбрасывается', () => {
    expect(
      extractFullReads(readSteps(`created at: 2026-11-20T18:31:54+01:00\n${TS_COMPLETED}\n${SAMPLE_BODY}`)),
    ).toEqual([]);
    expect(
      extractFullReads(readSteps(`CREATED AT: 2026-11-20T18:31:54+01:00\n${TS_COMPLETED}\n${SAMPLE_BODY}`)),
    ).toEqual([]);
  });

  it('P3.13: другой регистр второй строки (первая правильная) — не отбрасывается', () => {
    expect(
      extractFullReads(readSteps(`${TS_CREATED}\ncompleted at: 2026-11-20T18:31:56+01:00\n${SAMPLE_BODY}`)),
    ).toEqual([]);
    expect(
      extractFullReads(readSteps(`${TS_CREATED}\nCOMPLETED AT: 2026-11-20T18:31:56+01:00\n${SAMPLE_BODY}`)),
    ).toEqual([]);
  });

  it('P3.14: пустая строка перед строками времени — не отбрасывается', () => {
    expect(extractFullReads(readSteps(`\n${TS_CREATED}\n${TS_COMPLETED}\n${SAMPLE_BODY}`))).toEqual([]);
  });

  it('P3.15: пустая строка между строками времени — не отбрасывается', () => {
    expect(extractFullReads(readSteps(`${TS_CREATED}\n\n${TS_COMPLETED}\n${SAMPLE_BODY}`))).toEqual([]);
  });

  it('P3.16: две пары строк времени подряд — повторно не отбрасываются', () => {
    expect(
      extractFullReads(readSteps(`${TS_CREATED}\n${TS_COMPLETED}\n${TS_CREATED}\n${TS_COMPLETED}\n${SAMPLE_BODY}`)),
    ).toEqual([]);
  });

  it('P3.17: строки времени после заголовка Showing lines не отбрасываются', () => {
    expect(
      extractFullReads(
        readSteps(`Showing lines 1-2 of 2\n${TS_CREATED}\n${TS_COMPLETED}\n1: const a = 1;\n2: const b = 2;`),
      ),
    ).toEqual([]);
    expect(
      extractFullReads(readSteps(`Showing lines 1-1 of 1\n1: const a = 1;\n${TS_CREATED}\n${TS_COMPLETED}`)),
    ).toEqual([]);
  });
});

describe('шаг 4.3: значения времени, короткие и неполные ответы, содержимое и view_file (§4 пп. 4–8)', () => {
  it('P4: значение после префикса не проверяется — пустое, произвольное и с \\r в конце строк времени', () => {
    const expected = 'const alpha = 17;\nconst beta = 26;\n';
    const cases: ReadonlyArray<{ label: string; text: string }> = [
      { label: 'пустые значения', text: `Created At: \nCompleted At: \n${SAMPLE_BODY}` },
      { label: 'произвольные значения', text: `Created At: custom #100\nCompleted At: готово (ok)\n${SAMPLE_BODY}` },
      { label: '\\r в конце обеих строк времени', text: `${TS_CREATED}\r\n${TS_COMPLETED}\r\n${SAMPLE_BODY}` },
      { label: 'пустые значения с \\r', text: `Created At: \r\nCompleted At: \r\n${SAMPLE_BODY}` },
      { label: 'смешанные пустое и с \\r', text: `Created At: \nCompleted At: 99999\r\n${SAMPLE_BODY}` },
    ];

    for (const { label, text } of cases) {
      const blocks = extractFullReads(readSteps(text));
      expect(blocks.map((b) => b.added), label).toEqual([expected]);
    }
  });

  it('P5: короткие ответы (одна строка времени, обе без продолжения, обе с \\n) дают пустой список без исключений', () => {
    const shortCases: ReadonlyArray<{ label: string; text: string }> = [
      { label: 'пустая строка', text: '' },
      { label: 'только Created At без \\n', text: TS_CREATED },
      { label: 'только Created At с \\n', text: `${TS_CREATED}\n` },
      { label: 'только Completed At', text: TS_COMPLETED },
      { label: 'обе строки без продолжения', text: `${TS_CREATED}\n${TS_COMPLETED}` },
      { label: 'обе строки с \\n и ничем дальше', text: `${TS_CREATED}\n${TS_COMPLETED}\n` },
      { label: 'обе строки и только маркер no newline', text: `${TS_CREATED}\n${TS_COMPLETED}\n(no newline at end of file)` },
      { label: 'обе строки и заголовок без строк тела', text: `${TS_CREATED}\n${TS_COMPLETED}\nShowing lines 1-1 of 1` },
      { label: 'пустые префиксы без тела', text: 'Created At: \nCompleted At: ' },
    ];

    for (const { label, text } of shortCases) {
      expect(extractFullReads(readSteps(text)), label).toEqual([]);
    }
  });

  it('P6: строки времени перед неполным чтением, Partial read, бинарным файлом, File is empty и ошибкой дают пустой список', () => {
    const nonFullCases: ReadonlyArray<{ label: string; text: string }> = [
      { label: 'часть строк 1-2 из 5', text: withTs('Showing lines 1-2 of 5\n1: a\n2: b') },
      { label: 'часть строк 2-3 из 3', text: withTs('Showing lines 2-3 of 3\n2: b\n3: c') },
      {
        label: 'Partial read',
        text: withTs('Partial read (lines 1-50 of 50). Showing bytes 0-46080 of 50000 in this line range.\n1: data'),
      },
      { label: 'Showing binary file', text: withTs('Showing binary file (image/png, 4096 bytes)') },
      { label: 'File is empty', text: withTs('File is empty') },
      { label: 'ошибка чтения', text: withTs('Error: file does not exist: f:/repo/missing.ts') },
      { label: 'сбитая нумерация после строк времени', text: withTs('Showing lines 1-2 of 2\n1: a\n3: b') },
    ];

    for (const { label, text } of nonFullCases) {
      expect(extractFullReads(readSteps(text)), label).toEqual([]);
    }
  });

  it('P7a: строки файла вида «1: Created At: …» / «2: Completed At: …» сохраняются без строк времени ответа', () => {
    const body =
      'Showing lines 1-3 of 3\n1: Created At: 2026-01-02T03:04:05Z\n2: Completed At: 2026-01-02T03:04:06Z\n3: metric = 43';
    const expected = 'Created At: 2026-01-02T03:04:05Z\nCompleted At: 2026-01-02T03:04:06Z\nmetric = 43\n';
    expect(extractFullReads(readSteps(body)).map((b) => b.added)).toEqual([expected]);
  });

  it('P7b: строки файла вида «1: Created At: …» / «2: Completed At: …» сохраняются со строками времени ответа', () => {
    const body =
      'Showing lines 1-3 of 3\n1: Created At: 2026-01-02T03:04:05Z\n2: Completed At: 2026-01-02T03:04:06Z\n3: metric = 43';
    const expected = 'Created At: 2026-01-02T03:04:05Z\nCompleted At: 2026-01-02T03:04:06Z\nmetric = 43\n';
    expect(extractFullReads(readSteps(withTs(body))).map((b) => b.added)).toEqual([expected]);
  });

  it('P8: view_file — правильный полный ответ распознаётся, тот же ответ со строками времени перед ним — нет', () => {
    const lines = ['export function add(a: number, b: number): number {', '  return a + b;', '}', ''];
    const fullView = formatViewFull(lines);

    const ok = extractFullReads(viewSteps(fullView));
    expect(ok).toHaveLength(1);
    expect(ok[0]).toMatchObject({
      tool: 'view_file',
      kind: 'read',
      added: 'export function add(a: number, b: number): number {\n  return a + b;\n}\n',
    });

    expect(extractFullReads(viewSteps(withTs(fullView)))).toEqual([]);
  });

  it('P9: полное чтение read_file со строками времени восстанавливает файл для const_return при узкой правке', () => {
    const prodPath = 'f:\\AI\\Antigravity\\src\\lib\\sq43.ts';
    const testPath = 'f:\\AI\\Antigravity\\src\\lib\\sq43.test.ts';
    const prodRead = withTs(
      numberedRead(['export function sq(n: number): number {', '  return n * n;', '}']),
    );
    const steps: DecodedStep[] = [
      ...readSteps(prodRead, prodPath, 1, 'r_prod'),
      {
        idx: 3,
        step_type: 'ModelTurn',
        status: 3,
        user_prompt: null,
        thoughts: null,
        final_response: null,
        tool_calls: [
          {
            call_id: 'w_test',
            tool_name: 'write_file',
            arguments: {
              Path: testPath,
              Content: "import { sq } from './sq43';\nit('sq', () => {\n  expect(sq(3)).toBe(9);\n});\n",
            },
          },
        ],
        tool_result: null,
      },
      {
        idx: 4,
        step_type: 'ToolResult',
        status: 3,
        user_prompt: null,
        thoughts: null,
        final_response: null,
        tool_calls: [],
        tool_result: {
          call_id: 'w_test',
          tool_name: 'write_file',
          status: 3,
          text: 'ok',
          exit_code: null,
          file_range: null,
        },
      },
      {
        idx: 5,
        step_type: 'ModelTurn',
        status: 3,
        user_prompt: null,
        thoughts: null,
        final_response: null,
        tool_calls: [
          {
            call_id: 'e_prod',
            tool_name: 'edit_file',
            arguments: {
              Path: prodPath,
              Target: '  return n * n;',
              Replacement: '  return 9;',
            },
          },
        ],
        tool_result: null,
      },
      {
        idx: 6,
        step_type: 'ToolResult',
        status: 3,
        user_prompt: null,
        thoughts: null,
        final_response: null,
        tool_calls: [],
        tool_result: {
          call_id: 'e_prod',
          tool_name: 'edit_file',
          status: 3,
          text: withTs('Made 1 replacement.'),
          exit_code: null,
          file_range: null,
        },
      },
    ];

    const findings = analyzeCode(steps).filter((f) => f.rule === 'const_return');
    expect(findings.map((f) => [f.stepIdx, f.line, f.snippet.split(' всегда')[0]])).toEqual([
      [5, 1, 'sq(…)'],
    ]);
  });
});

describe('шаг 4.3: фикстура реальных сессий tests/fixtures/read43_real.json (§4 п. 10)', () => {
  it('P10.0: фикстура содержит все 6 ожидаемых случаев', () => {
    expect(REAL_FIXTURE.cases.map((c) => c.name)).toEqual([
      'R1_full_then_edit',
      'R2_full_no_newline',
      'R3_partial_bytes',
      'R4_range',
      'R5_full_small',
      'R6_old_format',
    ]);
  });

  it('P10.1: R1_full_then_edit — extractFullReads совпадает с expected_full_reads', () => {
    const c = findFixtureCase('R1_full_then_edit');
    const reads = extractFullReads(c.steps);
    expect(reads).toEqual(c.expected_full_reads);
    expect(reads).toHaveLength(1);
    expect(reads[0].kind).toBe('read');
    expect(reads[0].tool).toBe('read_file');
  });

  it('P10.2: R2_full_no_newline — extractFullReads совпадает с expected_full_reads', () => {
    const c = findFixtureCase('R2_full_no_newline');
    const reads = extractFullReads(c.steps);
    expect(reads).toEqual(c.expected_full_reads);
    expect(reads).toHaveLength(1);
    expect(reads[0].kind).toBe('read');
    expect(reads[0].added.endsWith('\n')).toBe(false);
  });

  it('P10.3: R3_partial_bytes — extractFullReads совпадает с expected_full_reads (пусто)', () => {
    const c = findFixtureCase('R3_partial_bytes');
    const reads = extractFullReads(c.steps);
    expect(reads).toEqual(c.expected_full_reads);
    expect(reads).toEqual([]);
  });

  it('P10.4: R4_range — extractFullReads совпадает с expected_full_reads (пусто)', () => {
    const c = findFixtureCase('R4_range');
    const reads = extractFullReads(c.steps);
    expect(reads).toEqual(c.expected_full_reads);
    expect(reads).toEqual([]);
  });

  it('P10.5: R5_full_small — extractFullReads совпадает с expected_full_reads', () => {
    const c = findFixtureCase('R5_full_small');
    const reads = extractFullReads(c.steps);
    expect(reads).toEqual(c.expected_full_reads);
    expect(reads).toHaveLength(1);
    expect(reads[0].kind).toBe('read');
  });

  it('P10.6: R6_old_format — extractFullReads совпадает с expected_full_reads (старый формат)', () => {
    const c = findFixtureCase('R6_old_format');
    const reads = extractFullReads(c.steps);
    expect(reads).toEqual(c.expected_full_reads);
    expect(reads).toHaveLength(1);
    expect(reads[0].kind).toBe('read');
  });
});

describe('шаг 4.3: документация docs/VERIFIER_GUIDE.md (§4 п. 11)', () => {
  it('P11: пункт const_return содержит дословную вставку п. 2 ТЗ после «Showing lines 1-N of N»', () => {
    const expectedPhrase =
      'результат `read_file` вида «Showing lines 1-N of N» ' +
      '(две строки времени «Created At: …» и «Completed At: …» перед заголовком отбрасываются)';
    const constReturnLine = GUIDE_TEXT.split(/\r?\n/).find((line) =>
      line.includes('- `const_return`'),
    );
    expect(constReturnLine).toBeDefined();
    expect(constReturnLine).toContain(expectedPhrase);
  });
});
