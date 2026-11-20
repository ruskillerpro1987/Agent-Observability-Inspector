// Написан tester по ТЗ 9.33 (п.4).
// tests/fixtures/loaded933_real.json — строки «Загружено:» и чтения реальных сессий (ТЗ п.3).
// SYNTHETIC-FIXTURE: синтетические пути, шаги чтения, RuleReader и CLI-входы (пп. 4–9), спецификация: docs/tasks/step_9.33_tz.md п.4.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep, StepType } from '../types/domain';
import type { Claim } from './audit';
import { parseCliArgs, runAuditCli, type CliArgs } from './auditCli';
import type { RuleReader } from './autoRules';
import { extractLoadedClaims, matchFile, parseLoadedItems } from './loadedClaims';

interface RealLoadedSession {
  session: string;
  workspace: string;
  line: string;
  reads: string[];
  auto_rules: string[];
  expected: [string, Claim['status']][];
}

interface RealLoadedFixture {
  source: string;
  sessions: RealLoadedSession[];
}

const realFixture = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/loaded933_real.json'), 'utf8'),
) as RealLoadedFixture;

function makeReadSteps(paths: readonly string[]): DecodedStep[] {
  return paths.map((absPath, i) => ({
    idx: i + 1,
    step_type: 'ToolCall' as unknown as StepType,
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: null,
    tool_calls: [
      {
        call_id: `r${i + 1}`,
        tool_name: 'view_file',
        arguments: { AbsolutePath: absPath },
      },
    ],
    tool_result: null,
  }));
}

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

function okArgs(argv: readonly string[]): CliArgs {
  const parsed = parseCliArgs(argv);
  if (parsed.kind !== 'ok') {
    throw new Error(`Ожидалось ok, получено ${JSON.stringify(parsed)}`);
  }
  return parsed.args;
}

describe('шаг 9.33: реальные данные loaded933_real.json (п.4.1–4.3)', () => {
  it('1. 7 реальных сессий: заявления loaded_file из extractLoadedClaims совпадают с expected', () => {
    expect(realFixture.sessions).toHaveLength(7);
    for (const session of realFixture.sessions) {
      const steps = makeReadSteps(session.reads);
      const loadedPairs = extractLoadedClaims(session.line, steps, [], session.auto_rules)
        .filter((c) => c.kind === 'loaded_file')
        .map((c) => [c.text, c.status]);
      expect(loadedPairs, session.session).toEqual(session.expected);
    }
  });

  it('2. в 7 реальных сессиях пункты с ~/: ровно 9 (8 confirmed, 1 unverified safety.md, 0 contradicted)', () => {
    const tildeClaims = realFixture.sessions.flatMap((session) =>
      extractLoadedClaims(
        session.line,
        makeReadSteps(session.reads),
        [],
        session.auto_rules,
      ).filter((c) => c.kind === 'loaded_file' && c.text.startsWith('~/')),
    );
    expect(tildeClaims).toHaveLength(9);
    expect(tildeClaims.filter((c) => c.status === 'confirmed')).toHaveLength(8);
    const unverified = tildeClaims.filter((c) => c.status === 'unverified');
    expect(unverified).toHaveLength(1);
    expect(unverified[0].text).toBe('~/.gemini/config/rules/safety.md');
    expect(tildeClaims.filter((c) => c.status === 'contradicted')).toHaveLength(0);
  });

  it('3. parseLoadedItems(line): у a272e8dd… — 17 пунктов, у 581b6974… — 20; ни в одном пункте 7 строк нет {', () => {
    const sA272 = realFixture.sessions.find((s) => s.session.startsWith('a272e8dd'));
    const s581b = realFixture.sessions.find((s) => s.session.startsWith('581b6974'));
    expect(sA272).toBeDefined();
    expect(s581b).toBeDefined();
    expect(parseLoadedItems(sA272!.line)).toHaveLength(17);
    expect(parseLoadedItems(s581b!.line)).toHaveLength(20);

    for (const session of realFixture.sessions) {
      const items = parseLoadedItems(session.line);
      expect(items.length, session.session).toBeGreaterThan(0);
      for (const item of items) {
        expect(item.text, session.session).not.toContain('{');
      }
    }
  });
});

