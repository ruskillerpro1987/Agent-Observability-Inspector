// @vitest-environment jsdom
// Цветной вывод во вкладке «Результат» (шаг 2.4-B2b). Написаны верификатором; агент не имеет права их менять.
import '../../../tests/_guard.mjs';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { makeSteps } from '../../../tests/_stream_helpers';
import { useLayoutStore } from '../../store/useLayoutStore';
import { useSessionStore } from '../../store/useSessionStore';
import type { DecodedStep } from '../../types/domain';
import { ansiColorToCss } from './ansiColors';
import { RESULT_VIEW_LIMIT, StepInspector } from './StepInspector';

const ESC = '\u001b';
const rgb = (h: string) => `rgb(${[1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)).join(', ')})`;
const step = (text: string): DecodedStep => ({
  ...makeSteps(1)[0],
  final_response: null,
  tool_result: { call_id: 'c', tool_name: 'run_command', status: 3, text, exit_code: 1, file_range: null },
});
const open = (s: DecodedStep) => {
  useSessionStore.setState({
    details: { cascade_id: 'c1', trajectory: { trajectory_id: 't', cascade_id: 'c1', trajectory_type: 4, source: 1 }, parent_cascade_id: null, parent_missing: false, step_count: 1, steps: [s] },
    detailsStatus: 'success',
  } as never);
  useSessionStore.getState().selectStep(0);
  render(<StepInspector />);
  fireEvent.click(screen.getByRole('tab', { name: 'Результат' }));
  return within(screen.getByRole('tabpanel')).getByLabelText('Вывод');
};

beforeEach(() => {
  window.localStorage.clear();
  useLayoutStore.getState().reset();
  useSessionStore.setState(useSessionStore.getInitialState(), true);
  window.matchMedia = vi.fn(() => ({ matches: false, addEventListener() {}, removeEventListener() {} })) as never;
});
afterEach(cleanup);

describe('вкладка «Результат»: цвет', () => {
  it('V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета', () => {
    useLayoutStore.getState().setTheme('dark');
    const pre = open(step(`ok ${ESC}[31mFAIL${ESC}[0m end`));
    const colored = Array.from(pre.querySelectorAll('span')).filter((s) => (s as HTMLElement).style.color !== '');
    expect(colored).toHaveLength(1);
    expect(colored[0].textContent).toBe('FAIL');
    expect((colored[0] as HTMLElement).style.color).toBe(rgb(ansiColorToCss('p1', 'dark')!));
    expect(pre.textContent).toBe('ok FAIL end');
  });
  it('V2: при смене темы цвет в уже открытом результате меняется', () => {
    useLayoutStore.getState().setTheme('dark');
    const pre = open(step(`${ESC}[32mgreen`));
    expect((pre.querySelector('span') as HTMLElement).style.color).toBe(rgb(ansiColorToCss('p2', 'dark')!));
    act(() => useLayoutStore.getState().setTheme('light'));
    expect((pre.querySelector('span') as HTMLElement).style.color).toBe(rgb(ansiColorToCss('p2', 'light')!));
  });
  it('V3: вывод — блок «терминала»: у pre есть классы inspector-pre и inspector-terminal', () => {
    const pre = open(step('x'));
    expect(pre.tagName).toBe('PRE');
    expect(pre.classList.contains('inspector-pre')).toBe(true);
    expect(pre.classList.contains('inspector-terminal')).toBe(true);
  });
  it('V4: предел показа по-прежнему считается по видимому тексту, коды цвета в него не входят', () => {
    const pre = open(step(`${ESC}[31m${'q'.repeat(RESULT_VIEW_LIMIT + 5)}`));
    expect(pre.textContent).toHaveLength(RESULT_VIEW_LIMIT);
    expect(within(screen.getByRole('tabpanel')).getByText(`Показано ${RESULT_VIEW_LIMIT} из ${RESULT_VIEW_LIMIT + 5} символов`)).toBeTruthy();
  });
  it('V5: жирный и подчёркнутый применяются и в инспекторе', () => {
    const pre = open(step(`${ESC}[1mB${ESC}[0m${ESC}[4mU`));
    const [b, u] = Array.from(pre.querySelectorAll('span')) as HTMLElement[];
    expect(b.style.fontWeight).toBe('700');
    expect(u.style.textDecoration).toContain('underline');
  });
});
