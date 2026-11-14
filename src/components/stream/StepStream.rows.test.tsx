// @vitest-environment jsdom
// Лента из карточек фиксированной высоты (шаг 2.4-B1). Написаны верификатором; агент не имеет права их менять.
// Зачем: высота ленты считается по константе, а не по измерению карточек, поэтому ползунок прокрутки не «скачет».
import '../../../tests/_guard.mjs';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { makeSteps, mockLayout, REAL_STEPS, scrollTo } from '../../../tests/_stream_helpers';
import { useSessionStore } from '../../store/useSessionStore';
import type { SessionDetails } from '../../types/sessions';
import { StepStream } from './StepStream';
import { ROW_GAP, ROW_STRIDE } from './StepRow';

let restore: () => void;
beforeEach(() => {
  restore = mockLayout();
  useSessionStore.setState(useSessionStore.getInitialState(), true);
});
afterEach(() => {
  cleanup();
  restore();
});

const scroller = () => screen.getByRole('list', { name: 'Лента шагов' });
const inner = () => scroller().firstElementChild as HTMLElement;
const details = (steps: ReturnType<typeof makeSteps>): SessionDetails => ({
  cascade_id: 'c1',
  trajectory: { trajectory_id: 't', cascade_id: 'c1', trajectory_type: 4, source: 1 },
  parent_cascade_id: null,
  parent_missing: false,
  step_count: steps.length,
  steps,
});

describe('StepStream: фиксированная высота карточек', () => {
  it('F1: общая высота = число шагов × 64 для любых шагов (5000 простых)', () => {
    render(<StepStream steps={makeSteps(5000)} />);
    expect(inner().style.height).toBe(`${5000 * ROW_STRIDE}px`);
  });
  it('F2: общая высота = число шагов × 64 для реальных шагов (содержимое не влияет)', () => {
    render(<StepStream steps={REAL_STEPS} />);
    expect(inner().style.height).toBe(`${REAL_STEPS.length * ROW_STRIDE}px`);
  });
  it('F3: длинные и короткие шаги дают одну и ту же высоту ленты', () => {
    const { unmount } = render(<StepStream steps={makeSteps(40)} />);
    const short = inner().style.height;
    unmount();
    render(<StepStream steps={makeSteps(40).map((s) => ({ ...s, final_response: 'x\n'.repeat(500) }))} />);
    expect(inner().style.height).toBe(short);
  });
  it('F4: элемент ленты i стоит ровно на i × ROW_STRIDE (translateY) и имеет высоту ROW_STRIDE с нижним отступом ROW_GAP', () => {
    render(<StepStream steps={makeSteps(100)} />);
    const items = screen.getAllByRole('listitem');
    items.forEach((li, i) => {
      expect(li.style.transform).toBe(`translateY(${i * ROW_STRIDE}px)`);
      expect(li.style.height).toBe(`${ROW_STRIDE}px`);
      expect(li.style.paddingBottom).toBe(`${ROW_GAP}px`);
      expect(li.style.boxSizing).toBe('border-box');
    });
  });
  it('F5: позиции не зависят от прокрутки глубоко: на отметке 100000 первая карточка стоит на своём i × 64', () => {
    render(<StepStream steps={makeSteps(5000)} />);
    act(() => scrollTo(scroller(), 100000));
    const li = screen.getAllByRole('listitem')[0];
    expect(li.style.transform).toBe(`translateY(${Number(li.getAttribute('data-index')) * ROW_STRIDE}px)`);
  });
});

describe('StepStream: выбор шага', () => {
  const seed = (n = 40) => useSessionStore.setState({ detailsStatus: 'success', details: details(makeSteps(n)) } as never);
  it('F7: клик по карточке записывает её idx в стор', () => {
    const steps = makeSteps(40).map((s, i) => ({ ...s, idx: 100 + i * 3 }));
    useSessionStore.setState({ detailsStatus: 'success', details: details(steps) } as never);
    render(<StepStream steps={steps} />);
    fireEvent.click(screen.getByRole('article', { name: 'Шаг 103' }));
    expect(useSessionStore.getState().selectedStepIdx).toBe(103);
  });
  it('F8: выбранная карточка помечена aria-current, остальные — нет; выбор переходит на другую', () => {
    seed();
    render(<StepStream steps={useSessionStore.getState().details!.steps} />);
    fireEvent.click(screen.getByRole('article', { name: 'Шаг 2' }));
    const cur = () => screen.getAllByRole('article').filter((a) => a.getAttribute('aria-current') === 'true').map((a) => a.getAttribute('aria-label'));
    expect(cur()).toEqual(['Шаг 2']);
    fireEvent.click(screen.getByRole('article', { name: 'Шаг 5' }));
    expect(cur()).toEqual(['Шаг 5']);
  });
  it('F8b: выбор считается по idx, а не по позиции: при idx 100, 103, 106… помечена именно выбранная карточка', () => {
    const steps = makeSteps(40).map((s, i) => ({ ...s, idx: 100 + i * 3 }));
    useSessionStore.setState({ detailsStatus: 'success', details: details(steps) } as never);
    render(<StepStream steps={steps} />);
    fireEvent.click(screen.getByRole('article', { name: 'Шаг 106' }));
    const cur = screen.getAllByRole('article').filter((x) => x.getAttribute('aria-current') === 'true').map((x) => x.getAttribute('aria-label'));
    expect(cur).toEqual(['Шаг 106']);
  });
  it('F9: выбор из стора виден сразу (без клика): помечена нужная карточка', () => {
    seed();
    useSessionStore.getState().selectStep(7);
    render(<StepStream steps={useSessionStore.getState().details!.steps} />);
    expect(screen.getByRole('article', { name: 'Шаг 7' }).getAttribute('aria-current')).toBe('true');
  });
  it('F10: Enter на карточке выбирает шаг', () => {
    seed();
    render(<StepStream steps={useSessionStore.getState().details!.steps} />);
    fireEvent.keyDown(screen.getByRole('article', { name: 'Шаг 4' }), { key: 'Enter' });
    expect(useSessionStore.getState().selectedStepIdx).toBe(4);
  });
  it('F11: выбранная карточка не пропадает из стора при прокрутке (виртуализация не сбрасывает выбор)', () => {
    seed(5000);
    render(<StepStream steps={useSessionStore.getState().details!.steps} />);
    fireEvent.click(screen.getByRole('article', { name: 'Шаг 3' }));
    act(() => scrollTo(scroller(), 100000));
    expect(screen.queryByRole('article', { name: 'Шаг 3' })).toBeNull();
    expect(useSessionStore.getState().selectedStepIdx).toBe(3);
    act(() => scrollTo(scroller(), 0));
    expect(screen.getByRole('article', { name: 'Шаг 3' }).getAttribute('aria-current')).toBe('true');
  });
  it('F12: в ленте нет подробностей: ни <pre>, ни областей «Вызов инструмента» — даже для выбранной карточки', () => {
    useSessionStore.setState({ detailsStatus: 'success', details: details(REAL_STEPS) } as never);
    render(<StepStream steps={REAL_STEPS} />);
    fireEvent.click(screen.getByRole('article', { name: 'Шаг 1' }));
    expect(within(scroller()).queryAllByRole('region')).toHaveLength(0);
    expect(scroller().querySelectorAll('pre')).toHaveLength(0);
  });
});
