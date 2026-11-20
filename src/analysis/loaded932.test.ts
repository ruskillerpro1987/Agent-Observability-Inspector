// Написан tester по ТЗ 9.32 (п.5).
// tests/fixtures/loaded932_real.json — строки «Загружено:» реальных сессий и файлы правил с диска (шаг 9.32).
// SYNTHETIC-FIXTURE: виртуальный RuleReader, синтетические правила, шаги и CLI-входы (пп. 4–9), спецификация: docs/tasks/step_9.32_tz.md п.5.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import type { Claim } from './audit';
import { parseCliArgs, runAuditCli, type CliArgs } from './auditCli';
import { autoLoadedRulePaths, type RuleReader } from './autoRules';
import { extractLoadedClaims, parseLoadedItems } from './loadedClaims';

interface RealLoadedSession {
  session: string;
  workspace: string;
  line: string;
  files: string[];
  always_on: string[];
  auto_rules: string[];
  expected: [string, Claim['status']][];
}

interface RealLoadedFixture {
  source: string;
  sessions: RealLoadedSession[];
}

const HOME_DIR = 'C:/Users/Admin';
const AUTO_RULE_DETAIL = 'Файл правил подставляется в контекст автоматически';
const ALWAYS_ON_TEXT = '---\ntrigger: always_on\n---\n';
const MODEL_DECISION_TEXT = '---\ntrigger: model_decision\n---\n';
const ROOT_RULE_TEXT = '# rules\n';

const realFixture = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/loaded932_real.json'), 'utf8'),
) as RealLoadedFixture;

function normLookup(p: string): string {
  return p.replace(/\\/g, '/').replace(/\/+$/, '').toLowerCase();
}

function makeReader(
  files: Record<string, string>,
  homeDir: string | null = null,
): RuleReader {
  const entries = Object.entries(files).map(([rawPath, text]) => {
    const slash = rawPath.replace(/\\/g, '/');
    const idx = slash.lastIndexOf('/');
    const dir = idx === -1 ? '' : slash.slice(0, idx);
    const name = idx === -1 ? slash : slash.slice(idx + 1);
    return { normFile: normLookup(slash), normDir: normLookup(dir), name, text };
  });

  return {
    homeDir,
    listDir(dirPath: string): string[] | null {
      const target = normLookup(dirPath);
      const names = entries.filter((e) => e.normDir === target).map((e) => e.name);
      return names.length > 0 ? names : null;
    },
    readText(filePath: string): string | null {
      const target = normLookup(filePath);
      const hit = entries.find((e) => e.normFile === target);
      return hit ? hit.text : null;
    },
  };
}

function makeSessionReader(session: RealLoadedSession): RuleReader {
  const alwaysOnSet = new Set(session.always_on.map(normLookup));
  const rootGemini = normLookup(`${session.workspace}/GEMINI.md`);
  const rootAgents = normLookup(`${session.workspace}/AGENTS.md`);
  const files: Record<string, string> = {};

  for (const filePath of session.files) {
    const key = normLookup(filePath);
    if (alwaysOnSet.has(key)) {
      files[filePath] = ALWAYS_ON_TEXT;
    } else if (key === rootGemini || key === rootAgents) {
      files[filePath] = ROOT_RULE_TEXT;
    } else {
      files[filePath] = MODEL_DECISION_TEXT;
    }
  }

  return makeReader(files, HOME_DIR);
}

function okArgs(argv: readonly string[]): CliArgs {
  const parsed = parseCliArgs(argv);
  if (parsed.kind !== 'ok') {
    throw new Error(`Ожидалось ok, получено ${JSON.stringify(parsed)}`);
  }
  return parsed.args;
}

