// Доп. тест верификатора к шагу 9.36 (п.1.3 ТЗ): у корня убираются ВСЕ завершающие / и \,
// а не один (мутация /[/\\]+$/ → /[/\\]$/ выживала).
// SYNTHETIC-FIXTURE: синтетические шаги и RuleReader, спецификация: docs/tasks/step_9.36_tz.md п.1.3.
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { parseCliArgs, runAuditCli } from './auditCli';
import type { RuleReader } from './autoRules';

const steps: DecodedStep[] = [
  {
    idx: 0,
    step_type: 'ModelTurn',
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: 'Готово.',
    tool_calls: [],
    tool_result: null,
  },
];

function readPathsFor(root: string): string[] {
  const reads: string[] = [];
  const reader: RuleReader = {
    homeDir: null,
    listDir: () => null,
    readText: (p: string) => {
      reads.push(p);
      return null;
    },
  };
  const parsed = parseCliArgs(['--steps-json', 's.json', '--format', 'json', '--root', root]);
  if (parsed.kind !== 'ok') {
    throw new Error(JSON.stringify(parsed));
  }
  runAuditCli({ steps, sessionId: null, args: parsed.args, requireFileText: null, promptText: null, ruleReader: reader });
  return reads.filter((p) => p.endsWith('scripts/evidence.mjs'));
}

describe('шаг 9.36, доп. тест верификатора', () => {
  it('X1 несколько завершающих слэшей у корня убираются все', () => {
    expect(readPathsFor('f:/W//')).toEqual(['f:/W/scripts/evidence.mjs']);
    expect(readPathsFor('f:\\W\\\\')).toEqual(['f:\\W/scripts/evidence.mjs']);
    expect(readPathsFor('f:/W/\\')).toEqual(['f:/W/scripts/evidence.mjs']);
  });
});
