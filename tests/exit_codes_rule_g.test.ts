import './_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { buildAuditPacket, parseExitCodeFromText } from '../src/analysis/audit';
import type { DecodedStep } from '../src/types/domain';

interface ExitCase {
  name: string;
  text: string;
  expect: number | null | 'invalid';
  raw_line?: string;
}

const fixture = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/exit_codes/exit_cases.json'), 'utf8'),
) as { cases: ExitCase[] };

const makeRunSteps = (text: string): DecodedStep[] => [
  {
    idx: 1,
    step_type: 'ModelTurn',
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: null,
    tool_calls: [
      {
        call_id: 'call_exit_1',
        tool_name: 'run_command',
        arguments: { CommandLine: 'npm test' },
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
      call_id: 'call_exit_1',
      tool_name: 'run_command',
      status: 3,
      text,
      exit_code: null,
      file_range: null,
    },
  },
];

describe('Правило G: parseExitCodeFromText на всей таблице exit_cases.json', () => {
  it('таблица непустая и содержит real_* и invalid случаи', () => {
    expect(fixture.cases.length).toBeGreaterThan(0);
    expect(fixture.cases.some((c) => c.name.startsWith('real_'))).toBe(true);
    expect(fixture.cases.some((c) => c.expect === 'invalid')).toBe(true);
  });

  it.each(fixture.cases.map((c) => [c.name, c] as const))(
    'case %s',
    (_name, entry) => {
      const expected = typeof entry.expect === 'number' ? entry.expect : null;
      expect(parseExitCodeFromText(entry.text)).toBe(expected);
    },
  );

  it('stripAnsi применяется до разбора правила G', () => {
    const ansi =
      '\u001b[32mCreated At: 2026-11-13T22:14:45+01:00\u001b[39m\n' +
      '\u001b[32mCompleted At: 2026-11-13T22:14:47+01:00\u001b[39m\n' +
      '\u001b[31mCommand exited with code 2.\u001b[39m\n';
    expect(parseExitCodeFromText(ansi)).toBe(2);
  });
});

describe('Правило G: buildAuditPacket берёт код выхода из текста с Created At / Completed At', () => {
  it('exit_code: null и Created At / Completed At + Command exited with code 1. -> commands[0].exitCode === 1', () => {
    const packet = buildAuditPacket(
      makeRunSteps(
        'Created At: 2026-11-13T22:14:45+01:00\nCompleted At: 2026-11-13T22:14:47+01:00\nCommand exited with code 1.\n',
      ),
      { workspaceRoot: 'f:\\AI\\Antigravity' },
    );
    expect(packet.commands).toHaveLength(1);
    expect(packet.commands[0].exitCode).toBe(1);
  });

  it('exit_code: null и обрезка + Created At / Completed At + Command exited with code 4. -> commands[0].exitCode === 4', () => {
    const packet = buildAuditPacket(
      makeRunSteps(
        "The tool's output was truncated due to being too long. You can find the full output in a file at file:///C:/x/output.txt.\n\nHere is a preview with the middle of the output truncated:\nCreated At: 2026-11-13T22:33:21+01:00\nCompleted At: 2026-11-13T22:33:23+01:00\nCommand exited with code 4.\n",
      ),
      { workspaceRoot: 'f:\\AI\\Antigravity' },
    );
    expect(packet.commands).toHaveLength(1);
    expect(packet.commands[0].exitCode).toBe(4);
  });
});
