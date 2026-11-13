// @vitest-environment jsdom
// SYNTHETIC-FIXTURE: выдуманный секрет (повторы символов) в команде сессии для проверки копирования из AuditPanel, спецификация: docs/tasks/step_6.1_tz.md (п.4, п.5).
import '../../../tests/_guard.mjs';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SECRET_MARK } from '../../analysis/secretMask';
import { useSessionStore } from '../../store/useSessionStore';
import type { DecodedStep } from '../../types/domain';
import { AuditPanel } from './AuditPanel';

const SECRET_GH = `ghp_${'A1'.repeat(18)}`;
const ROOT = 'f:\\AI\\Antigravity';

const STEPS_WITH_SECRET: DecodedStep[] = [
  {
    idx: 1,
    step_type: 'ModelTurn',
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: null,
    tool_calls: [
      {
        call_id: 'c1',
        tool_name: 'run_command',
        arguments: { CommandLine: `echo ${SECRET_GH}`, Cwd: ROOT },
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
      call_id: 'c1',
      tool_name: 'run_command',
      status: 3,
      text: 'Command exited with code 0.\n\nok',
      exit_code: 0,
      file_range: null,
    },
  },
];

const writeText = vi.fn();

beforeEach(() => {
  useSessionStore.setState(useSessionStore.getInitialState(), true);
  writeText.mockReset();
  writeText.mockResolvedValue(undefined);
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
});

afterEach(cleanup);

describe('AuditPanel: маскировка при выгрузке (п.4, п.5 ТЗ)', () => {
  it('«Скопировать JSON» кладёт в буфер текст без секрета и с "secretsMasked": 1; экран и «Скопировать отчёт» соответствуют ТЗ', async () => {
    render(<AuditPanel steps={STEPS_WITH_SECRET} sessionId="s-mask" />);

    expect(screen.getByText(`шаг 1 · echo ${SECRET_GH} → код 0`)).toBeTruthy();

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Скопировать JSON' }));
    });

    expect(writeText).toHaveBeenCalledTimes(1);
    const copiedJson = writeText.mock.calls[0][0] as string;
    expect(copiedJson).not.toContain(SECRET_GH);
    expect(copiedJson).toContain('"secretsMasked": 1');
    const parsed = JSON.parse(copiedJson) as {
      commands: Array<{ commandLine: string }>;
      secretsMasked: number;
    };
    expect(parsed.secretsMasked).toBe(1);
    expect(parsed.commands[0].commandLine).toBe(`echo ${SECRET_MARK}`);

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Скопировать отчёт' }));
    });

    expect(writeText).toHaveBeenCalledTimes(2);
    const copiedMd = writeText.mock.calls[1][0] as string;
    expect(copiedMd).not.toContain(SECRET_GH);
    expect(copiedMd).toContain(`- шаг 1 · \`echo ${SECRET_MARK}\` → код 0`);
    expect(copiedMd).toContain('## Маскировка секретов\nСкрыто фрагментов: 1\n');
  });
});
