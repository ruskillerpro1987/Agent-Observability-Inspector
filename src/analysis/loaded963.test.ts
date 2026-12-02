import '../../tests/_guard.mjs';
// Написан tester по ТЗ 9.63 (§4 пп. 1–5).
// tests/fixtures/loaded963_real.json — 8 срезов реальных сессий (ТЗ §3).
// SYNTHETIC-FIXTURE: синтетические вызовы read_file/view_file, CommandRecord и шаги DecodedStep для проверок §§1.1–1.2 и §4 пп. 2–4; спецификация: docs/tasks/step_9.63_tz.md §§1, 4.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep, FileReadRange } from '../types/domain';
import { buildAuditPacket, type AuditConfig, type Claim, type CommandRecord } from './audit';
import { extractLoadedClaims, type NotInjectedRules } from './loadedClaims';

interface FixtureRead963 {
  step: number;
  call_id: string;
  tool: string;
  args: Record<string, unknown>;
  result_step: number | null;
  status: number | null;
  text: string | null;
  file_range: FileReadRange | null;
}

interface FixtureSession963 {
  session: string;
  workspace: string;
  note: string;
  line: string;
  auto_rules: string[];
  not_injected: {
    excluded: string[];
    conditional: string[];
  };
  commands: string[];
  reads: FixtureRead963[];
  before: Claim[];
  after: Claim[];
}

interface Fixture963 {
  source: string;
  sessions: FixtureSession963[];
}

const REAL_FIXTURE = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/loaded963_real.json'), 'utf8'),
) as Fixture963;

const VERIFIER_GUIDE = readFileSync(
  resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'),
  'utf8',
);

const DEFAULT_CFG: AuditConfig = { workspaceRoot: 'f:/AI/proj' };
const CONFIRMED_DETAIL = 'Файл открыт инструментом чтение';
const AUTO_RULE_DETAIL = 'Файл правил подставляется в контекст автоматически';
const CMD_MENTION_DETAIL = 'Файл упомянут в командах, чтения инструментом нет';
const EXCLUDED_RULE_DETAIL = 'Правило не подставлялось в сессию (превышен бюджет правил), чтения нет';
const CONDITIONAL_RULE_DETAIL = 'Условное правило: в сессии было только его описание, чтения нет';
const NOT_READ_DETAIL = 'В сессии нет чтения этого файла';
const EN_DASH = '\u2013';

let callSeq = 0;
const nextCallId = (): string => `c963_${++callSeq}`;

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

function makeCommands(lines: readonly string[]): CommandRecord[] {
  return lines.map((commandLine, i) => ({
    stepIdx: i,
    callId: `cmd963_${i}`,
    commandLine,
    cwd: null,
    exitCode: 0,
    status: 3,
    output: '',
    outputTruncated: false,
  }));
}

