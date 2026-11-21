// Доп. тест верификатора к шагу 9.40 (п.1.2 ТЗ): строка засчитывается, только если `[capture] ` стоит в начале
// строки, а <file> — ровно текст до первого `: ` (мутации «includes вместо startsWith» и «trim имени» выживали).
// SYNTHETIC-FIXTURE: синтетические команды и вывод capture_evidence, спецификация: docs/tasks/step_9.40_tz.md п.1.2.
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { CommandRecord, FileAccess } from './audit';
import { checkProcess, parseProcessRules } from './processChecks';

const RULES = parseProcessRules(
  '{"verify":{"mutation_paths":[]},"suites":[{"file":"UNIT_RESULTS.md","command":"npm test"}]}',
);

const gateTests = (output: string) => {
  const write: FileAccess = {
    stepIdx: 1,
    callId: 'w0',
    tool: 'write_file',
    kind: 'write',
    rawPath: 'f:/W/src/a.ts',
    path: 'f:/W/src/a.ts',
    inside: true,
  };
  const cmd: CommandRecord = {
    stepIdx: 5,
    callId: 'c5',
    commandLine: 'node scripts/capture_evidence.mjs',
    cwd: null,
    exitCode: 0,
    status: null,
    output,
  };
  const g = checkProcess({
    workspaceRoot: 'f:/W',
    commands: [cmd],
    accesses: [write],
    finalResponse: null,
    taskText: null,
    processAvailable: true,
    processRules: RULES,
  }).find((c) => c.id === 'gate_tests')!;
  return { status: g.status, stepIdx: g.stepIdx };
};

describe('шаг 9.40, доп. тест верификатора', () => {
  it('X1 [capture] не в начале строки и лишний пробел перед именем → не засчитывается', () => {
    expect(RULES).not.toBeNull();
    for (const out of [
      '0123456789UNIT_RESULTS.md: echo [capture] (exit 0, RUN-7)',
      'abcdefghijUNIT_RESULTS.md: 5 passed [capture] x (exit 0, RUN-7)',
      '[capture]  UNIT_RESULTS.md: 5 passed, 0 failed (exit 0, RUN-7)',
      '[capture] UNIT_RESULTS.md : 5 passed, 0 failed (exit 0, RUN-7)',
    ]) {
      expect(gateTests(out), out).toEqual({ status: 'missing', stepIdx: null });
    }
  });
});
