// @vitest-environment jsdom
// Инспектор шага: подробности выбранного шага справа (шаг 2.4-B1). Написаны верификатором; агент не имеет права их менять.
import '../../../tests/_guard.mjs';
import { act, cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { makeSteps, realStep, REAL_STEPS } from '../../../tests/_stream_helpers';
import { useSessionStore } from '../../store/useSessionStore';
import type { SessionDetails } from '../../types/sessions';
import { StepInspector } from './StepInspector';

const PLACEHOLDER = 'Подробности шага появятся здесь';
const details = (steps: ReturnType<typeof makeSteps>, id = 'c1'): SessionDetails => ({
  cascade_id: id,
  trajectory: { trajectory_id: 't', cascade_id: id, trajectory_type: 4, source: 1 },
  parent_cascade_id: null,
  parent_missing: false,
  step_count: steps.length,
  steps,
});
const load = (d: SessionDetails) => useSessionStore.setState({ details: d, detailsStatus: 'success', selectedId: d.cascade_id } as never);

beforeEach(() => useSessionStore.setState(useSessionStore.getInitialState(), true));
afterEach(cleanup);

describe('StepInspector', () => {
  it('I1: пока шаг не выбран — подсказка, и ничего больше (ни карточки, ни заголовков)', () => {
    const { container } = render(<StepInspector />);
    expect(container.textContent).toBe(PLACEHOLDER);
    expect(screen.queryAllByRole('article')).toHaveLength(0);
  });
  it('I2: сессия загружена, но шаг не выбран — по-прежнему подсказка', () => {
    load(details(makeSteps(5)));
    const { container } = render(<StepInspector />);
    expect(container.textContent).toBe(PLACEHOLDER);
  });
  it('I3: выбранный шаг показан полной карточкой «Шаг N» (реальный шаг 12: пять вызовов инструментов)', () => {
    load(details(REAL_STEPS));
    useSessionStore.getState().selectStep(12);
    render(<StepInspector />);
    const a = screen.getByRole('article', { name: 'Шаг 12' });
    expect(within(a).getAllByRole('region', { name: 'Вызов инструмента' })).toHaveLength(5);
    expect(screen.queryByText(PLACEHOLDER)).toBeNull();
  });
  it('I4: показан именно выбранный шаг (idx, а не позиция): idx 100/103/106', () => {
    const steps = makeSteps(10).map((s, i) => ({ ...s, idx: 100 + i * 3 }));
    load(details(steps));
    useSessionStore.getState().selectStep(106);
    render(<StepInspector />);
    expect(screen.getAllByRole('article')).toHaveLength(1);
    expect(screen.getByRole('article', { name: 'Шаг 106' }).textContent).toContain('ответ-2');
  });
  it('I5: выбор меняется — инспектор обновляется сразу', () => {
    load(details(makeSteps(5)));
    render(<StepInspector />);
    act(() => useSessionStore.getState().selectStep(1));
    expect(screen.getByRole('article', { name: 'Шаг 1' })).toBeTruthy();
    act(() => useSessionStore.getState().selectStep(3));
    expect(screen.queryByRole('article', { name: 'Шаг 1' })).toBeNull();
    expect(screen.getByRole('article', { name: 'Шаг 3' })).toBeTruthy();
    act(() => useSessionStore.getState().selectStep(null));
    expect(screen.queryAllByRole('article')).toHaveLength(0);
    expect(screen.getByText(PLACEHOLDER)).toBeTruthy();
  });
  it('I6: результат инструмента показывается полностью по структуре (реальный шаг 2: область «Результат вызова»)', () => {
    load(details(REAL_STEPS));
    useSessionStore.getState().selectStep(2);
    render(<StepInspector />);
    const a = screen.getByRole('article', { name: 'Шаг 2' });
    expect(within(a).getByRole('region', { name: 'Результат вызова' })).toBeTruthy();
    expect(a.textContent).toContain(realStep(2).tool_result!.tool_name);
  });
  it('I7: смена сессии (выбор сброшен, детали заменены) — снова подсказка, а не карточка старой сессии', () => {
    load(details(makeSteps(5), 'a'));
    useSessionStore.getState().selectStep(2);
    render(<StepInspector />);
    expect(screen.getByRole('article', { name: 'Шаг 2' })).toBeTruthy();
    act(() => useSessionStore.getState().clearSelection());
    expect(screen.queryAllByRole('article')).toHaveLength(0);
    expect(screen.getByText(PLACEHOLDER)).toBeTruthy();
  });
  it('I8: рассогласование (выбран idx, которого нет в деталях) не роняет инспектор — подсказка', () => {
    load(details(makeSteps(3)));
    useSessionStore.setState({ selectedStepIdx: 77 } as never);
    const { container } = render(<StepInspector />);
    expect(container.textContent).toBe(PLACEHOLDER);
  });
  it('I9: инспектор не меняет стор', () => {
    load(details(makeSteps(3)));
    useSessionStore.getState().selectStep(1);
    const before = useSessionStore.getState();
    render(<StepInspector />);
    expect(useSessionStore.getState()).toBe(before);
  });
});