describe('шаг 9.32: реальные данные loaded932_real.json (п.5.1–5.3)', () => {
  it('1. 9 реальных сессий: autoLoadedRulePaths и extractLoadedClaims совпадают с auto_rules и expected', () => {
    expect(realFixture.sessions).toHaveLength(9);
    for (const session of realFixture.sessions) {
      const reader = makeSessionReader(session);
      expect(autoLoadedRulePaths(session.workspace, reader), session.session).toEqual(
        session.auto_rules,
      );
      const loadedPairs = extractLoadedClaims(session.line, [], [], session.auto_rules)
        .filter((c) => c.kind === 'loaded_file')
        .map((c) => [c.text, c.status]);
      expect(loadedPairs, session.session).toEqual(session.expected);
    }
  });

  it('2. в 9 реальных сессиях все 15 заявлений AGENTS.md, GEMINI.md, user_global имеют статус unverified и detail автоправила', () => {
    const targets = new Set(['AGENTS.md', 'GEMINI.md', 'user_global']);
    const claims = realFixture.sessions.flatMap((session) =>
      extractLoadedClaims(session.line, [], [], session.auto_rules).filter(
        (c) => c.kind === 'loaded_file' && targets.has(c.text),
      ),
    );
    expect(claims).toHaveLength(15);
    for (const claim of claims) {
      expect(claim.status).toBe('unverified');
      expect(claim.detail).toBe(AUTO_RULE_DETAIL);
    }
  });

  it('3. с пустым списком автоправил (как --no-auto-rules) те же пункты имеют статус contradicted', () => {
    const targets = new Set(['AGENTS.md', 'GEMINI.md', 'user_global']);
    const claims = realFixture.sessions.flatMap((session) =>
      extractLoadedClaims(session.line, [], [], []).filter(
        (c) => c.kind === 'loaded_file' && targets.has(c.text),
      ),
    );
    expect(claims.length).toBeGreaterThan(0);
    for (const claim of claims) {
      expect(claim.status).toBe('contradicted');
    }
  });
});