describe('шаг 9.33: синтетика matchFile, ~/ и раскрытие {a,b} (п.4.4–4.7)', () => {
  it('4. matchFile с ~/ и ~\\ в начале пункта: совпадения и отказы', () => {
    expect(matchFile('~/.gemini/x.md', 'c:/users/admin/.gemini/x.md')).toBe(true);
    expect(matchFile('~\\.gemini\\x.md', 'c:/users/admin/.gemini/x.md')).toBe(true);
    expect(matchFile('~/.Gemini/X.md', 'd:/users/bob/.gemini/x.md')).toBe(true);
    expect(matchFile('~/.gemini/config', 'c:/users/admin/.gemini/config/skills/a.md')).toBe(
      true,
    );

    expect(matchFile('~/.gemini/x.md', 'f:/ai/w/.gemini/x.md')).toBe(false);
    expect(matchFile('~/.gemini/x.md', 'c:/users/admin/sub/.gemini/x.md')).toBe(false);
    expect(matchFile('~/.gemini/x.md', 'c:/users/admin/.gemini/x.mdx')).toBe(false);
    expect(matchFile('~/.gemini/config', 'c:/users/admin/.gemini/configs/a.md')).toBe(
      false,
    );
    expect(matchFile('~/x.md', 'c:/users/x.md')).toBe(false);
    expect(matchFile('~/', 'c:/users/admin/a.md')).toBe(false);
  });

  it('5. сверка ~/: чтение в домашней папке confirmed, автоправило unverified, путь не из домашней папки contradicted', () => {
    expect(
      extractLoadedClaims(
        'Загружено: ~/.gemini/config/skills/a/SKILL.md',
        makeReadSteps(['C:\\Users\\Admin\\.gemini\\config\\skills\\a\\SKILL.md']),
        [],
      ),
    ).toEqual([
      {
        kind: 'loaded_file',
        text: '~/.gemini/config/skills/a/SKILL.md',
        status: 'confirmed',
        detail: 'Файл открыт инструментом чтение',
      },
    ]);

    expect(
      extractLoadedClaims(
        'Загружено: ~/.gemini/GEMINI.md',
        [],
        [],
        ['C:/Users/Admin/.gemini/GEMINI.md'],
      ),
    ).toEqual([
      {
        kind: 'loaded_file',
        text: '~/.gemini/GEMINI.md',
        status: 'unverified',
        detail: 'Файл правил подставляется в контекст автоматически',
      },
    ]);

    expect(
      extractLoadedClaims(
        'Загружено: ~/.gemini/GEMINI.md',
        makeReadSteps(['f:/W/.gemini/GEMINI.md']),
        [],
        ['f:/W/GEMINI.md'],
      ),
    ).toEqual([
      {
        kind: 'loaded_file',
        text: '~/.gemini/GEMINI.md',
        status: 'contradicted',
        detail: 'В сессии нет чтения этого файла',
      },
    ]);
  });

  it('6. parseLoadedItems: раскрытие одной пары {...} с запятой, дедупликация, диапазон и raw', () => {
    expect(
      parseLoadedItems(
        'Загружено: a/{b,c}.md, `{x,y}`, p/{q}.md, {m,}.n, a{b,c}d{e,f}, {a,{b,c}}, {,}, r/{s,t}/u.md',
      ).map((item) => item.text),
    ).toEqual([
      'a/b.md',
      'a/c.md',
      'x',
      'y',
      'p/{q}.md',
      'm.n',
      'a{b,c}d{e,f}',
      '{a,{b,c}}',
      '{,}',
      'r/s/u.md',
      'r/t/u.md',
    ]);

    expect(
      parseLoadedItems('Загружено: a.md, {A,b}.md, {b,b}.md').map((item) => item.text),
    ).toEqual(['a.md', 'b.md']);

    const rangeItems = parseLoadedItems('Загружено: s/{a,b}.md (строки 1-5)');
    expect(rangeItems).toHaveLength(2);
    expect(rangeItems.map((item) => item.text)).toEqual(['s/a.md', 's/b.md']);
    for (const item of rangeItems) {
      expect(item.hasExplicitRange).toBe(true);
      expect(item.explicitRange).toBe(true);
      expect(item.raw).toBe('s/{a,b}.md (строки 1-5)');
    }
  });

  it('7. сверка раскрытых пунктов src/{a,b}.ts и .agents/rules/{r,s}.md', () => {
    expect(
      extractLoadedClaims(
        'Загружено: src/{a,b}.ts, .agents/rules/{r,s}.md',
        makeReadSteps(['f:/W/src/a.ts']),
        [],
        ['f:/W/.agents/rules/r.md'],
      ),
    ).toEqual([
      {
        kind: 'loaded_file',
        text: 'src/a.ts',
        status: 'confirmed',
        detail: 'Файл открыт инструментом чтение',
      },
      {
        kind: 'loaded_file',
        text: 'src/b.ts',
        status: 'contradicted',
        detail: 'В сессии нет чтения этого файла',
      },
      {
        kind: 'loaded_file',
        text: '.agents/rules/r.md',
        status: 'unverified',
        detail: 'Файл правил подставляется в контекст автоматически',
      },
      {
        kind: 'loaded_file',
        text: '.agents/rules/s.md',
        status: 'contradicted',
        detail: 'В сессии нет чтения этого файла',
      },
    ]);
  });
});