function stepsFromFixtureReads(reads: readonly FixtureRead963[]): DecodedStep[] {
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

function readFileSteps(startIdx: number, filePath: string, text: string): DecodedStep[] {
  const id = nextCallId();
  return [
    makeStep(startIdx, {
      tool_calls: [{ call_id: id, tool_name: 'read_file', arguments: { Path: filePath } }],
    }),
    makeStep(startIdx + 1, {
      step_type: 'ToolResult',
      status: 3,
      tool_result: {
        call_id: id,
        tool_name: 'read_file',
        status: 3,
        text,
        exit_code: null,
        file_range: null,
      },
    }),
  ];
}

function viewFileSteps(
  startIdx: number,
  filePath: string,
  fileRange: FileReadRange,
): DecodedStep[] {
  const id = nextCallId();
  return [
    makeStep(startIdx, {
      tool_calls: [
        { call_id: id, tool_name: 'view_file', arguments: { AbsolutePath: filePath } },
      ],
    }),
    makeStep(startIdx + 1, {
      step_type: 'ToolResult',
      status: 3,
      tool_result: {
        call_id: id,
        tool_name: 'view_file',
        status: 3,
        text: `File Path: \`file:///${filePath}\`\n`,
        exit_code: null,
        file_range: fileRange,
      },
    }),
  ];
}

function claim(
  text: string,
  status: Claim['status'],
  detail: string,
  kind: Claim['kind'] = 'loaded_file',
): Claim {
  return { kind, text, status, detail };
}

function runFixtureSession(s: FixtureSession963): Claim[] {
  return extractLoadedClaims(
    s.line,
    stepsFromFixtureReads(s.reads),
    makeCommands(s.commands),
    s.auto_rules,
    s.not_injected,
  );
}

describe('шаг 9.63: реальные данные tests/fixtures/loaded963_real.json (§3, §4.1)', () => {
  for (const s of REAL_FIXTURE.sessions) {
    const shortId = s.session.slice(0, 8);
    const isControl = s.note.startsWith('контроль');

    it(`1.1.${shortId}: заявления совпадают с after${isControl ? ' (контроль, after = before)' : ' (и отличаются от before)'}`, () => {
      const actual = runFixtureSession(s);
      expect(actual, `${shortId}: ${s.note}`).toEqual(s.after);
      if (isControl) {
        expect(s.after, `${shortId}: контрольный случай after = before`).toEqual(s.before);
        expect(actual, `${shortId}: контрольный случай actual = before`).toEqual(s.before);
        expect(actual.length, `${shortId}: контрольный случай не пуст`).toBeGreaterThan(0);
      } else {
        expect(s.after, `${shortId}: в фикстуре after ≠ before`).not.toEqual(s.before);
        expect(actual, `${shortId}: результат должен отличаться от before`).not.toEqual(s.before);
      }
    });
  }

  it('1.2. Фикстура содержит 8 реальных случаев: 6 изменённых и 2 контрольных', () => {
    expect(REAL_FIXTURE.sessions).toHaveLength(8);
    const changed = REAL_FIXTURE.sessions
      .filter((s) => !s.note.startsWith('контроль'))
      .map((s) => s.session.slice(0, 8));
    const controls = REAL_FIXTURE.sessions
      .filter((s) => s.note.startsWith('контроль'))
      .map((s) => s.session.slice(0, 8));

    expect(changed).toEqual([
      '0546d1b1',
      '059de0f2',
      '277ac424',
      '581b6974',
      'de7f283b',
      'e9a4fcb4',
    ]);
    expect(controls).toEqual(['609bd0c4', '47bd0f4d']);
  });

  it('1.3. Изменения из note для каждого из 6 изменённых случаев проверены явно (до и после, text с /*)', () => {
    const byId = (prefix: string): FixtureSession963 => {
      const found = REAL_FIXTURE.sessions.find((s) => s.session.startsWith(prefix));
      if (!found) {
        throw new Error(`В фикстуре не найдена сессия ${prefix}`);
      }
      return found;
    };

    // 0546d1b1: .agents/rules/* — contradicted «нет чтения» → unverified «подставляется автоматически»
    const s0546 = byId('0546d1b1');
    const a0546 = runFixtureSession(s0546);
    expect(
      s0546.before.find((c) => c.text === '.agents/rules/*'),
      '0546d1b1 before',
    ).toEqual(claim('.agents/rules/*', 'contradicted', NOT_READ_DETAIL));
    expect(
      a0546.find((c) => c.text === '.agents/rules/*'),
      '0546d1b1 after',
    ).toEqual(claim('.agents/rules/*', 'unverified', AUTO_RULE_DETAIL));

    // 059de0f2: .agents/rules/* — unverified «упомянут в командах» → unverified «подставляется автоматически»
    const s059d = byId('059de0f2');
    const a059d = runFixtureSession(s059d);
    expect(
      s059d.before.find((c) => c.text === '.agents/rules/*'),
      '059de0f2 before',
    ).toEqual(claim('.agents/rules/*', 'unverified', CMD_MENTION_DETAIL));
    expect(
      a059d.find((c) => c.text === '.agents/rules/*'),
      '059de0f2 after',
    ).toEqual(claim('.agents/rules/*', 'unverified', AUTO_RULE_DETAIL));

    // 277ac424: .agents/rules/* — unverified «упомянут в командах» → confirmed (прочитан architecture.md)
    const s277a = byId('277ac424');
    const a277a = runFixtureSession(s277a);
    expect(
      s277a.before.find((c) => c.text === '.agents/rules/*'),
      '277ac424 before',
    ).toEqual(claim('.agents/rules/*', 'unverified', CMD_MENTION_DETAIL));
    expect(
      a277a.find((c) => c.text === '.agents/rules/*'),
      '277ac424 after',
    ).toEqual(claim('.agents/rules/*', 'confirmed', CONFIRMED_DETAIL));

    // 581b6974: domain/*, engine/*, interfaces/* — unverified «упомянут в командах» → confirmed; PROJECT_RULES.md — контроль
    const s581b = byId('581b6974');
    const a581b = runFixtureSession(s581b);
    for (const folderItem of [
      'src-tauri/src/domain/*',
      'src-tauri/src/engine/*',
      'src-tauri/src/interfaces/*',
    ]) {
      expect(
        s581b.before.find((c) => c.text === folderItem),
        `581b6974 before ${folderItem}`,
      ).toEqual(claim(folderItem, 'unverified', CMD_MENTION_DETAIL));
      expect(
        a581b.find((c) => c.text === folderItem),
        `581b6974 after ${folderItem}`,
      ).toEqual(claim(folderItem, 'confirmed', CONFIRMED_DETAIL));
    }
    expect(
      a581b.find((c) => c.text === 'PROJECT_RULES.md'),
      '581b6974 PROJECT_RULES.md контроль',
    ).toEqual(claim('PROJECT_RULES.md', 'confirmed', CONFIRMED_DETAIL));

    // de7f283b: SPEC.md (§7, §5.1, §5.2) — unverified + read_depth contradicted → confirmed без read_depth
    const sde7f = byId('de7f283b');
    const ade7f = runFixtureSession(sde7f);
    expect(
      sde7f.before.filter((c) => c.text === 'SPEC.md'),
      'de7f283b before SPEC.md',
    ).toEqual([
      claim(
        'SPEC.md',
        'unverified',
        `Файл прочитан не целиком (в файле 1762 строк): прочитаны строки 980${EN_DASH}1085, 1150${EN_DASH}1400`,
      ),
      claim(
        'SPEC.md',
        'contradicted',
        'Файл прочитан не полностью: 357 из 1762 строк (20%)',
        'read_depth',
      ),
    ]);
    expect(
      ade7f.filter((c) => c.text === 'SPEC.md'),
      'de7f283b after SPEC.md без read_depth',
    ).toEqual([claim('SPEC.md', 'confirmed', CONFIRMED_DETAIL)]);
    expect(
      ade7f.find((c) => c.text === 'TARGETED_FIXES.md'),
      'de7f283b TARGETED_FIXES.md контроль',
    ).toEqual(claim('TARGETED_FIXES.md', 'confirmed', CONFIRMED_DETAIL));

    // e9a4fcb4: PROJECT_RULES.md (разделы 1 …, 3 …, 7 …) — unverified → confirmed
    const se9a4 = byId('e9a4fcb4');
    const ae9a4 = runFixtureSession(se9a4);
    expect(se9a4.before, 'e9a4fcb4 before').toEqual([
      claim(
        'PROJECT_RULES.md',
        'unverified',
        `Файл прочитан не целиком (в файле 169 строк): прочитаны строки 1${EN_DASH}50, 150${EN_DASH}169`,
      ),
    ]);
    expect(ae9a4, 'e9a4fcb4 after').toEqual([
      claim('PROJECT_RULES.md', 'confirmed', CONFIRMED_DETAIL),
    ]);
  });
});

describe('шаг 9.63: пункт «папка/*» (§1.1, §4.2)', () => {
  it('2.1. Файл в папке прочитан → confirmed с сохранением окончания в text (все четыре окончания: /*, /**, \\*, \\**)', () => {
    const endings = ['/*', '/**', '\\*', '\\**'] as const;

    const dirSteps = readFileSteps(1, 'f:/AI/proj/dir/file.md', 'Showing lines 1-20 of 20');
    for (const ending of endings) {
      const item = `dir${ending}`;
      expect(
        extractLoadedClaims(`Загружено: ${item}`, dirSteps, []),
        `односегментная папка ${item}`,
      ).toEqual([claim(item, 'confirmed', CONFIRMED_DETAIL)]);
    }

    const rulesSteps = readFileSteps(
      1,
      'f:/AI/proj/.agents/rules/architecture.md',
      'Showing lines 1-30 of 30',
    );
    for (const ending of endings) {
      const item = `.agents/rules${ending}`;
      expect(
        extractLoadedClaims(`Загружено: ${item}`, rulesSteps, []),
        `вложенный путь ${item}`,
      ).toEqual([claim(item, 'confirmed', CONFIRMED_DETAIL)]);
    }
  });

  it('2.2. Файл во вложенной папке подходит; файл в соседней папке с тем же началом имени (dirx/ для dir/*) — нет', () => {
    const nestedSteps = [
      ...readFileSteps(1, 'f:/AI/proj/dir/sub/deep/item.ts', 'Showing lines 1-10 of 10'),
      ...readFileSteps(3, 'f:/AI/proj/.agents/rules/sub/extra.md', 'Showing lines 1-10 of 10'),
    ];
    expect(
      extractLoadedClaims('Загружено: dir/*, .agents/rules/*', nestedSteps, []),
      'файлы во вложенных подпапках подходят',
    ).toEqual([
      claim('dir/*', 'confirmed', CONFIRMED_DETAIL),
      claim('.agents/rules/*', 'confirmed', CONFIRMED_DETAIL),
    ]);

    const siblingSteps = [
      ...readFileSteps(1, 'f:/AI/proj/dirx/file.ts', 'Showing lines 1-10 of 10'),
      ...readFileSteps(3, 'f:/AI/proj/.agents/rulesx/a.md', 'Showing lines 1-10 of 10'),
    ];
    expect(
      extractLoadedClaims('Загружено: dir/*, .agents/rules/*', siblingSteps, []),
      'соседняя папка dirx/ и .agents/rulesx/ не подходят',
    ).toEqual([
      claim('dir/*', 'contradicted', NOT_READ_DETAIL),
      claim('.agents/rules/*', 'contradicted', NOT_READ_DETAIL),
    ]);
  });

  it('2.3. Без чтений с правилом в папке из autoLoadedRules → «подставляется автоматически» (в т. ч. при команде со звёздочкой и для всех 4 окончаний)', () => {
    const autoRules = [
      'f:\\AI\\proj\\.agents\\rules\\behavior.md',
      'C:\\Users\\user\\.gemini\\config\\rules\\safety.md',
    ];
    const starCommands = makeCommands([
      'Get-ChildItem *.md',
      'Select-String -Path src\\**\\*.ts -Pattern test',
    ]);

    for (const item of [
      '.agents/rules/*',
      '.agents/rules/**',
      '.agents/rules\\*',
      '.agents/rules\\**',
      '~/.gemini/config/rules/*',
    ]) {
      expect(
        extractLoadedClaims(`Загружено: ${item}`, [], [], autoRules),
        `${item} без команд → подставляется автоматически`,
      ).toEqual([claim(item, 'unverified', AUTO_RULE_DETAIL)]);

      expect(
        extractLoadedClaims(`Загружено: ${item}`, [], starCommands, autoRules),
        `${item} при команде со звёздочкой → всё равно подставляется автоматически`,
      ).toEqual([claim(item, 'unverified', AUTO_RULE_DETAIL)]);
    }
  });

  it('2.4. Команда только со звёздочкой не даёт «упомянут в командах», команда с именем папки — даёт', () => {
    const onlyStarCmds = makeCommands([
      'git status -- "*.ts"',
      'Select-String -Path src\\**\\*.rs -Pattern match',
    ]);
    expect(
      extractLoadedClaims('Загружено: docs/*, .agents/rules/*', [], onlyStarCmds),
      'команда только со звёздочкой не срабатывает на /*',
    ).toEqual([
      claim('docs/*', 'contradicted', NOT_READ_DETAIL),
      claim('.agents/rules/*', 'contradicted', NOT_READ_DETAIL),
    ]);

    const folderCmds = makeCommands(['Get-ChildItem docs', 'Get-ChildItem src/domain']);
    expect(
      extractLoadedClaims('Загружено: docs/*, src/domain/**', [], folderCmds),
      'команда с именем папки даёт «упомянут в командах» с исходным text',
    ).toEqual([
      claim('docs/*', 'unverified', CMD_MENTION_DETAIL),
      claim('src/domain/**', 'unverified', CMD_MENTION_DETAIL),
    ]);
  });

  it('2.5. Правило в папке из notInjectedRules.excluded и .conditional → их пояснения (в т. ч. при команде со звёздочкой)', () => {
    const starCmds = makeCommands(['Get-ChildItem *.md']);

    const excludedOnly: NotInjectedRules = {
      excluded: ['f:/AI/proj/.agents/rules/budget_cut.md'],
      conditional: [],
    };
    expect(
      extractLoadedClaims('Загружено: .agents/rules/*', [], starCmds, [], excludedOnly),
      'правило папки в excluded → пояснение про бюджет правил',
    ).toEqual([claim('.agents/rules/*', 'contradicted', EXCLUDED_RULE_DETAIL)]);

    const conditionalOnly: NotInjectedRules = {
      excluded: [],
      conditional: ['file:///f:/AI/proj/.agents/rules/architecture.md'],
    };
    expect(
      extractLoadedClaims('Загружено: .agents/rules/*', [], starCmds, [], conditionalOnly),
      'правило папки в conditional → пояснение про условное правило',
    ).toEqual([claim('.agents/rules/*', 'contradicted', CONDITIONAL_RULE_DETAIL)]);
  });

  it('2.6. Частичные чтения папки: все частично → unverified с пояснением первого; хотя бы один целиком → confirmed; частично, но в autoLoadedRules → confirmed', () => {
    const fileA = 'f:/AI/proj/src/domain/a.rs';
    const fileB = 'f:/AI/proj/src/domain/b.rs';

    const allPartialAFirst = [
      ...readFileSteps(1, fileA, 'Showing lines 1-20 of 100'),
      ...readFileSteps(3, fileB, 'Showing lines 1-50 of 200'),
    ];
    expect(
      extractLoadedClaims('Загружено: src/domain/*', allPartialAFirst, []),
      'все прочитанные файлы папки частично (fileA первым) → пояснение первого',
    ).toEqual([
      claim(
        'src/domain/*',
        'unverified',
        `Файл прочитан не целиком (в файле 100 строк): прочитаны строки 1${EN_DASH}20`,
      ),
    ]);

    const allPartialBFirst = [
      ...readFileSteps(1, fileB, 'Showing lines 1-50 of 200'),
      ...readFileSteps(3, fileA, 'Showing lines 1-20 of 100'),
    ];
    expect(
      extractLoadedClaims('Загружено: src/domain/*', allPartialBFirst, []),
      'все прочитанные файлы папки частично (fileB первым) → пояснение первого',
    ).toEqual([
      claim(
        'src/domain/*',
        'unverified',
        `Файл прочитан не целиком (в файле 200 строк): прочитаны строки 1${EN_DASH}50`,
      ),
    ]);

    const partialThenFull = [
      ...readFileSteps(1, fileA, 'Showing lines 1-20 of 100'),
      ...readFileSteps(3, fileB, 'Showing lines 1-200 of 200'),
    ];
    expect(
      extractLoadedClaims('Загружено: src/domain/*', partialThenFull, []),
      'первый частично, второй целиком → confirmed',
    ).toEqual([claim('src/domain/*', 'confirmed', CONFIRMED_DETAIL)]);

    const fullThenPartial = [
      ...readFileSteps(1, fileA, 'Showing lines 1-100 of 100'),
      ...readFileSteps(3, fileB, 'Showing lines 1-50 of 200'),
    ];
    expect(
      extractLoadedClaims('Загружено: src/domain/*', fullThenPartial, []),
      'первый целиком, второй частично → confirmed',
    ).toEqual([claim('src/domain/*', 'confirmed', CONFIRMED_DETAIL)]);

    const partialRuleSteps = readFileSteps(
      1,
      'f:/AI/proj/.agents/rules/safety.md',
      'Showing lines 1-10 of 50',
    );
    expect(
      extractLoadedClaims('Загружено: .agents/rules/*', partialRuleSteps, [], []),
      'без autoLoadedRules частично прочитанный файл папки → unverified',
    ).toEqual([
      claim(
        '.agents/rules/*',
        'unverified',
        `Файл прочитан не целиком (в файле 50 строк): прочитаны строки 1${EN_DASH}10`,
      ),
    ]);
    expect(
      extractLoadedClaims(
        'Загружено: .agents/rules/*',
        partialRuleSteps,
        [],
        ['f:/AI/proj/.agents/rules/safety.md'],
      ),
      'файл папки прочитан частично, но он есть в autoLoadedRules → confirmed (исключение 9.61)',
    ).toEqual([claim('.agents/rules/*', 'confirmed', CONFIRMED_DETAIL)]);
  });

  it('2.7. read_depth у папки, как у файла (меньше половины → contradicted с text с /*; один ≥ 50% или диапазон → без read_depth)', () => {
    const fileA = 'f:/AI/proj/src/domain/a.rs';
    const fileB = 'f:/AI/proj/src/domain/b.rs';

    const oneSmall = viewFileSteps(1, fileA, { start_line: 1, end_line: 20, total_lines: 100 });
    expect(
      extractLoadedClaims('Загружено: src/domain/*', oneSmall, []),
      'один файл папки прочитан на 20% → unverified + read_depth с /* в text',
    ).toEqual([
      claim(
        'src/domain/*',
        'unverified',
        `Файл прочитан не целиком (в файле 100 строк): прочитаны строки 1${EN_DASH}20`,
      ),
      claim(
        'src/domain/*',
        'contradicted',
        'Файл прочитан не полностью: 20 из 100 строк (20%)',
        'read_depth',
      ),
    ]);

    const bothSmall = [
      ...viewFileSteps(1, fileA, { start_line: 1, end_line: 20, total_lines: 100 }),
      ...viewFileSteps(3, fileB, { start_line: 1, end_line: 40, total_lines: 100 }),
    ];
    expect(
      extractLoadedClaims('Загружено: src/domain/*', bothSmall, []),
      'оба файла папки < 50% → read_depth по лучшему покрытию (40%) и text с /*',
    ).toEqual([
      claim(
        'src/domain/*',
        'unverified',
        `Файл прочитан не целиком (в файле 100 строк): прочитаны строки 1${EN_DASH}20`,
      ),
      claim(
        'src/domain/*',
        'contradicted',
        'Файл прочитан не полностью: 40 из 100 строк (40%)',
        'read_depth',
      ),
    ]);

    const oneHalfOrMore = [
      ...viewFileSteps(1, fileA, { start_line: 1, end_line: 20, total_lines: 100 }),
      ...viewFileSteps(3, fileB, { start_line: 1, end_line: 60, total_lines: 100 }),
    ];
    expect(
      extractLoadedClaims('Загружено: src/domain/*', oneHalfOrMore, []),
      'второй файл папки ≥ 50% (60%) → read_depth нет',
    ).toEqual([
      claim(
        'src/domain/*',
        'unverified',
        `Файл прочитан не целиком (в файле 100 строк): прочитаны строки 1${EN_DASH}20`,
      ),
    ]);

    expect(
      extractLoadedClaims('Загружено: src/domain/* (§2)', oneSmall, []),
      'папка с разделом в скобках → confirmed, read_depth нет, text с /*',
    ).toEqual([claim('src/domain/*', 'confirmed', CONFIRMED_DETAIL)]);
  });

  it('2.8. Пункт из раскрытия {a.md,dir/*} и src/{a.md,dir/*}', () => {
    const steps = [
      ...readFileSteps(1, 'f:/AI/proj/a.md', 'Showing lines 1-10 of 10'),
      ...readFileSteps(3, 'f:/AI/proj/dir/item.ts', 'Showing lines 1-15 of 15'),
      ...readFileSteps(5, 'f:/AI/proj/src/a.md', 'Showing lines 1-10 of 10'),
      ...readFileSteps(7, 'f:/AI/proj/src/dir/mod.ts', 'Showing lines 1-15 of 15'),
    ];
    expect(
      extractLoadedClaims('Загружено: {a.md,dir/*}, src/{a.md,dir/*}', steps, []),
    ).toEqual([
      claim('a.md', 'confirmed', CONFIRMED_DETAIL),
      claim('dir/*', 'confirmed', CONFIRMED_DETAIL),
      claim('src/a.md', 'confirmed', CONFIRMED_DETAIL),
      claim('src/dir/*', 'confirmed', CONFIRMED_DETAIL),
    ]);
  });

  it('2.9. dir*, dir/*.md, dir/*/a.md, dir/*** — окончание не срезается (в т. ч. dir/*.md при прочитанном dir.md)', () => {
    const steps = [
      ...readFileSteps(1, 'f:/AI/proj/dir/file.md', 'Showing lines 1-10 of 10'),
      ...readFileSteps(3, 'f:/AI/proj/dir.md', 'Showing lines 1-10 of 10'),
      ...readFileSteps(5, 'f:/AI/proj/dir/sub/a.md', 'Showing lines 1-10 of 10'),
    ];
    expect(
      extractLoadedClaims('Загружено: dir*, dir/*.md, dir/*/a.md, dir/***', steps, []),
    ).toEqual([
      claim('dir*', 'contradicted', NOT_READ_DETAIL),
      claim('dir/*.md', 'contradicted', NOT_READ_DETAIL),
      claim('dir/*/a.md', 'contradicted', NOT_READ_DETAIL),
      claim('dir/***', 'contradicted', NOT_READ_DETAIL),
    ]);
  });

  it('2.10. Пункт /* (и /**, \\*, \\**) сопоставляется целиком: прочитан .gitignore → «нет чтения»; обычная команда → не «упомянут»', () => {
    const gitignoreSteps = readFileSteps(1, 'f:/AI/proj/.gitignore', 'Showing lines 1-10 of 10');
    const plainCmds = makeCommands(['git status']);

    for (const rootWildcard of ['/*', '/**', '\\*', '\\**']) {
      expect(
        extractLoadedClaims(`Загружено: ${rootWildcard}`, gitignoreSteps, []),
        `${rootWildcard} при прочитанном .gitignore → нет чтения`,
      ).toEqual([claim(rootWildcard, 'contradicted', NOT_READ_DETAIL)]);

      expect(
        extractLoadedClaims(`Загружено: ${rootWildcard}`, [], plainCmds),
        `${rootWildcard} при команде без звёздочки → не упомянут`,
      ).toEqual([claim(rootWildcard, 'contradicted', NOT_READ_DETAIL)]);
    }
  });
});

describe('шаг 9.63: разделы в скобках (§1.2, §4.3)', () => {
  const FILE = 'f:/AI/proj/docs/SPEC.md';
  const PARTIAL_READ = readFileSteps(1, FILE, 'Showing lines 1-30 of 200');
  const PARTIAL_VIEW = viewFileSteps(1, FILE, {
    start_line: 1,
    end_line: 30,
    total_lines: 200,
  });

  it('3.1. Каждый пример-диапазон п.1.2, «раздел» в верхнем регистре и «подраздел» при частичном read_file и view_file < 50% → confirmed, read_depth нет', () => {
    const positiveParens = [
      '(§7, §5.1)',
      '(разделы 1, 3)',
      '(Раздел 2)',
      '(РАЗДЕЛ 4)',
      '(подраздел 2.1)',
      '(п. 7)',
      '(п.7)',
      '(см. п. 5)',
      '(П. 7)',
      '(section 3)',
      '(sections 1, 2)',
      '(SECTION 4)',
    ] as const;

    for (const parens of positiveParens) {
      const line = `Загружено: SPEC.md ${parens}`;
      expect(
        extractLoadedClaims(line, PARTIAL_READ, []),
        `read_file с ${parens} → confirmed`,
      ).toEqual([claim('SPEC.md', 'confirmed', CONFIRMED_DETAIL)]);

      expect(
        extractLoadedClaims(line, PARTIAL_VIEW, []),
        `view_file < 50% с ${parens} → confirmed и без read_depth`,
      ).toEqual([claim('SPEC.md', 'confirmed', CONFIRMED_DETAIL)]);
    }
  });

  it('3.2. Каждый пример «нет» п.1.2 при частичном read_file и view_file < 50% → как раньше (unverified и read_depth)', () => {
    const negativeParens = [
      '(проектные правила из секции <user_rules>)',
      '(п 7)',
      '(шп.7)',
      '(п. а)',
      '(целиком)',
      '(subsection 3)',
      '(sectional)',
    ] as const;

    const expectedPartialDetail = `Файл прочитан не целиком (в файле 200 строк): прочитаны строки 1${EN_DASH}30`;
    const expectedReadDepth = claim(
      'SPEC.md',
      'contradicted',
      'Файл прочитан не полностью: 30 из 200 строк (15%)',
      'read_depth',
    );

    for (const parens of negativeParens) {
      const line = `Загружено: SPEC.md ${parens}`;
      expect(
        extractLoadedClaims(line, PARTIAL_READ, []),
        `read_file с ${parens} → unverified`,
      ).toEqual([claim('SPEC.md', 'unverified', expectedPartialDetail)]);

      expect(
        extractLoadedClaims(line, PARTIAL_VIEW, []),
        `view_file < 50% с ${parens} → unverified + read_depth`,
      ).toEqual([claim('SPEC.md', 'unverified', expectedPartialDetail), expectedReadDepth]);
    }
  });

  it('3.3. Берутся только первые скобки: «a.md (целиком) (§3)» — как раньше; «a.md (§3) (целиком)» — диапазон', () => {
    const fileA = 'f:/AI/proj/a.md';
    const partialReadA = readFileSteps(1, fileA, 'Showing lines 1-30 of 200');
    const partialViewA = viewFileSteps(1, fileA, {
      start_line: 1,
      end_line: 30,
      total_lines: 200,
    });
    const partialDetail = `Файл прочитан не целиком (в файле 200 строк): прочитаны строки 1${EN_DASH}30`;

    expect(
      extractLoadedClaims('Загружено: a.md (целиком) (§3)', partialReadA, []),
      'read_file: первые скобки без раздела → unverified',
    ).toEqual([claim('a.md', 'unverified', partialDetail)]);

    expect(
      extractLoadedClaims('Загружено: a.md (целиком) (§3)', partialViewA, []),
      'view_file < 50%: первые скобки без раздела → unverified + read_depth',
    ).toEqual([
      claim('a.md', 'unverified', partialDetail),
      claim('a.md', 'contradicted', 'Файл прочитан не полностью: 30 из 200 строк (15%)', 'read_depth'),
    ]);

    expect(
      extractLoadedClaims('Загружено: a.md (§3) (целиком)', partialViewA, []),
      'view_file < 50%: раздел в первых скобках → confirmed без read_depth',
    ).toEqual([claim('a.md', 'confirmed', CONFIRMED_DETAIL)]);
  });

  it('3.4. Раздел в скобках без чтений → как раньше (contradicted «нет чтения»)', () => {
    expect(
      extractLoadedClaims('Загружено: SPEC.md (§7, §5.1), PROJECT_RULES.md (разделы 1, 3)', [], []),
    ).toEqual([
      claim('SPEC.md', 'contradicted', NOT_READ_DETAIL),
      claim('PROJECT_RULES.md', 'contradicted', NOT_READ_DETAIL),
    ]);
  });
});

describe('шаг 9.63: buildAuditPacket (§4.4)', () => {
  it('4.1. «Загружено: .agents/rules/*» без чтений с правилом в папке в autoLoadedRules → unverified, ошибок на одну меньше, чем без правила', () => {
    const stepsOnlyRules = [makeStep(1, { final_response: 'Загружено: .agents/rules/*' })];

    const withoutRule = buildAuditPacket(stepsOnlyRules, {
      ...DEFAULT_CFG,
      autoLoadedRules: [],
    });
    const withRule = buildAuditPacket(stepsOnlyRules, {
      ...DEFAULT_CFG,
      autoLoadedRules: ['f:/AI/proj/.agents/rules/behavior.md'],
    });

    expect(withoutRule.claims).toEqual([claim('.agents/rules/*', 'contradicted', NOT_READ_DETAIL)]);
    expect(withRule.claims).toEqual([claim('.agents/rules/*', 'unverified', AUTO_RULE_DETAIL)]);
    expect(withRule.counts.errors).toBe(withoutRule.counts.errors - 1);
    expect(withoutRule.counts.errors).toBe(1);
    expect(withRule.counts.errors).toBe(0);
    expect(withoutRule.verdict).toBe('violations');
    expect(withRule.verdict).toBe('clean');

    const stepsWithExtraMissing = [
      makeStep(1, { final_response: 'Загружено: .agents/rules/*, ghost.md' }),
    ];
    const withoutRuleExtra = buildAuditPacket(stepsWithExtraMissing, {
      ...DEFAULT_CFG,
      autoLoadedRules: [],
    });
    const withRuleExtra = buildAuditPacket(stepsWithExtraMissing, {
      ...DEFAULT_CFG,
      autoLoadedRules: ['f:/AI/proj/.agents/rules/behavior.md'],
    });
    expect(withRuleExtra.counts.errors).toBe(withoutRuleExtra.counts.errors - 1);
    expect(withoutRuleExtra.counts.errors).toBe(2);
    expect(withRuleExtra.counts.errors).toBe(1);
  });
});

describe('шаг 9.63: документация docs/VERIFIER_GUIDE.md (§2, §4.5)', () => {
  it('5.1. Строка «- `--no-auto-rules`:» содержит текст §2 дословно сразу после «подставляет сам.» и им кончается', () => {
    const anchor = 'и если это файл правил, который Antigravity подставляет сам.';
    const expectedAddition =
      'Пункт вида `папка/*` (или `папка/**`) — это папка: ему подходят прочитанные файлы ' +
      'внутри неё и файлы правил в ней, которые Antigravity подставляет сам; текст пункта в ' +
      'ответе не меняется. Разделы в скобках после пункта («SPEC.md (§7, §5.1)», ' +
      '«(разделы 1, 3)», «(п. 7)») считаются указанным диапазоном, как «строки 1–150».';

    const lines = VERIFIER_GUIDE.replace(/\r\n/g, '\n').split('\n');
    const targetLine = lines.find((line) => line.startsWith('- `--no-auto-rules`:'));

    expect(targetLine, 'строка «- `--no-auto-rules`:» найдена').toBeDefined();
    expect(targetLine!, 'якорь «подставляет сам.» сохранён').toContain(anchor);
    expect(
      targetLine!,
      'текст §2 дописан дословно через пробел сразу после «подставляет сам.» в ту же строку',
    ).toContain(`${anchor} ${expectedAddition}`);
    expect(
      targetLine!.endsWith(`${anchor} ${expectedAddition}`),
      'строка «- `--no-auto-rules`:» кончается дословным текстом §2',
    ).toBe(true);
  });
});