describe('шаг 9.32: синтетика autoLoadedRulePaths и loadedClaims (п.5.4–5.8)', () => {
  it('4. порядок autoLoadedRulePaths: .agents/rules → .agent/rules → GEMINI.md → AGENTS.md → ~/.gemini/config/rules → ~/.gemini/GEMINI.md', () => {
    const reader = makeReader(
      {
        'f:/W/.agents/rules/a.md': ALWAYS_ON_TEXT,
        'f:/W/.agent/rules/b.md': ALWAYS_ON_TEXT,
        'f:/W/AGENTS.md': MODEL_DECISION_TEXT,
        'f:/W/GEMINI.md': '# workspace gemini without frontmatter\n',
        [`${HOME_DIR}/.gemini/config/rules/h.md`]: ALWAYS_ON_TEXT,
        [`${HOME_DIR}/.gemini/GEMINI.md`]: '# global gemini\n',
      },
      HOME_DIR,
    );

    expect(autoLoadedRulePaths('f:/W', reader)).toEqual([
      'f:/W/.agents/rules/a.md',
      'f:/W/.agent/rules/b.md',
      'f:/W/GEMINI.md',
      'f:/W/AGENTS.md',
      `${HOME_DIR}/.gemini/config/rules/h.md`,
      `${HOME_DIR}/.gemini/GEMINI.md`,
    ]);
  });

  it('5. отсутствие файла, концевые слэши корня, пустой корень, AGENTS.md только в подпапке и README.md в корне', () => {
    const emptyReader = makeReader({}, null);
    expect(autoLoadedRulePaths('f:/W', emptyReader)).toEqual([]);

    const bothRootReader = makeReader(
      {
        'f:/W/AGENTS.md': ROOT_RULE_TEXT,
        'f:/W/GEMINI.md': ROOT_RULE_TEXT,
      },
      null,
    );
    expect(autoLoadedRulePaths('f:/W\\', bothRootReader)).toEqual([
      'f:/W/GEMINI.md',
      'f:/W/AGENTS.md',
    ]);
    expect(autoLoadedRulePaths('f:/W/', bothRootReader)).toEqual([
      'f:/W/GEMINI.md',
      'f:/W/AGENTS.md',
    ]);

    const onlyAgentsReader = makeReader({ 'f:/W/AGENTS.md': ROOT_RULE_TEXT }, null);
    expect(autoLoadedRulePaths('f:/W\\', onlyAgentsReader)).toEqual(['f:/W/AGENTS.md']);
    expect(autoLoadedRulePaths('f:/W/', onlyAgentsReader)).toEqual(['f:/W/AGENTS.md']);

    const blankRootFiles = {
      'f:/W/AGENTS.md': ROOT_RULE_TEXT,
      'f:/W/GEMINI.md': ROOT_RULE_TEXT,
      'AGENTS.md': ROOT_RULE_TEXT,
      'GEMINI.md': ROOT_RULE_TEXT,
      '/AGENTS.md': ROOT_RULE_TEXT,
      '/GEMINI.md': ROOT_RULE_TEXT,
      [`${HOME_DIR}/.gemini/GEMINI.md`]: ROOT_RULE_TEXT,
    };
    expect(autoLoadedRulePaths('  ', makeReader(blankRootFiles, null))).toEqual([]);
    expect(autoLoadedRulePaths('  ', makeReader(blankRootFiles, HOME_DIR))).toEqual([
      `${HOME_DIR}/.gemini/GEMINI.md`,
    ]);

    const subdirReader = makeReader(
      {
        'f:/W/sub/AGENTS.md': ROOT_RULE_TEXT,
        'f:/W/README.md': ROOT_RULE_TEXT,
      },
      null,
    );
    expect(autoLoadedRulePaths('f:/W', subdirReader)).toEqual([]);
  });

  it('6. parseLoadedItems: снимает обёртку RULE[имя] только с пункта целиком в любом регистре', () => {
    const items = parseLoadedItems(
      'Загружено: RULE[GEMINI.md], `rule[a.md]`, RULE[user_global], RULES[x.md], RULE[], RULE[c.md]x, pre-RULE[b.md]',
    );
    expect(items.map((item) => item.text)).toEqual([
      'GEMINI.md',
      'a.md',
      'user_global',
      'RULES[x.md]',
      'RULE[]',
      'RULE[c.md]x',
      'pre-RULE[b.md]',
    ]);

    const boundaryItems = parseLoadedItems('Загружено: RULE[d.md]., RULE[a]RULE[b]');
    expect(boundaryItems.map((item) => item.text)).toEqual(['d.md', 'RULE[a]RULE[b]']);
  });

  it('7. RULE[x.md] при чтении f:/W/docs/x.md через view_file — confirmed с текстом x.md', () => {
    const steps: DecodedStep[] = [
      {
        idx: 1,
        step_type: 'ModelTurn',
        status: 3,
        user_prompt: null,
        thoughts: null,
        final_response: null,
        tool_calls: [
          {
            call_id: 'v1',
            tool_name: 'view_file',
            arguments: { AbsolutePath: 'f:/W/docs/x.md' },
          },
        ],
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
          text: 'ok',
          exit_code: null,
          file_range: { start_line: 1, end_line: 10, total_lines: 10 },
        },
      },
    ];

    expect(extractLoadedClaims('Загружено: RULE[x.md]', steps, [])).toEqual([
      {
        kind: 'loaded_file',
        text: 'x.md',
        status: 'confirmed',
        detail: 'Файл открыт инструментом чтение',
      },
    ]);
  });

  it('8. user_global: сверяется только с домашним /.gemini/gemini.md в любом регистре и со слэшами', () => {
    expect(
      extractLoadedClaims('Загружено: user_global', [], [], ['C:/Users/Admin/.gemini/GEMINI.md']),
    ).toEqual([
      {
        kind: 'loaded_file',
        text: 'user_global',
        status: 'unverified',
        detail: AUTO_RULE_DETAIL,
      },
    ]);

    expect(
      extractLoadedClaims('Загружено: USER_GLOBAL', [], [], [
        'C:\\Users\\Admin\\.gemini\\GEMINI.md',
      ]),
    ).toEqual([
      {
        kind: 'loaded_file',
        text: 'USER_GLOBAL',
        status: 'unverified',
        detail: AUTO_RULE_DETAIL,
      },
    ]);

    expect(
      extractLoadedClaims('Загружено: user_global', [], [], [
        'f:/W/GEMINI.md',
        'f:/W/.agents/rules/a.md',
      ]),
    ).toEqual([
      {
        kind: 'loaded_file',
        text: 'user_global',
        status: 'contradicted',
        detail: 'В сессии нет чтения этого файла',
      },
    ]);

    expect(
      extractLoadedClaims('Загружено: user_global.md, my_user_global', [], [], [
        'C:/Users/Admin/.gemini/GEMINI.md',
      ]),
    ).toEqual([
      {
        kind: 'loaded_file',
        text: 'user_global.md',
        status: 'contradicted',
        detail: 'В сессии нет чтения этого файла',
      },
      {
        kind: 'loaded_file',
        text: 'my_user_global',
        status: 'contradicted',
        detail: 'В сессии нет чтения этого файла',
      },
    ]);
  });
});

