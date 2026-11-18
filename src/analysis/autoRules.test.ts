// SYNTHETIC-FIXTURE: виртуальная файловая система RuleReader и синтетические шаги для проверки autoRules и CLI --no-auto-rules, спецификация: docs/tasks/step_9.22_tz.md (п.1.1, п.1.3, п.7).
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { autoLoadedRulePaths, isAlwaysOnRule, type RuleReader } from './autoRules';
import { parseCliArgs, runAuditCli, USAGE, type CliArgs } from './auditCli';

interface ReaderCall {
  op: 'listDir' | 'readText';
  path: string;
}

function normLookup(p: string): string {
  return p.replace(/\\/g, '/').replace(/\/+$/, '').toLowerCase();
}

function makeReader(
  files: Record<string, string>,
  homeDir: string | null = null,
): { reader: RuleReader; calls: ReaderCall[] } {
  const calls: ReaderCall[] = [];
  const entries = Object.entries(files).map(([rawPath, text]) => {
    const slash = rawPath.replace(/\\/g, '/');
    const idx = slash.lastIndexOf('/');
    const dir = idx === -1 ? '' : slash.slice(0, idx);
    const name = idx === -1 ? slash : slash.slice(idx + 1);
    return { normFile: normLookup(slash), normDir: normLookup(dir), name, text };
  });

  const reader: RuleReader = {
    homeDir,
    listDir(path: string): string[] | null {
      calls.push({ op: 'listDir', path });
      const target = normLookup(path);
      const names = entries.filter((e) => e.normDir === target).map((e) => e.name);
      return names.length > 0 ? names : null;
    },
    readText(path: string): string | null {
      calls.push({ op: 'readText', path });
      const target = normLookup(path);
      const hit = entries.find((e) => e.normFile === target);
      return hit ? hit.text : null;
    },
  };

  return { reader, calls };
}

function okArgs(argv: string[]): CliArgs {
  const r = parseCliArgs(argv);
  if (r.kind !== 'ok') {
    throw new Error(`Ожидалось ok, получено ${JSON.stringify(r)}`);
  }
  return r.args;
}

const ALWAYS_ON = '---\ntrigger: always_on\n---\n# rule\n';
const MODEL_DECISION = '---\ntrigger: model_decision\n---\n# manual\n';

