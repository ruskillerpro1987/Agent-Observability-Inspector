// @vitest-environment jsdom
import '../../../tests/_guard.mjs';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { REAL_STEPS, realStep } from '../../../tests/_stream_helpers';
import { useLayoutStore } from '../../store/useLayoutStore';
import { useSessionStore } from '../../store/useSessionStore';
import type { DecodedStep } from '../../types/domain';
import type { SessionDetails } from '../../types/sessions';
import { ansiColorToCss } from './ansiColors';
import { RESULT_VIEW_LIMIT, StepInspector } from './StepInspector';

const ESC = '\u001b';

function makeDetails(steps: DecodedStep[]): SessionDetails {
  return {
    cascade_id: 'c-72b',
    trajectory: { trajectory_id: 't-72b', cascade_id: 'c-72b', trajectory_type: 4, source: 1 },
    parent_cascade_id: null,
    parent_missing: false,
    step_count: steps.length,
    steps,
  };
}

function openStep(steps: DecodedStep[], idx: number): void {
  useSessionStore.setState({ details: makeDetails(steps), detailsStatus: 'success', selectedId: 'c-72b' } as never);
  useSessionStore.getState().selectStep(idx);
}

function makeStep(idx: number, over: Partial<DecodedStep> = {}): DecodedStep {
  return {
    idx,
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

const tab = (name: string) => screen.getByRole('tab', { name });
const panel = () => screen.getByRole('tabpanel');

beforeEach(() => {
  window.localStorage.clear();
  useLayoutStore.getState().reset();
  useSessionStore.setState(useSessionStore.getInitialState(), true);
  window.matchMedia = vi.fn(() => ({ matches: false, addEventListener() {}, removeEventListener() {} })) as never;
});

afterEach(cleanup);

describe('StepInspector 7.2-B: кнопка «Весь вывод» и связь вызов ↔ результат', () => {
  it('кнопка «Весь вывод» в «Обзоре» открывает вкладку «Результат» и показывает полный вывод (шаг 2)', () => {
    openStep(REAL_STEPS, 2);
    render(<StepInspector />);
    expect(tab('Обзор').getAttribute('aria-selected')).toBe('true');

    const btn = within(panel()).getByRole('button', { name: 'Весь вывод' });
    fireEvent.click(btn);

    expect(tab('Результат').getAttribute('aria-selected')).toBe('true');
    expect(within(panel()).getByLabelText('Вывод').textContent).toBe(realStep(2).tool_result!.text);
  });

  it('реальная фикстура шаг 2 (ToolResult): «Вызовы» показывает вызов из шага 1 и «Шаг вызова: 1»', () => {
    openStep(REAL_STEPS, 2);
    render(<StepInspector />);
    fireEvent.click(tab('Вызовы'));

    const region = within(panel()).getByRole('region', { name: 'Вызов инструмента' });
    const h4 = region.querySelector('h4');
    expect(h4?.textContent).toBe('view_file');
    expect(h4?.nextElementSibling?.tagName).toBe('P');
    expect(h4?.nextElementSibling?.textContent).toBe('Шаг вызова: 1');
    expect(region.textContent).toContain('call_1565415');
    expect(region.textContent).toContain('f:\\AI\\Antigravity\\PROJECT_RULES.md');
  });

  it('реальная фикстура шаг 2 и шаг 23: «Результат» показывает «Вызов (шаг K): <code>...</code>»', () => {
    openStep(REAL_STEPS, 2);
    const { rerender } = render(<StepInspector />);
    fireEvent.click(tab('Результат'));

    let region = within(panel()).getByRole('region', { name: 'Результат вызова' });
    let h4 = region.querySelector('h4');
    expect(h4?.nextElementSibling?.tagName).toBe('P');
    expect(h4?.nextElementSibling?.textContent).toBe('Вызов (шаг 1): view_file f:\\AI\\Antigravity\\PROJECT_RULES.md');
    expect(h4?.nextElementSibling?.querySelector('code')?.textContent).toBe(
      'view_file f:\\AI\\Antigravity\\PROJECT_RULES.md',
    );

    act(() => useSessionStore.getState().selectStep(23));
    rerender(<StepInspector />);
    region = within(panel()).getByRole('region', { name: 'Результат вызова' });
    h4 = region.querySelector('h4');
    expect(h4?.nextElementSibling?.textContent).toBe(
      'Вызов (шаг 18): run_command Get-Item "non_existent_file_test_error_12345.xyz"',
    );
    expect(h4?.nextElementSibling?.querySelector('code')?.textContent).toBe(
      'run_command Get-Item "non_existent_file_test_error_12345.xyz"',
    );
  });

  it('реальная фикстура шаг 51 (вызова в фикстуре нет): в «Результате» нет «Вызов (шаг …)», в «Вызовах» — «Вызовов нет»', () => {
    openStep(REAL_STEPS, 51);
    render(<StepInspector />);
    fireEvent.click(tab('Результат'));
    expect(panel().textContent).not.toMatch(/Вызов \(шаг/);
    fireEvent.click(tab('Вызовы'));
    expect(within(panel()).getByText('Вызовов нет')).toBeTruthy();
  });

  it('реальная фикстура шаг 1 (два view_file): «Результат» показывает шаг результата 2 и «view_file: результата нет»', () => {
    openStep(REAL_STEPS, 1);
    render(<StepInspector />);
    fireEvent.click(tab('Результат'));

    const regions = within(panel()).getAllByRole('region', { name: 'Результат вызова' });
    expect(regions).toHaveLength(1);
    const h4 = regions[0].querySelector('h4');
    expect(h4?.textContent).toBe('view_file');
    expect(h4?.nextElementSibling?.tagName).toBe('P');
    expect(h4?.nextElementSibling?.textContent).toBe('Шаг результата: 2');
    expect(within(regions[0]).getByLabelText('Вывод').textContent).toBe(realStep(2).tool_result!.text);
    expect(within(panel()).getByText('view_file: результата нет')).toBeTruthy();
  });

  it('несколько результатов у шага с вызовами: у каждого своё «Шаг результата», ANSI, тема, предел и безопасные ключи', () => {
    useLayoutStore.getState().setTheme('dark');
    const longText = 'z'.repeat(RESULT_VIEW_LIMIT + 7);
    const steps: DecodedStep[] = [
      makeStep(10, {
        tool_calls: [
          { call_id: 'dup', tool_name: 'run_command', arguments: { CommandLine: 'cmd1' } },
          { call_id: 'dup', tool_name: 'read_file', arguments: { Path: 'a.ts' } },
          { call_id: 'missing', tool_name: 'write_file', arguments: { Path: 'b.ts' } },
        ],
      }),
      makeStep(15, {
        step_type: 'ToolResult',
        tool_result: {
          call_id: 'dup',
          tool_name: 'run_command',
          status: 3,
          text: `${ESC}[31mFAIL${ESC}[0m`,
          exit_code: 1,
          file_range: null,
        },
      }),
      makeStep(22, {
        step_type: 'ToolResult',
        tool_result: {
          call_id: 'c2',
          tool_name: 'read_file',
          status: 3,
          text: longText,
          exit_code: null,
          file_range: { start_line: 1, end_line: 10, total_lines: 10 },
        },
      }),
    ];
    // Сделаем отдельный второй call_id для второго результата и добавим повторяющийся call_id без console.error
    steps[0].tool_calls[1].call_id = 'c2';
    steps[0].tool_calls.push({ call_id: 'dup', tool_name: 'list_dir', arguments: { DirectoryPath: '.' } });

    const errSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    openStep(steps, 10);
    render(<StepInspector />);
    fireEvent.click(tab('Результат'));

    expect(errSpy).not.toHaveBeenCalled();
    errSpy.mockRestore();

    const regions = within(panel()).getAllByRole('region', { name: 'Результат вызова' });
    expect(regions).toHaveLength(3);

    expect(regions[0].querySelector('h4')?.nextElementSibling?.textContent).toBe('Шаг результата: 15');
    expect(regions[0].textContent).toContain('Код выхода: 1');
    const out0 = within(regions[0]).getByLabelText('Вывод');
    expect(out0.textContent).toBe('FAIL');
    const colored = out0.querySelector('span') as HTMLElement;
    expect(colored.style.color).not.toBe('');
    expect(ansiColorToCss('p1', 'dark')).toBeTruthy();

    expect(regions[1].querySelector('h4')?.nextElementSibling?.textContent).toBe('Шаг результата: 22');
    expect(regions[1].textContent).toContain('Прочитано строк: 1..10 из 10');
    expect(within(regions[1]).getByLabelText('Вывод').textContent).toHaveLength(RESULT_VIEW_LIMIT);
    expect(within(regions[1]).getByText(`Показано ${RESULT_VIEW_LIMIT} из ${RESULT_VIEW_LIMIT + 7} символов`)).toBeTruthy();

    expect(regions[2].querySelector('h4')?.nextElementSibling?.textContent).toBe('Шаг результата: 15');
    expect(within(panel()).getByText('write_file: результата нет')).toBeTruthy();
  });

  it('шаг без вызовов и без результата (шаг 0): «Вызовов нет» и «Результата нет»', () => {
    openStep(REAL_STEPS, 0);
    render(<StepInspector />);
    fireEvent.click(tab('Вызовы'));
    expect(within(panel()).getByText('Вызовов нет')).toBeTruthy();
    fireEvent.click(tab('Результат'));
    expect(within(panel()).getByText('Результата нет')).toBeTruthy();
  });

  it('пустой call_id не связывает чужие вызов и результат', () => {
    const steps: DecodedStep[] = [
      makeStep(1, { tool_calls: [{ call_id: '', tool_name: 'read_file', arguments: { Path: 'a.ts' } }] }),
      makeStep(2, {
        step_type: 'ToolResult',
        tool_result: { call_id: '', tool_name: 'read_file', status: 3, text: 'ok', exit_code: null, file_range: null },
      }),
    ];
    openStep(steps, 2);
    render(<StepInspector />);
    fireEvent.click(tab('Вызовы'));
    expect(within(panel()).getByText('Вызовов нет')).toBeTruthy();
    fireEvent.click(tab('Результат'));
    expect(panel().textContent).not.toMatch(/Вызов \(шаг/);

    act(() => useSessionStore.getState().selectStep(1));
    expect(within(panel()).getByText('read_file: результата нет')).toBeTruthy();
  });
});
