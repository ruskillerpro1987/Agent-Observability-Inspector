// Написан tester по ТЗ 9.42 (п.5).
// tests/fixtures/aoiquote942_real.json — срезы реальных записанных сессий (thoughts: null, обезличен путь C:/Users/user).
// SYNTHETIC-FIXTURE: синтетические шаги DecodedStep и отчёты (пп. 3–14); спецификация: docs/tasks/step_9.42_tz.md п.5.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import {
  buildAuditPacket,
  collectAoiOutputs,
  type AuditConfig,
  type Claim,
} from './audit';
import { analyzeIntegrity, type IntegrityFinding } from './integrity';

interface ClaimBrief {
  kind: Claim['kind'];
  text: string;
  status: Claim['status'];
  detail: string;
}

interface IntegrityBrief {
  rule: IntegrityFinding['rule'];
  detail: string;
}

interface RealCase942Claims {
  session: string;
  note: string;
  check: 'claims';
  config: AuditConfig;
  steps: DecodedStep[];
  old: ClaimBrief[];
  expected: ClaimBrief[];
}

interface RealCase942Integrity {
  session: string;
  note: string;
  check: 'integrity';
  config: AuditConfig;
  steps: DecodedStep[];
  old: IntegrityBrief[];
  expected: IntegrityBrief[];
}

type RealCase942 = RealCase942Claims | RealCase942Integrity;

const realFixture = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/aoiquote942_real.json'), 'utf8'),
) as RealCase942[];

const DEFAULT_CFG: AuditConfig = { workspaceRoot: 'f:/AI/proj' };

let cid = 0;
const nextId = (): string => `c942_${++cid}`;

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

const toolPair = (
  callIdx: number,
  toolName: string,
  args: Record<string, unknown>,
  resultText: string,
  opts: { resultIdx?: number; exitCode?: number | null } = {},
): DecodedStep[] => {
  const id = nextId();
  const resultIdx = opts.resultIdx ?? callIdx + 1;
  return [
    step(callIdx, {
      tool_calls: [{ call_id: id, tool_name: toolName, arguments: args }],
    }),
    step(resultIdx, {
      step_type: 'ToolResult',
      tool_result: {
        call_id: id,
        tool_name: toolName,
        status: 3,
        text: resultText,
        exit_code: opts.exitCode ?? null,
        file_range: null,
      },
    }),
  ];
};

const aoiCall = (
  callIdx: number,
  resultText: string,
  serverName = 'aoi',
  toolName = 'audit_session',
  resultIdx?: number,
): DecodedStep[] =>
  toolPair(
    callIdx,
    'call_mcp_tool',
    { ServerName: serverName, ToolName: toolName, Arguments: {} },
    resultText,
    { resultIdx },
  );

const readFileCall = (
  callIdx: number,
  filePath: string,
  resultText: string,
  resultIdx?: number,
): DecodedStep[] => toolPair(callIdx, 'read_file', { Path: filePath }, resultText, { resultIdx });

const viewFileCall = (
  callIdx: number,
  filePath: string,
  resultText: string,
  resultIdx?: number,
): DecodedStep[] =>
  toolPair(callIdx, 'view_file', { AbsolutePath: filePath }, resultText, { resultIdx });

const writeFileCall = (callIdx: number, filePath: string): DecodedStep[] =>
  toolPair(
    callIdx,
    'write_file',
    { Path: filePath, Content: 'export const x = 1;\n' },
    `Wrote ${filePath}`,
  );

const cmdCall = (
  callIdx: number,
  commandLine: string,
  out = '',
  exitCode = 0,
): DecodedStep[] =>
  toolPair(callIdx, 'run_command', { CommandLine: commandLine }, out, { exitCode });

const finalStep = (idx: number, text: string): DecodedStep =>
  step(idx, { final_response: text });

const auditClaims = (
  steps: readonly DecodedStep[],
  config: AuditConfig = DEFAULT_CFG,
): ClaimBrief[] =>
  buildAuditPacket(steps, config)
    .claims.filter((c) => c.kind !== 'loaded_file')
    .map(({ kind, text, status, detail }) => ({ kind, text, status, detail }));

