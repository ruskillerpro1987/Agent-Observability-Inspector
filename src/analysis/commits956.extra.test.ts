import '../../tests/_guard.mjs';
// Доп. тест верификатора шага 9.56 (ТЗ docs/tasks/step_9.56_tz.md §1.1, §1.2): закрывает две дыры тестов tester,
// найденные мутациями эталона — шаг коммита в buildAuditPacket и обрезка пробелов в путях файлов коммита.
// SYNTHETIC-FIXTURE: синтетические шаги и коммиты, спецификация: docs/tasks/step_9.56_tz.md §1.1, §1.2.
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { buildAuditPacket } from './audit';
import { checkProcess } from './processChecks';

const ROOT = 'f:/W';

function step(idx: number, extra: Partial<DecodedStep>): DecodedStep {
  return {
    idx,
    step_type: 'ToolResult',
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: null,
    tool_calls: [],
    tool_result: null,
    ...extra,
  } as DecodedStep;
}

function command(idx: number, callId: string, commandLine: string, output: string): DecodedStep[] {
  return [
    step(idx, {
      step_type: 'ModelTurn',
      tool_calls: [{ call_id: callId, tool_name: 'run_command', arguments: { CommandLine: commandLine } }],
    } as Partial<DecodedStep>),
    step(idx + 1, {
      tool_result: { call_id: callId, tool_name: 'run_command', status: 3, text: output, exit_code: 0, file_range: null },
    } as Partial<DecodedStep>),
  ];
}

describe('9.56 доп. тест верификатора', () => {
  it('X1 buildAuditPacket: шаг записи файла коммита — шаг коммита; verify_task до коммита не засчитывает мутации, после — засчитывает', () => {
    const verify = (idx: number) =>
      command(
        idx,
        'v',
        'node scripts/verify_task.mjs --base abc1234',
        '✔ Мутации [src/a.ts]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4 разных KILLED)\nTASK DONE\nCommand exited with code 0',
      );
    const commit = command(10, 'g', 'git commit -m x', '[main abc1234] feat: x\nCommand exited with code 0');
    const mutations = (steps: DecodedStep[]) =>
      buildAuditPacket(steps, {
        workspaceRoot: ROOT,
        processChecks: true,
        processAvailable: true,
        commitFilesReader: () => ({ message: 'feat: x\n\nRole: builder', files: ['src/a.ts'] }),
      }).process!.find((c) => c.id === 'mutations')!;

    expect(mutations([...commit, ...verify(20)])).toMatchObject({
      status: 'done',
      detail: 'src/a.ts: 0 из 4, ✔ по verify_task (шаг 20)',
    });
    expect(mutations([...verify(4), ...commit])).toMatchObject({ status: 'missing', detail: 'src/a.ts: 0 из 4' });
  });

  it('X2 путь файла коммита только с пробелами и табуляцией по краям — тот же файл', () => {
    const checks = checkProcess({
      workspaceRoot: ROOT,
      commands: [],
      accesses: [],
      finalResponse: null,
      taskText: null,
      processAvailable: true,
      sessionCommits: [{ stepIdx: 10, commit: { message: 'feat: x', files: ['  src/a.ts \t', '\tsrc/b.css  '] } }],
    });
    expect(checks.find((c) => c.id === 'mutations')).toMatchObject({
      status: 'missing',
      detail: 'src/a.ts: 0 из 4; src/b.css: 0 из 4',
    });
    expect(checks.find((c) => c.id === 'ui_measure')!.status).toBe('missing');
  });
});
