// @vitest-environment jsdom
import '../../../tests/_guard.mjs';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { DecodedStep } from '../../types/domain';
import { RESULT_PREVIEW_LIMIT, StepCard } from './StepCard';

afterEach(cleanup);

function stepWithText(text: string): DecodedStep {
  return {
    idx: 7,
    step_type: 'ToolResult',
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: null,
    tool_calls: [],
    tool_result: {
      call_id: 'c1',
      tool_name: 'read_file',
      status: 3,
      text,
      exit_code: null,
      file_range: null,
    },
  };
}

describe('StepCard 7.2-B: кнопка «Весь вывод»', () => {
  it('появляется отдельным элементом после абзаца «Показано…» при длинном выводе и заданном onShowFullResult', () => {
    const onShowFullResult = vi.fn();
    const total = RESULT_PREVIEW_LIMIT + 1;
    render(<StepCard step={stepWithText('x'.repeat(total))} onShowFullResult={onShowFullResult} />);

    const region = screen.getByRole('region', { name: 'Результат вызова' });
    const note = within(region).getByText(`Показано ${RESULT_PREVIEW_LIMIT} из ${total} символов`);
    expect(note.tagName).toBe('P');

    const btn = within(region).getByRole('button', { name: 'Весь вывод' });
    expect(btn.getAttribute('type')).toBe('button');
    expect(btn.closest('p')).toBeNull();
    expect(note.nextElementSibling).toBe(btn);

    fireEvent.click(btn);
    expect(onShowFullResult).toHaveBeenCalledTimes(1);
  });

  it('отсутствует на границе RESULT_PREVIEW_LIMIT даже при заданном onShowFullResult', () => {
    render(<StepCard step={stepWithText('x'.repeat(RESULT_PREVIEW_LIMIT))} onShowFullResult={() => {}} />);
    expect(screen.queryByRole('button', { name: 'Весь вывод' })).toBeNull();
    expect(screen.queryByText(/Показано/)).toBeNull();
  });

  it('отсутствует при длинном выводе, если onShowFullResult не передан', () => {
    const total = RESULT_PREVIEW_LIMIT + 50;
    render(<StepCard step={stepWithText('x'.repeat(total))} />);
    expect(screen.getByText(`Показано ${RESULT_PREVIEW_LIMIT} из ${total} символов`)).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Весь вывод' })).toBeNull();
  });
});
