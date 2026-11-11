// Проверяет отказ parseViewFileFullText при одном лишнем непробельном/пробельном символе после концовки без завершающего '\n'.
// Не пустышка: без проверки !rawText.endsWith('\n') оператор slice(0, -1) отрезает этот одиночный символ и ложно принимает битый вывод (выявлено MUT-034).
import './_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../src/types/domain';
import { extractFullReads } from '../src/analysis/codeLayers';

const EXPLAIN =
  'The following code has been modified to include a line number before every line, in the format: <line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.';
const TAIL = 'The above content shows the entire, complete file contents of the requested file.';
const PATH = 'f:\\AI\\Antigravity\\src\\lib\\calc.ts';

function viewStep(end: string): DecodedStep[] {
  const raw =
    `File Path: \`file:///f:/AI/Antigravity/src/lib/calc.ts\`\n` +
    `Total Lines: 1\nTotal Bytes: 1\nShowing lines 1 to 1\n${EXPLAIN}\n1: a\n${TAIL}${end}`;
  return [
    {
      idx: 1,
      step_type: 'ModelTurn',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [{ call_id: 'e1', tool_name: 'view_file', arguments: { AbsolutePath: PATH } }],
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
      tool_result: { call_id: 'e1', tool_name: 'view_file', status: 3, text: raw, exit_code: null, file_range: null },
    },
  ];
}

describe('view_file trailing character without newline', () => {
  it('E1: одиночный символ или CR после концовки без завершающего \\n не задаёт состояние файла', () => {
    expect(extractFullReads(viewStep('x'))).toEqual([]);
    expect(extractFullReads(viewStep(' '))).toEqual([]);
    expect(extractFullReads(viewStep('\r'))).toEqual([]);
    expect(extractFullReads(viewStep('\n')).map((b) => b.added)).toEqual(['a']);
  });
});