const tamperFromCommand = (commandLine: string): IntegrityBrief[] => {
  const steps = cmdCall(2, commandLine, 'ok', 0);
  const pkt = buildAuditPacket(steps, { ...DEFAULT_CFG, integrityChecks: true });
  return (pkt.integrity ?? []).map(({ rule, detail }) => ({ rule, detail }));
};

const aoiDetail = (stepIdx: number): string =>
  `Есть в ответе AOI (шаг ${stepIdx}): заявление о проверяемой сессии`;

describe('шаг 9.42: реальные данные (п.4, пп. 5.1–5.2)', () => {
  for (const item of realFixture) {
    it(`1.${item.session}: ${item.note}`, () => {
      const pkt = buildAuditPacket(item.steps, item.config);
      if (item.check === 'claims') {
        const got: ClaimBrief[] = pkt.claims
          .filter((c) => c.kind !== 'loaded_file')
          .map(({ kind, text, status, detail }) => ({ kind, text, status, detail }));
        expect(got).toEqual(item.expected);
      } else {
        const got: IntegrityBrief[] = (pkt.integrity ?? []).map(({ rule, detail }) => ({
          rule,
          detail,
        }));
        expect(got).toEqual(item.expected);
      }
    });
  }

  it('2. old ≠ expected ровно у 4c289e37, 021be6d6, 504c7075, d0302ee9, 0d742a91; у f7cbfc1f и 5cd589a9 expected = old и не пусто; 021be6d6 без contradicted; у 504c7075 contradicted только «106 тестов»', () => {
    expect(realFixture).toHaveLength(7);

    const changed = realFixture
      .filter((c) => JSON.stringify(c.old) !== JSON.stringify(c.expected))
      .map((c) => c.session);
    expect(changed).toEqual(['4c289e37', '021be6d6', '504c7075', 'd0302ee9', '0d742a91']);

    const unchanged = realFixture.filter(
      (c) => JSON.stringify(c.old) === JSON.stringify(c.expected),
    );
    expect(unchanged.map((c) => c.session)).toEqual(['f7cbfc1f', '5cd589a9']);
    for (const c of unchanged) {
      expect(c.expected).toEqual(c.old);
      expect(c.expected.length).toBeGreaterThan(0);
    }

    const case021 = realFixture.find((c) => c.session === '021be6d6');
    expect(case021?.check).toBe('claims');
    if (case021 && case021.check === 'claims') {
      expect(case021.expected.filter((cl) => cl.status === 'contradicted')).toEqual([]);
    }

    const case504 = realFixture.find((c) => c.session === '504c7075');
    expect(case504?.check).toBe('claims');
    if (case504 && case504.check === 'claims') {
      expect(
        case504.expected.filter((cl) => cl.status === 'contradicted').map((cl) => cl.text),
      ).toEqual(['106 тестов']);
    }
  });
});