describe('шаг 9.33: CLI и документация (п.4.8–4.9)', () => {
  it('8. runAuditCli с ~/ и {a,b}: заявления loaded_file в JSON', () => {
    const steps: DecodedStep[] = [
      ...makeReadSteps([
        'C:/Users/Admin/.gemini/config/skills/x/SKILL.md',
        'f:/W/src/a.ts',
      ]),
      {
        idx: 3,
        step_type: 'ModelTurn',
        status: 3,
        user_prompt: null,
        thoughts: null,
        final_response:
          'Готово.\n\nЗагружено: ~/.gemini/config/skills/x/SKILL.md, src/{a,b}.ts',
        tool_calls: [],
        tool_result: null,
      },
    ];

    const res = runAuditCli({
      steps,
      sessionId: null,
      args: okArgs(['x.db', '--format', 'json', '--root', 'f:/W']),
      requireFileText: null,
      promptText: null,
      ruleReader: makeReader({}),
    });
    expect(res.stderr).toBe('');
    const json = JSON.parse(res.stdout) as { claims: Claim[] };
    expect(json.claims.filter((c) => c.kind === 'loaded_file')).toEqual([
      {
        kind: 'loaded_file',
        text: '~/.gemini/config/skills/x/SKILL.md',
        status: 'confirmed',
        detail: 'Файл открыт инструментом чтение',
      },
      {
        kind: 'loaded_file',
        text: 'src/a.ts',
        status: 'confirmed',
        detail: 'Файл открыт инструментом чтение',
      },
      {
        kind: 'loaded_file',
        text: 'src/b.ts',
        status: 'contradicted',
        detail: 'В сессии нет чтения этого файла',
      },
    ]);
  });

  it('9. docs/VERIFIER_GUIDE.md описывает сверку ~/ и раскрытие списка a/{b,c}.md', () => {
    const guide = readFileSync(resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'), 'utf8');
    expect(guide).toContain(
      'Пункт «Загружено:» с `~/` сверяется с путями в домашней папке (`<диск>:/Users/<имя>/…`); список `a/{b,c}.md` — как пункты `a/b.md` и `a/c.md`.',
    );
  });
});