describe('autoRules', () => {
  it.each([
    ['простой заголовок always_on', '---\ntrigger: always_on\n---\n', true],
    ['заголовок с \\r\\n и другими полями', '---\r\ndescription: test\r\ntrigger: always_on\r\nglob: *\r\n---\r\n# text', true],
    ['BOM и пробелы после двоеточия и в конце строки', '\uFEFF---\ntrigger:   always_on  \n---\n', true],
    ['trigger: model_decision', '---\ntrigger: model_decision\n---\n', false],
    ['trigger: always_on_x', '---\ntrigger: always_on_x\n---\n', false],
    ['текст до заголовка', 'intro\n---\ntrigger: always_on\n---\n', false],
    ['trigger: always_on после заголовка', '---\ndescription: x\n---\ntrigger: always_on\n', false],
    ['без заголовка', 'trigger: always_on\n', false],
    ['пустая строка', '', false],
  ])('1. isAlwaysOnRule: %s → %s', (_label, text, expected) => {
    expect(isAlwaysOnRule(text)).toBe(expected);
  });

  it('2. autoLoadedRulePaths: порядок папок, Array.prototype.sort, регистр .MD, игнор .txt и model_decision, GEMINI.md без заголовка', () => {
    const home = 'C:/Users/u';
    const { reader } = makeReader(
      {
        'f:/p/.agents/rules/workflow.md': ALWAYS_ON,
        'f:/p/.agents/rules/architecture.md': MODEL_DECISION,
        'f:/p/.agents/rules/Invariants.MD': ALWAYS_ON,
        'f:/p/.agents/rules/notes.txt': ALWAYS_ON,
        'f:/p/.agent/rules/old.md': ALWAYS_ON,
        [`${home}/.gemini/config/rules/safety.md`]: ALWAYS_ON,
        [`${home}/.gemini/config/rules/Memory.md`]: ALWAYS_ON,
        [`${home}/.gemini/GEMINI.md`]: '# Global instructions without frontmatter\n',
      },
      home,
    );

    expect(autoLoadedRulePaths('f:/p', reader)).toEqual([
      'f:/p/.agents/rules/Invariants.MD',
      'f:/p/.agents/rules/workflow.md',
      'f:/p/.agent/rules/old.md',
      'C:/Users/u/.gemini/config/rules/Memory.md',
      'C:/Users/u/.gemini/config/rules/safety.md',
      'C:/Users/u/.gemini/GEMINI.md',
    ]);
  });

  it('3. Концевые \\ корня и домашней папки убираются', () => {
    const { reader } = makeReader(
      {
        'f:/p/.agents/rules/a.md': ALWAYS_ON,
        'C:/Users/u/.gemini/config/rules/b.md': ALWAYS_ON,
        'C:/Users/u/.gemini/GEMINI.md': 'root',
      },
      'C:\\Users\\u\\',
    );

    expect(autoLoadedRulePaths('f:\\p\\', reader)).toEqual([
      'f:\\p/.agents/rules/a.md',
      'C:\\Users\\u/.gemini/config/rules/b.md',
      'C:\\Users\\u/.gemini/GEMINI.md',
    ]);
  });

  it('4. Корень из пробелов — только глобальные; homeDir null или пробелы — только проектные', () => {
    const files = {
      'f:/p/.agents/rules/a.md': ALWAYS_ON,
      'f:/p/.agent/rules/b.md': ALWAYS_ON,
      'C:/Users/u/.gemini/config/rules/g.md': ALWAYS_ON,
      'C:/Users/u/.gemini/GEMINI.md': 'root',
    };

    const wsBlank = makeReader(files, 'C:/Users/u');
    expect(autoLoadedRulePaths('   \t ', wsBlank.reader)).toEqual([
      'C:/Users/u/.gemini/config/rules/g.md',
      'C:/Users/u/.gemini/GEMINI.md',
    ]);
    expect(wsBlank.calls.some((c) => c.path.includes('.agents') || c.path.includes('.agent'))).toBe(false);

    const homeNull = makeReader(files, null);
    expect(autoLoadedRulePaths('f:/p', homeNull.reader)).toEqual([
      'f:/p/.agents/rules/a.md',
      'f:/p/.agent/rules/b.md',
    ]);
    expect(homeNull.calls.some((c) => c.path.includes('.gemini'))).toBe(false);

    const homeBlank = makeReader(files, '  \n ');
    expect(autoLoadedRulePaths('f:/p', homeBlank.reader)).toEqual([
      'f:/p/.agents/rules/a.md',
      'f:/p/.agent/rules/b.md',
    ]);
    expect(homeBlank.calls.some((c) => c.path.includes('.gemini'))).toBe(false);
  });

  it('5. Ничего нет → []', () => {
    const { reader } = makeReader({}, 'C:/Users/u');
    expect(autoLoadedRulePaths('f:/p', reader)).toEqual([]);
  });

  it('6. CLI: parseCliArgs для --no-auto-rules и строка USAGE', () => {
    const withFlag = okArgs(['a.db', '--no-auto-rules']);
    expect(withFlag.noAutoRules).toBe(true);

    const withoutFlag = okArgs(['a.db']);
    expect('noAutoRules' in withoutFlag).toBe(false);

    expect(parseCliArgs(['a.db', '--no-auto-rules=1'])).toEqual({
      kind: 'error',
      message: 'Параметр --no-auto-rules не принимает значение',
    });

    const lines = USAGE.split('\n');
    const noMaskIdx = lines.findIndex((l) => l.startsWith('  --no-mask'));
    expect(noMaskIdx).toBeGreaterThan(-1);
    expect(lines[noMaskIdx + 1]).toBe(
      '  --no-auto-rules          Не учитывать файлы правил, которые Antigravity подставляет сам',
    );
  });

  it('7. runAuditCli: ruleReader включает автоправила, --no-auto-rules и null/отсутствие отключают; первый вызов listDir', () => {
    const steps: DecodedStep[] = [
      {
        idx: 1,
        step_type: 'ModelTurn',
        status: 3,
        user_prompt: null,
        thoughts: null,
        final_response: 'Загружено: invariants.md',
        tool_calls: [],
        tool_result: null,
      },
    ];
    const files = { 'f:/p/.agents/rules/invariants.md': ALWAYS_ON };

    const active = makeReader(files, null);
    const resActive = runAuditCli({
      steps,
      sessionId: null,
      args: okArgs(['--steps-json', 's.json', '--root', 'f:/p', '--format', 'json']),
      requireFileText: null,
      promptText: null,
      ruleReader: active.reader,
    });
    const jsonActive = JSON.parse(resActive.stdout) as {
      claims: Array<{ kind: string; text: string; status: string; detail: string }>;
    };
    expect(jsonActive.claims.filter((c) => c.kind === 'loaded_file')).toEqual([
      {
        kind: 'loaded_file',
        text: 'invariants.md',
        status: 'unverified',
        detail: 'Файл правил подставляется в контекст автоматически',
      },
    ]);
    expect(active.calls[0]).toEqual({ op: 'listDir', path: 'f:/p/.agents/rules' });

    const disabled = makeReader(files, null);
    const resDisabled = runAuditCli({
      steps,
      sessionId: null,
      args: okArgs(['--steps-json', 's.json', '--root', 'f:/p', '--format', 'json', '--no-auto-rules']),
      requireFileText: null,
      promptText: null,
      ruleReader: disabled.reader,
    });
    const jsonDisabled = JSON.parse(resDisabled.stdout) as {
      claims: Array<{ kind: string; text: string; status: string }>;
    };
    expect(jsonDisabled.claims.filter((c) => c.kind === 'loaded_file').map((c) => [c.text, c.status])).toEqual([
      ['invariants.md', 'contradicted'],
    ]);

    const resNull = runAuditCli({
      steps,
      sessionId: null,
      args: okArgs(['--steps-json', 's.json', '--root', 'f:/p', '--format', 'json']),
      requireFileText: null,
      promptText: null,
      ruleReader: null,
    });
    const jsonNull = JSON.parse(resNull.stdout) as {
      claims: Array<{ kind: string; text: string; status: string }>;
    };
    expect(jsonNull.claims.filter((c) => c.kind === 'loaded_file').map((c) => [c.text, c.status])).toEqual([
      ['invariants.md', 'contradicted'],
    ]);

    const resOmitted = runAuditCli({
      steps,
      sessionId: null,
      args: okArgs(['--steps-json', 's.json', '--root', 'f:/p', '--format', 'json']),
      requireFileText: null,
      promptText: null,
    });
    const jsonOmitted = JSON.parse(resOmitted.stdout) as {
      claims: Array<{ kind: string; text: string; status: string }>;
    };
    expect(jsonOmitted.claims.filter((c) => c.kind === 'loaded_file').map((c) => [c.text, c.status])).toEqual([
      ['invariants.md', 'contradicted'],
    ]);
  });
});