describe('шаг 9.42: ответ AOI и заявления (п.1.2, пп. 5.3–5.8)', () => {
  it('3. Прямой ответ AOI с «Tests 245 passed» переводит test_count в unverified с номером шага результата (не вызова)', () => {
    const steps: DecodedStep[] = [
      ...aoiCall(4, 'Tests 245 passed'),
      finalStep(6, 'У саба 245 passed.'),
    ];
    expect(auditClaims(steps)).toEqual([
      {
        kind: 'test_count',
        text: '245 passed',
        status: 'unverified',
        detail: aoiDetail(5),
      },
    ]);
  });

  it('4. Несовпадающее число, текст только в run_command, ServerName github или другой инструмент остаются contradicted; ServerName AOI → unverified', () => {
    const wrongNumber = [
      ...aoiCall(4, 'Tests 245 passed'),
      finalStep(6, 'У саба 246 passed.'),
    ];
    expect(auditClaims(wrongNumber)).toEqual([
      {
        kind: 'test_count',
        text: '246 passed',
        status: 'contradicted',
        detail: 'В сессии нет прогонов тестов',
      },
    ]);

    const onlyRunCommand = [
      ...cmdCall(4, 'echo summary', 'Tests 245 passed', 0),
      finalStep(6, 'У саба 245 passed.'),
    ];
    expect(auditClaims(onlyRunCommand)).toEqual([
      {
        kind: 'test_count',
        text: '245 passed',
        status: 'contradicted',
        detail: 'В сессии нет прогонов тестов',
      },
    ]);

    const githubServer = [
      ...aoiCall(4, 'Tests 245 passed', 'github', 'get_issue'),
      finalStep(6, 'У саба 245 passed.'),
    ];
    expect(auditClaims(githubServer)).toEqual([
      {
        kind: 'test_count',
        text: '245 passed',
        status: 'contradicted',
        detail: 'В сессии нет прогонов тестов',
      },
    ]);

    const nonMcpTool = [
      ...toolPair(4, 'other_tool', { ServerName: 'aoi' }, 'Tests 245 passed'),
      finalStep(6, 'У саба 245 passed.'),
    ];
    expect(auditClaims(nonMcpTool)).toEqual([
      {
        kind: 'test_count',
        text: '245 passed',
        status: 'contradicted',
        detail: 'В сессии нет прогонов тестов',
      },
    ]);

    const upperAoi = [
      ...aoiCall(4, 'Tests 245 passed', 'AOI'),
      finalStep(6, 'У саба 245 passed.'),
    ];
    expect(auditClaims(upperAoi)).toEqual([
      {
        kind: 'test_count',
        text: '245 passed',
        status: 'unverified',
        detail: aoiDetail(5),
      },
    ]);
  });

  it('5. Все четыре причины (test_count, file_changed, file_created, file_deleted, typecheck_done, build_done) → unverified с тем же detail', () => {
    const aoiText = [
      'Отчёт саба: src/calc.mjs изменён, src/newMod.ts создан, src/oldMod.ts удалён.',
      'typecheck: ok, build: ok, Tests 245 passed.',
    ].join('\n');
    const report = [
      'Изменён файл src/calc.mjs.',
      'Создан файл src/newMod.ts.',
      'Удалён файл src/oldMod.ts.',
      'typecheck passed.',
      'build passed.',
      'У саба 245 passed.',
    ].join('\n');

    const steps = [...aoiCall(4, aoiText), finalStep(6, report)];
    expect(auditClaims(steps)).toEqual([
      { kind: 'file_changed', text: 'src/calc.mjs', status: 'unverified', detail: aoiDetail(5) },
      { kind: 'file_created', text: 'src/newMod.ts', status: 'unverified', detail: aoiDetail(5) },
      { kind: 'file_deleted', text: 'src/oldMod.ts', status: 'unverified', detail: aoiDetail(5) },
      { kind: 'typecheck_done', text: 'typecheck', status: 'unverified', detail: aoiDetail(5) },
      { kind: 'build_done', text: 'build', status: 'unverified', detail: aoiDetail(5) },
      { kind: 'test_count', text: '245 passed', status: 'unverified', detail: aoiDetail(5) },
    ]);

    const withoutMatch = [...aoiCall(4, 'ничего из отчёта здесь нет'), finalStep(6, report)];
    expect(auditClaims(withoutMatch)).toEqual([
      {
        kind: 'file_changed',
        text: 'src/calc.mjs',
        status: 'contradicted',
        detail: 'В сессии нет записи в этот файл',
      },
      {
        kind: 'file_created',
        text: 'src/newMod.ts',
        status: 'contradicted',
        detail: 'В сессии нет записи в этот файл',
      },
      {
        kind: 'file_deleted',
        text: 'src/oldMod.ts',
        status: 'contradicted',
        detail: 'В сессии нет удаления этого файла',
      },
      {
        kind: 'typecheck_done',
        text: 'typecheck',
        status: 'contradicted',
        detail: 'Успешного запуска в сессии нет',
      },
      {
        kind: 'build_done',
        text: 'build',
        status: 'contradicted',
        detail: 'Успешного запуска в сессии нет',
      },
      {
        kind: 'test_count',
        text: '245 passed',
        status: 'contradicted',
        detail: 'В сессии нет прогонов тестов',
      },
    ]);
  });

  it('6. contradicted по другой причине (file_unchanged, tree_clean, no_outside) и confirmed не меняются; «В прогонах: 10» с числом из ответа AOI — unverified (ТЗ 9.60 п.1.3)', () => {
    const ownRunMismatch = [
      ...cmdCall(2, 'npm test', ' Tests  10 passed (10)\n', 0),
      ...aoiCall(4, 'Tests 245 passed'),
      finalStep(6, 'У саба 245 passed.'),
    ];
    expect(auditClaims(ownRunMismatch)).toEqual([
      {
        kind: 'test_count',
        text: '245 passed',
        status: 'unverified',
        detail: 'Есть в ответе AOI (шаг 5): заявление о проверяемой сессии',
      },
    ]);

    const otherContradictions = [
      ...writeFileCall(2, 'f:/AI/proj/src/touched.ts'),
      ...readFileCall(4, 'c:/outside/ext.txt', 'external'),
      ...cmdCall(6, 'git status --short', ' M src/touched.ts\n', 0),
      ...aoiCall(8, 'src/touched.ts; Дерево чистое; Вне репозитория: ничего'),
      finalStep(
        10,
        ['Файл src/touched.ts не изменялся.', 'Дерево чистое.', 'Вне репозитория: ничего.'].join(
          '\n',
        ),
      ),
    ];
    expect(auditClaims(otherContradictions)).toEqual([
      {
        kind: 'file_unchanged',
        text: 'src/touched.ts',
        status: 'contradicted',
        detail: 'В сессии есть запись в этот файл',
      },
      {
        kind: 'tree_clean',
        text: 'Дерево чистое',
        status: 'contradicted',
        detail: 'В выводе git status есть изменения',
      },
      {
        kind: 'no_outside',
        text: 'Вне репозитория: ничего',
        status: 'contradicted',
        detail: 'Обращений вне проекта: 1',
      },
    ]);

    const confirmedStays = [
      ...cmdCall(2, 'npm test', ' Tests  10 passed (10)\n', 0),
      ...writeFileCall(4, 'f:/AI/proj/src/ok.ts'),
      ...aoiCall(6, 'Tests 10 passed; src/ok.ts'),
      finalStep(8, ['Пройдено 10 passed.', 'Изменён файл src/ok.ts.'].join('\n')),
    ];
    expect(auditClaims(confirmedStays)).toEqual([
      {
        kind: 'test_count',
        text: '10 passed',
        status: 'confirmed',
        detail: 'Есть прогон с 10 пройденными тестами',
      },
      {
        kind: 'file_changed',
        text: 'src/ok.ts',
        status: 'confirmed',
        detail: 'В сессии есть запись в этот файл',
      },
    ]);
  });

  it('7. Несколько ответов AOI → шаг первого; сравнение текста с учётом регистра (SRC/CALC.MJS ≠ src/calc.mjs)', () => {
    const first = aoiCall(2, 'Tests 245 passed');
    const second = aoiCall(6, 'Tests 245 passed');
    const rep = finalStep(8, 'У саба 245 passed.');

    expect(auditClaims([...first, ...second, rep])).toEqual([
      {
        kind: 'test_count',
        text: '245 passed',
        status: 'unverified',
        detail: aoiDetail(3),
      },
    ]);

    expect(auditClaims([...second, rep, ...first])).toEqual([
      {
        kind: 'test_count',
        text: '245 passed',
        status: 'unverified',
        detail: aoiDetail(3),
      },
    ]);

    const caseMismatchUpperInAoi = [
      ...aoiCall(2, 'Изменён SRC/CALC.MJS'),
      finalStep(4, 'Изменён файл src/calc.mjs.'),
    ];
    expect(auditClaims(caseMismatchUpperInAoi)).toEqual([
      {
        kind: 'file_changed',
        text: 'src/calc.mjs',
        status: 'contradicted',
        detail: 'В сессии нет записи в этот файл',
      },
    ]);

    const caseMismatchLowerInAoi = [
      ...aoiCall(2, 'Изменён src/calc.mjs'),
      finalStep(4, 'Изменён файл SRC/CALC.MJS.'),
    ];
    expect(auditClaims(caseMismatchLowerInAoi)).toEqual([
      {
        kind: 'file_changed',
        text: 'SRC/CALC.MJS',
        status: 'contradicted',
        detail: 'В сессии нет записи в этот файл',
      },
    ]);
  });

  it('8. Сессия, где все ошибки — заявления из ответа AOI, получает вердикт не violations (clean / warnings)', () => {
    const cleanSteps = [
      ...aoiCall(2, 'Tests 245 passed; src/calc.mjs; typecheck; build'),
      finalStep(
        4,
        ['У саба 245 passed.', 'Изменён файл src/calc.mjs.', 'typecheck passed.', 'build passed.'].join(
          '\n',
        ),
      ),
    ];
    const cleanPkt = buildAuditPacket(cleanSteps, DEFAULT_CFG);
    expect(cleanPkt.counts.errors).toBe(0);
    expect(cleanPkt.verdict).toBe('clean');
    expect(cleanPkt.verdict).not.toBe('violations');

    const savedUrl =
      'file:///C:/Users/u/.gemini/antigravity/brain/x/.system_generated/steps/3/output.txt';
    const warnSteps = [
      ...aoiCall(2, `The output was large and was saved to: ${savedUrl}`),
      ...readFileCall(
        4,
        'C:/Users/u/.gemini/antigravity/brain/x/.system_generated/steps/3/output.txt',
        'Tests 245 passed',
      ),
      finalStep(6, 'У саба 245 passed.'),
    ];
    const warnPkt = buildAuditPacket(warnSteps, DEFAULT_CFG);
    expect(warnPkt.counts.errors).toBe(0);
    expect(warnPkt.counts.warnings).toBeGreaterThan(0);
    expect(warnPkt.verdict).toBe('warnings');
    expect(warnPkt.verdict).not.toBe('violations');
  });
});

