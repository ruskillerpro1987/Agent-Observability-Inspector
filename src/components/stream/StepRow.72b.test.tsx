// @vitest-environment jsdom
import '../../../tests/_guard.mjs';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { DecodedStep } from '../../types/domain';
import { ROW_GAP, ROW_HEIGHT, ROW_STRIDE, StepRow } from './StepRow';
import { buildCallIndex } from './stepSummary';

afterEach(cleanup);

function makeStep(over: Partial<DecodedStep> = {}): DecodedStep {
  return {
    idx: 5,
    step_type: 'ModelTurn',
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: null,
    tool_calls: [],
    tool_result: null,
    ...over,
  };
}

describe('StepRow 7.2-B: однострочный вид, стили, проблемы и индекс вызовов', () => {
  it('константы ROW_HEIGHT=28, ROW_GAP=2, ROW_STRIDE=30', () => {
    expect(ROW_HEIGHT).toBe(28);
    expect(ROW_GAP).toBe(2);
    expect(ROW_STRIDE).toBe(30);
  });

  it('инлайн-стили однострочной строки соответствуют п.2.1', () => {
    render(<StepRow step={makeStep({ final_response: 'готово' })} onSelect={() => {}} />);
    const row = screen.getByRole('article', { name: 'Шаг 5' });
    expect(row.style.height).toBe('28px');
    expect(row.style.boxSizing).toBe('border-box');
    expect(row.style.overflow).toBe('hidden');
    expect(row.style.display).toBe('flex');
    expect(row.style.alignItems).toBe('center');
    expect(row.style.gap).toBe('8px');
    expect(row.style.whiteSpace).toBe('nowrap');
  });

  it('порядок и классы четырёх span без step-row__head и «Статус:»', () => {
    const step = makeStep({
      idx: 42,
      step_type: 'ToolResult',
      tool_result: {
        call_id: 'c1',
        tool_name: 'run_command',
        status: 3,
        text: 'fail',
        exit_code: 2,
        file_range: null,
      },
    });
    render(<StepRow step={step} onSelect={() => {}} />);
    const row = screen.getByRole('article', { name: 'Шаг 42' });
    const spans = Array.from(row.children);
    expect(spans.map((el) => el.tagName)).toEqual(['SPAN', 'SPAN', 'SPAN', 'SPAN']);
    expect(spans.map((el) => el.className)).toEqual([
      'step-row__idx',
      'step-row__type',
      'step-row__summary',
      'step-row__problem step-row__problem--error',
    ]);
    expect(spans.map((el) => el.textContent)).toEqual(['42', 'Результат', 'run_command', 'код 2']);
    expect(row.querySelector('.step-row__head')).toBeNull();
    expect(row.textContent).not.toContain('Статус:');
  });

  it('у успешного шага (вкл. exit_code 0) нет бейджа проблемы, только три span', () => {
    const step = makeStep({
      step_type: 'ToolResult',
      status: 3,
      tool_result: {
        call_id: 'c1',
        tool_name: 'run_command',
        status: 3,
        text: 'ok',
        exit_code: 0,
        file_range: null,
      },
    });
    render(<StepRow step={step} onSelect={() => {}} />);
    const row = screen.getByRole('article');
    expect(Array.from(row.children).map((el) => el.className)).toEqual([
      'step-row__idx',
      'step-row__type',
      'step-row__summary',
    ]);
    expect(row.querySelector('.step-row__problem')).toBeNull();
  });

  it('классы проблемы --error (status 7) и --cancelled (status 6)', () => {
    const { rerender } = render(
      <StepRow step={makeStep({ idx: 1, status: 7, final_response: 'err' })} onSelect={() => {}} />,
    );
    let badge = screen.getByRole('article').querySelector('.step-row__problem');
    expect(badge?.classList.contains('step-row__problem--error')).toBe(true);
    expect(badge?.textContent).toBe('ошибка');

    rerender(<StepRow step={makeStep({ idx: 1, status: 6, final_response: 'stop' })} onSelect={() => {}} />);
    badge = screen.getByRole('article').querySelector('.step-row__problem');
    expect(badge?.classList.contains('step-row__problem--cancelled')).toBe(true);
    expect(badge?.textContent).toBe('отменён');
  });

  it('атрибут title равен summary при непустой строке и отсутствует при пустой', () => {
    const { rerender } = render(<StepRow step={makeStep({ final_response: 'кратко' })} onSelect={() => {}} />);
    expect(screen.getByRole('article').getAttribute('title')).toBe('кратко');

    rerender(<StepRow step={makeStep()} onSelect={() => {}} />);
    expect(screen.getByRole('article').hasAttribute('title')).toBe(false);
  });

  it('использует calls для отображения цели вызова в строке результата', () => {
    const callStep = makeStep({
      idx: 1,
      tool_calls: [{ call_id: 'cid-9', tool_name: 'read_file', arguments: { Path: 'f:\\repo\\src\\a.ts' } }],
    });
    const resStep = makeStep({
      idx: 2,
      step_type: 'ToolResult',
      tool_result: {
        call_id: 'cid-9',
        tool_name: 'read_file',
        status: 3,
        text: 'content',
        exit_code: null,
        file_range: null,
      },
    });
    const calls = buildCallIndex([callStep, resStep]);
    render(<StepRow step={resStep} calls={calls} onSelect={() => {}} />);
    const row = screen.getByRole('article', { name: 'Шаг 2' });
    expect(row.querySelector('.step-row__summary')?.textContent).toBe('read_file src/a.ts');
    expect(row.getAttribute('title')).toBe('read_file src/a.ts');
  });

  it('выбор строки кликом, Enter и пробелом, а также aria-current работают как прежде', () => {
    const onSelect = vi.fn();
    render(<StepRow step={makeStep({ idx: 9, final_response: 'x' })} selected onSelect={onSelect} />);
    const row = screen.getByRole('article', { name: 'Шаг 9' });
    expect(row.getAttribute('aria-current')).toBe('true');
    expect(row.classList.contains('step-row--selected')).toBe(true);
    fireEvent.click(row);
    fireEvent.keyDown(row, { key: 'Enter' });
    fireEvent.keyDown(row, { key: ' ' });
    expect(onSelect).toHaveBeenCalledTimes(3);
    expect(onSelect).toHaveBeenNthCalledWith(1, 9);
    expect(onSelect).toHaveBeenNthCalledWith(2, 9);
    expect(onSelect).toHaveBeenNthCalledWith(3, 9);
  });
});