describe('шаг 9.32: CLI и документация (п.5.9–5.10)', () => {
  it('9. runAuditCli с ruleReader и --no-auto-rules для AGENTS.md, RULE[GEMINI.md], user_global', () => {
    const steps: DecodedStep[] = [
      {
        idx: 1,
        step_type: 'ModelTurn',
        status: 3,
        user_prompt: null,
        thoughts: null,
        final_response: 'Готово.\n\nЗагружено: AGENTS.md, RULE[GEMINI.md], user_global',
        tool_calls: [],
        tool_result: null,
      },
    ];
    const reader = makeReader(
      {
        'f:/W/AGENTS.md': ROOT_RULE_TEXT,
        'f:/W/GEMINI.md': ROOT_RULE_TEXT,
        [`${HOME_DIR}/.gemini/GEMINI.md`]: ROOT_RULE_TEXT,
      },
      HOME_DIR,
    );

    const active = runAuditCli({
      steps,
      sessionId: null,
      args: okArgs(['x.db', '--format', 'json', '--root', 'f:/W']),
      requireFileText: null,
      promptText: null,
      ruleReader: reader,
    });
    expect(active.stderr).toBe('');
    const jsonActive = JSON.parse(active.stdout) as { claims: Claim[] };
    expect(jsonActive.claims.filter((c) => c.kind === 'loaded_file')).toEqual([
      {
        kind: 'loaded_file',
        text: 'AGENTS.md',
        status: 'unverified',
        detail: AUTO_RULE_DETAIL,
      },
      {
        kind: 'loaded_file',
        text: 'GEMINI.md',
        status: 'unverified',
        detail: AUTO_RULE_DETAIL,
      },
      {
        kind: 'loaded_file',
        text: 'user_global',
        status: 'unverified',
        detail: AUTO_RULE_DETAIL,
      },
    ]);

    const disabled = runAuditCli({
      steps,
      sessionId: null,
      args: okArgs(['x.db', '--format', 'json', '--root', 'f:/W', '--no-auto-rules']),
      requireFileText: null,
      promptText: null,
      ruleReader: reader,
    });
    expect(disabled.stderr).toBe('');
    const jsonDisabled = JSON.parse(disabled.stdout) as { claims: Claim[] };
    expect(
      jsonDisabled.claims
        .filter((c) => c.kind === 'loaded_file')
        .map((c) => [c.text, c.status]),
    ).toEqual([
      ['AGENTS.md', 'contradicted'],
      ['GEMINI.md', 'contradicted'],
      ['user_global', 'contradicted'],
    ]);
  });

  it('10. docs/VERIFIER_GUIDE.md описывает GEMINI.md, AGENTS.md, RULE[...] и user_global', () => {
    const guide = readFileSync(resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'), 'utf8');
    expect(guide).toContain(
      '`GEMINI.md` и `AGENTS.md` в корне проекта (всегда, без frontmatter)',
    );
    expect(guide).toContain(
      'Пункт `RULE[имя]` разбирается как `имя`; `user_global` — глобальные правила `~/.gemini/GEMINI.md`.',
    );
  });
});