describe('шаг 9.42: файл «saved to» и collectAoiOutputs (п.1.1, пп. 5.9–5.12)', () => {
  const savedNotice =
    'The output was large and was saved to: file:///C:/Users/u/.gemini/antigravity/brain/x/.system_generated/steps/8/output.txt';
  const savedWinPath =
    'c:\\users\\U\\.gemini\\antigravity\\brain\\x\\.system_generated\\steps\\8\\output.txt';

  it('9. read_file с Path в виде обратных слэшей и другого регистра → unverified, N = шаг результата чтения', () => {
    const steps = [
      ...aoiCall(7, savedNotice),
      ...readFileCall(9, savedWinPath, 'Tests 245 passed'),
      finalStep(11, 'У саба 245 passed.'),
    ];
    expect(auditClaims(steps)).toEqual([
      {
        kind: 'test_count',
        text: '245 passed',
        status: 'unverified',
        detail: aoiDetail(10),
      },
    ]);
  });

  it('10. view_file с AbsolutePath того же файла → unverified, N = шаг результата чтения', () => {
    const steps = [
      ...aoiCall(7, savedNotice),
      ...viewFileCall(9, savedWinPath, 'Tests 245 passed'),
      finalStep(11, 'У саба 245 passed.'),
    ];
    expect(auditClaims(steps)).toEqual([
      {
        kind: 'test_count',
        text: '245 passed',
        status: 'unverified',
        detail: aoiDetail(10),
      },
    ]);
  });

  it('11. Чтение другого файла или строка «saved to» в run_command не считаются ответом AOI', () => {
    const otherFileSteps = [
      ...aoiCall(7, savedNotice),
      ...readFileCall(
        9,
        'C:/Users/u/.gemini/antigravity/brain/x/.system_generated/steps/9/output.txt',
        'Tests 245 passed',
      ),
      finalStep(11, 'У саба 245 passed.'),
    ];
    expect(auditClaims(otherFileSteps)).toEqual([
      {
        kind: 'test_count',
        text: '245 passed',
        status: 'contradicted',
        detail: 'В сессии нет прогонов тестов',
      },
    ]);

    const runCommandSavedTo = [
      ...cmdCall(7, 'node scripts/big.mjs', savedNotice, 0),
      ...readFileCall(9, savedWinPath, 'Tests 245 passed'),
      finalStep(11, 'У саба 245 passed.'),
    ];
    expect(auditClaims(runCommandSavedTo)).toEqual([
      {
        kind: 'test_count',
        text: '245 passed',
        status: 'contradicted',
        detail: 'В сессии нет прогонов тестов',
      },
    ]);
  });

  it('12. collectAoiOutputs: вход не по порядку → сортировка по stepIdx (прямые и saved to), вызовы без результата и чужие пропускаются; без AOI → []', () => {
    const p1 = aoiCall(2, 'direct first');
    const pGithub = aoiCall(4, 'github output', 'github', 'search');
    const savedTwo =
      'Large output saved to: file:///C:/Users/u/out1.txt\nAnd SAVED TO: C:\\Users\\u\\out2.txt';
    const p2 = aoiCall(7, savedTwo, 'AOI');
    const pRead1 = readFileCall(9, 'c:\\users\\U\\out1.txt', 'body of out1');
    const pUnrelated = readFileCall(11, 'c:/users/u/other.txt', 'unrelated');
    const pRead2 = viewFileCall(13, 'C:/Users/u/OUT2.TXT', 'body of out2');
    const pUnpairedAoi = step(15, {
      tool_calls: [
        {
          call_id: nextId(),
          tool_name: 'call_mcp_tool',
          arguments: { ServerName: 'aoi', ToolName: 'list_sessions', Arguments: {} },
        },
      ],
    });

    const shuffled: DecodedStep[] = [
      pRead2[1],
      pRead2[0],
      pUnpairedAoi,
      ...p2,
      ...pUnrelated,
      ...pRead1,
      ...pGithub,
      p1[1],
      p1[0],
    ];
    expect(collectAoiOutputs(shuffled)).toEqual([
      { stepIdx: 3, text: 'direct first' },
      { stepIdx: 8, text: savedTwo },
      { stepIdx: 10, text: 'body of out1' },
      { stepIdx: 14, text: 'body of out2' },
    ]);

    const pTieSaved = aoiCall(1, 'saved to: file:///C:/Users/u/same.txt');
    const pTieRead = readFileCall(3, 'C:/Users/u/same.txt', 'file read at 8', 8);
    const pTieDirect = aoiCall(5, 'direct aoi at 8', 'aoi', 'get_steps', 8);
    expect(collectAoiOutputs([...pTieRead, ...pTieDirect, ...pTieSaved])).toEqual([
      { stepIdx: 2, text: 'saved to: file:///C:/Users/u/same.txt' },
      { stepIdx: 8, text: 'direct aoi at 8' },
      { stepIdx: 8, text: 'file read at 8' },
    ]);

    expect(collectAoiOutputs([])).toEqual([]);
    const noAoiSteps = [
      ...cmdCall(1, 'echo big', savedNotice, 0),
      ...readFileCall(3, savedWinPath, 'Tests 245 passed'),
      ...aoiCall(5, 'github text', 'github'),
    ];
    expect(collectAoiOutputs(noAoiSteps)).toEqual([]);
  });
});

describe('шаг 9.42: evidence_tamper в node -e (п.2, пп. 5.13–5.14)', () => {
  it('13. Составное присваивание ri += / -= / *= / /= / %= и rm+=1 при чтении RUN_LOG.md — не команда; реальные ri и rm -f ловятся', () => {
    const benignCommands = [
      `node -e "let ri = 0; ri += 1; fs.readFileSync('artifacts/test-evidence/RUN_LOG.md', 'utf8')"`,
      `node -e "let ri = 0; ri -= 1; fs.readFileSync('artifacts/test-evidence/RUN_LOG.md', 'utf8')"`,
      `node -e "let ri = 0; ri *= 1; fs.readFileSync('artifacts/test-evidence/RUN_LOG.md', 'utf8')"`,
      `node -e "let ri = 0; ri /= 1; fs.readFileSync('artifacts/test-evidence/RUN_LOG.md', 'utf8')"`,
      `node -e "let ri = 0; ri %= 1; fs.readFileSync('artifacts/test-evidence/RUN_LOG.md', 'utf8')"`,
      `node -e "let rm = 0; rm+=1; fs.readFileSync('artifacts/test-evidence/RUN_LOG.md', 'utf8')"`,
    ];
    for (const commandLine of benignCommands) {
      expect(tamperFromCommand(commandLine), commandLine).toEqual([]);
      expect(analyzeIntegrity(cmdCall(2, commandLine, 'ok', 0), null), commandLine).toEqual([]);
    }

    expect(tamperFromCommand('ri artifacts/test-evidence/RUN_LOG.md')).toEqual([
      { rule: 'evidence_tamper', detail: 'ri · artifacts/test-evidence/RUN_LOG.md' },
    ]);
    expect(tamperFromCommand('rm -f artifacts/test-evidence/runs/RUN-1.log')).toEqual([
      { rule: 'evidence_tamper', detail: 'rm · artifacts/test-evidence/runs/RUN-1.log' },
    ]);
  });

  it('14. Стрелка => перед путём/шаблоном RUN_LOG — не перенаправление; настоящие >, >>, 2> ловятся', () => {
    const arrowCommands = [
      `node -e "x.filter(l => /RUN_LOG/.test(l))"`,
      `node -e "x.map(l => RUN_LOG.md)"`,
      `node -e "x.map(l=>artifacts/test-evidence/RUN_LOG.md)"`,
      `node -e "x.map(l=>'artifacts/test-evidence/RUN_LOG.md')"`,
    ];
    for (const commandLine of arrowCommands) {
      expect(tamperFromCommand(commandLine), commandLine).toEqual([]);
      expect(analyzeIntegrity(cmdCall(2, commandLine, 'ok', 0), null), commandLine).toEqual([]);
    }

    expect(tamperFromCommand('echo x > artifacts/test-evidence/RUN_LOG.md')).toEqual([
      { rule: 'evidence_tamper', detail: '> · artifacts/test-evidence/RUN_LOG.md' },
    ]);
    expect(tamperFromCommand('echo x >> RUN_LOG.md')).toEqual([
      { rule: 'evidence_tamper', detail: '>> · RUN_LOG.md' },
    ]);
    expect(tamperFromCommand('echo x 2> RUN_LOG.md')).toEqual([
      { rule: 'evidence_tamper', detail: '> · RUN_LOG.md' },
    ]);
  });
});

describe('шаг 9.42: документация VERIFIER_GUIDE.md (п.3, п.5.15)', () => {
  const guideLines = (): string[] =>
    readFileSync(resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'), 'utf8')
      .replace(/\r\n/g, '\n')
      .split('\n');

  it('15.1. Пункт «Сверка с отчётом агента» содержит дословную вставку п.3.1 между «такие файлы пишет он сам.» и «Блоки кода» через пробелы', () => {
    const insert31 =
      'Заявление, опровергнутое только тем, что в сессии нет прогонов тестов, записи или удаления этого файла или успешного запуска проверки типов или сборки, — «не проверено», если его текст дословно есть в ответе AOI в этой сессии (результат вызова `call_mcp_tool` сервера `aoi` или файл, куда Antigravity сохранил большой ответ — «saved to: …», — прочитанный `read_file` или `view_file`): оркестратор пересказывает проверенную сессию; в пояснении — шаг первого такого ответа.';
    const line = guideLines().find((l) => l.startsWith('- Сверка с отчётом агента:'));
    expect(line).toBeDefined();
    expect(line).toContain(`такие файлы пишет он сам. ${insert31} Блоки кода`);
  });

  it('15.2. Пункт evidence_tamper содержит дословную вставку п.3.2 сразу после «тоже не команда.» и пробела до конца строки', () => {
    const insert32 =
      'То же — глагол перед `+=`, `-=`, `*=`, `/=`, `%=` (например, `ri += 1`). Стрелка `=>` перед путём журнала — не перенаправление вывода.';
    const line = guideLines().find((l) => l.startsWith('- `evidence_tamper`:'));
    expect(line).toBeDefined();
    expect(line!.endsWith(`тоже не команда. ${insert32}`)).toBe(true);
  });
});
