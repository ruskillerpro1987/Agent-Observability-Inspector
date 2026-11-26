// @vitest-environment jsdom
// Тесты верификатора шага 8.10: переходы по проблемным шагам в ленте (ТЗ docs/tasks/step_8.10_tz.md §3).
import '../../../tests/_guard.mjs';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { DecodedStep } from '../../types/domain';
import { useSessionStore } from '../../store/useSessionStore';
import { makeSteps, mockLayout, REAL_STEPS } from '../../../tests/_stream_helpers';
import { ProblemNav, adjacentProblem, collectProblemSteps, type ProblemSteps } from './ProblemNav';
import { StepStream } from './StepStream';

// SYNTHETIC-FIXTURE: шаги с нужными кодом выхода и статусами, спецификация: step_8.10_tz.md §1 Г (признак проблемы — stepProblem).
function st(idx: number, opts: { exit?: number | null; rstatus?: number; status?: number; result?: boolean } = {}): DecodedStep {
  const base = makeSteps(1)[0];
  return {
    ...base,
    idx,
    step_type: opts.result === false ? 'ModelTurn' : 'ToolResult',
    status: opts.status ?? 3,
    tool_result:
      opts.result === false
        ? null
        : ({ tool_name: 'run_command', exit_code: opts.exit ?? null, status: opts.rstatus ?? 3 } as never),
  };
}

const seedSteps = (steps: DecodedStep[]) =>
  useSessionStore.setState({
    detailsStatus: 'success',
    details: {
      cascade_id: 'p810',
      trajectory: { trajectory_id: 't', cascade_id: 'p810', trajectory_type: 4, source: 1 },
      parent_cascade_id: null,
      parent_missing: false,
      step_count: steps.length,
      steps,
    },
  } as never);

const nav = () => screen.getByRole('toolbar', { name: 'Проблемные шаги' });
const iconOf = (el: Element) =>
  [...el.querySelectorAll('.codicon')].map((i) => [...i.classList].find((c) => c.startsWith('codicon-') && c !== 'codicon'));

beforeEach(() => useSessionStore.setState(useSessionStore.getInitialState(), true));
afterEach(cleanup);

describe('collectProblemSteps', () => {
  it('N1 настоящие шаги 7363ff4a: проблемные 23 (код 1), 51 (отменён), 59 (ошибка) — ошибок 2, отменено 1', () => {
    expect(collectProblemSteps(REAL_STEPS)).toEqual({ idxs: [23, 51, 59], errors: 2, cancelled: 1 });
  });

  it('N2 виды: код ≠ 0, статус результата 7, статус шага 7 — ошибка; статус результата 6, статус шага 6 — отменён; код 0 и обычные статусы — не проблема', () => {
    const steps = [
      st(1, { exit: 2 }),
      st(2, { exit: 0, rstatus: 7 }),
      st(3, { result: false, status: 7 }),
      st(4, { rstatus: 6 }),
      st(5, { result: false, status: 6 }),
      st(6, { exit: 0 }),
      st(7, { result: false }),
      st(8, { exit: null, rstatus: 3, status: 3 }),
    ];
    expect(collectProblemSteps(steps)).toEqual({ idxs: [1, 2, 3, 4, 5], errors: 3, cancelled: 2 });
  });

  it('N3 код выхода важнее статуса отмены; номера по возрастанию при любом порядке шагов; пустой список', () => {
    expect(collectProblemSteps([st(9, { exit: 1, status: 6 })])).toEqual({ idxs: [9], errors: 1, cancelled: 0 });
    expect(collectProblemSteps([st(40, { exit: 1 }), st(3, { rstatus: 6 }), st(17, { exit: 5 })])).toEqual({
      idxs: [3, 17, 40],
      errors: 2,
      cancelled: 1,
    });
    expect(collectProblemSteps([])).toEqual({ idxs: [], errors: 0, cancelled: 0 });
  });
});

describe('adjacentProblem', () => {
  const I = [5, 9, 20];
  it('A1 пустой список — null в обе стороны, с выбором и без', () => {
    expect(adjacentProblem([], null, 1)).toBeNull();
    expect(adjacentProblem([], null, -1)).toBeNull();
    expect(adjacentProblem([], 7, 1)).toBeNull();
    expect(adjacentProblem([], 7, -1)).toBeNull();
  });
  it('A2 без выбора: вниз — первая, вверх — последняя', () => {
    expect(adjacentProblem(I, null, 1)).toBe(5);
    expect(adjacentProblem(I, null, -1)).toBe(20);
  });
  it('A3 вниз — первая с номером больше выбранного, после последней — снова первая', () => {
    expect(adjacentProblem(I, 0, 1)).toBe(5);
    expect(adjacentProblem(I, 5, 1)).toBe(9);
    expect(adjacentProblem(I, 7, 1)).toBe(9);
    expect(adjacentProblem(I, 9, 1)).toBe(20);
    expect(adjacentProblem(I, 20, 1)).toBe(5);
    expect(adjacentProblem(I, 25, 1)).toBe(5);
  });
  it('A4 вверх — последняя с номером меньше выбранного, перед первой — снова последняя', () => {
    expect(adjacentProblem(I, 25, -1)).toBe(20);
    expect(adjacentProblem(I, 20, -1)).toBe(9);
    expect(adjacentProblem(I, 10, -1)).toBe(9);
    expect(adjacentProblem(I, 9, -1)).toBe(5);
    expect(adjacentProblem(I, 5, -1)).toBe(20);
    expect(adjacentProblem(I, 0, -1)).toBe(20);
  });
  it('A5 одна проблема — она же в обе стороны', () => {
    expect(adjacentProblem([4], 4, 1)).toBe(4);
    expect(adjacentProblem([4], 4, -1)).toBe(4);
    expect(adjacentProblem([4], 1, -1)).toBe(4);
  });
});

describe('ProblemNav', () => {
  const P: ProblemSteps = { idxs: [23, 51, 59], errors: 2, cancelled: 1 };
  const noop = () => {};

  it('R1 проблем нет: одна строка «Ошибок и отменённых шагов нет» со значком pass, кнопок нет', () => {
    render(<ProblemNav problems={{ idxs: [], errors: 0, cancelled: 0 }} onlyProblems={false} onToggleOnlyProblems={noop} />);
    const n = nav();
    expect(n.className).toBe('problem-nav');
    expect(n.children).toHaveLength(1);
    expect(n.children[0].className).toBe('problem-nav__none');
    expect(n.textContent).toBe('Ошибок и отменённых шагов нет');
    expect(iconOf(n)).toEqual(['codicon-pass']);
    expect(n.querySelectorAll('button')).toHaveLength(0);
  });

  it('R2 счёт: «ошибок N» и «отменено M» со значками и title, затем блок кнопок последним', () => {
    render(<ProblemNav problems={P} onlyProblems={false} onToggleOnlyProblems={noop} />);
    const kids = [...nav().children];
    expect(kids.map((k) => k.className)).toEqual([
      'problem-nav__count problem-nav__count--error',
      'problem-nav__count problem-nav__count--cancelled',
      'problem-nav__actions',
    ]);
    expect(kids[0].textContent).toBe('ошибок 2');
    expect(kids[0].getAttribute('title')).toBe('Шагов с ошибкой: 2');
    expect(iconOf(kids[0])).toEqual(['codicon-error']);
    expect(kids[1].textContent).toBe('отменено 1');
    expect(kids[1].getAttribute('title')).toBe('Отменённых шагов: 1');
    expect(iconOf(kids[1])).toEqual(['codicon-circle-slash']);
  });

  it('R3 нулевой счёт не показывается: только ошибки или только отменённые', () => {
    render(<ProblemNav problems={{ idxs: [3, 4], errors: 2, cancelled: 0 }} onlyProblems={false} onToggleOnlyProblems={noop} />);
    expect([...nav().children].map((k) => k.className)).toEqual([
      'problem-nav__count problem-nav__count--error',
      'problem-nav__actions',
    ]);
    cleanup();
    render(<ProblemNav problems={{ idxs: [3], errors: 0, cancelled: 1 }} onlyProblems={false} onToggleOnlyProblems={noop} />);
    expect([...nav().children].map((k) => k.className)).toEqual([
      'problem-nav__count problem-nav__count--cancelled',
      'problem-nav__actions',
    ]);
    expect(nav().children[0].textContent).toBe('отменено 1');
  });

  it('R4 кнопки по порядку: «Предыдущая проблема» (arrow-up), «Следующая проблема» (arrow-down) — без текста, с title; «Только проблемы» (filter) с aria-pressed', () => {
    render(<ProblemNav problems={P} onlyProblems={false} onToggleOnlyProblems={noop} />);
    const actions = nav().querySelector('.problem-nav__actions')!;
    const buttons = [...actions.children] as HTMLElement[];
    expect(buttons.map((b) => b.tagName)).toEqual(['BUTTON', 'BUTTON', 'BUTTON']);
    expect(buttons.map((b) => b.getAttribute('type'))).toEqual(['button', 'button', 'button']);
    expect(buttons.map((b) => b.getAttribute('aria-label'))).toEqual(['Предыдущая проблема', 'Следующая проблема', null]);
    expect(buttons.map((b) => b.getAttribute('title'))).toEqual(['Предыдущая проблема', 'Следующая проблема', null]);
    expect(buttons.map((b) => b.textContent)).toEqual(['', '', 'Только проблемы']);
    expect(buttons.map((b) => iconOf(b))).toEqual([['codicon-arrow-up'], ['codicon-arrow-down'], ['codicon-filter']]);
    expect(buttons[2].className).toBe('problem-nav__filter');
    expect(buttons[2].getAttribute('aria-pressed')).toBe('false');
    expect(buttons[0].hasAttribute('aria-pressed')).toBe(false);
    expect(buttons[1].hasAttribute('aria-pressed')).toBe(false);
  });

  it('R5 «Только проблемы» нажата, если onlyProblems; щелчок зовёт onToggleOnlyProblems один раз и не меняет выбор шага', () => {
    seedSteps(REAL_STEPS);
    const toggle = vi.fn();
    render(<ProblemNav problems={P} onlyProblems={true} onToggleOnlyProblems={toggle} />);
    const f = screen.getByRole('button', { name: 'Только проблемы' });
    expect(f.getAttribute('aria-pressed')).toBe('true');
    fireEvent.click(f);
    expect(toggle).toHaveBeenCalledTimes(1);
    expect(toggle).toHaveBeenCalledWith(expect.anything());
    expect(useSessionStore.getState().selectedStepIdx).toBeNull();
  });

  it('R6 позиция «N из M» — первым в блоке кнопок, только когда выбран проблемный шаг; следует за выбором в хранилище', () => {
    seedSteps(REAL_STEPS);
    render(<ProblemNav problems={P} onlyProblems={false} onToggleOnlyProblems={noop} />);
    expect(nav().querySelector('.problem-nav__pos')).toBeNull();
    act(() => useSessionStore.getState().selectStep(24));
    expect(useSessionStore.getState().selectedStepIdx).toBe(24);
    expect(nav().querySelector('.problem-nav__pos')).toBeNull();
    act(() => useSessionStore.getState().selectStep(51));
    const actions = nav().querySelector('.problem-nav__actions')!;
    expect(actions.children).toHaveLength(4);
    expect(actions.children[0].className).toBe('problem-nav__pos');
    expect(actions.children[0].tagName).toBe('SPAN');
    expect(actions.children[0].textContent).toBe('2 из 3');
    act(() => useSessionStore.getState().selectStep(59));
    expect(nav().querySelector('.problem-nav__pos')!.textContent).toBe('3 из 3');
  });

  it('R7 «Следующая проблема» выбирает шаг в хранилище: 23 → 51 → 59 → снова 23; «Предыдущая» без выбора — 59', () => {
    seedSteps(REAL_STEPS);
    render(<ProblemNav problems={P} onlyProblems={false} onToggleOnlyProblems={noop} />);
    const next = screen.getByRole('button', { name: 'Следующая проблема' });
    const seen: (number | null)[] = [];
    for (let i = 0; i < 4; i++) {
      fireEvent.click(next);
      seen.push(useSessionStore.getState().selectedStepIdx);
    }
    expect(seen).toEqual([23, 51, 59, 23]);
    expect(nav().querySelector('.problem-nav__pos')!.textContent).toBe('1 из 3');
    act(() => useSessionStore.getState().selectStep(null));
    fireEvent.click(screen.getByRole('button', { name: 'Предыдущая проблема' }));
    expect(useSessionStore.getState().selectedStepIdx).toBe(59);
  });

  it('R8 «Предыдущая проблема» от обычного шага 24 — 23, от 47 — 23, от 23 — по кругу 59', () => {
    seedSteps(REAL_STEPS);
    render(<ProblemNav problems={P} onlyProblems={false} onToggleOnlyProblems={noop} />);
    const prev = screen.getByRole('button', { name: 'Предыдущая проблема' });
    act(() => useSessionStore.getState().selectStep(24));
    fireEvent.click(prev);
    expect(useSessionStore.getState().selectedStepIdx).toBe(23);
    act(() => useSessionStore.getState().selectStep(47));
    fireEvent.click(prev);
    expect(useSessionStore.getState().selectedStepIdx).toBe(23);
    act(() => useSessionStore.getState().selectStep(23));
    fireEvent.click(prev);
    expect(useSessionStore.getState().selectedStepIdx).toBe(59);
  });
});

describe('StepStream: onlyProblems', () => {
  let restore: () => void;
  beforeEach(() => {
    restore = mockLayout();
  });
  afterEach(() => restore());
  const rows = () => screen.queryAllByRole('article').map((a) => a.getAttribute('aria-label'));

  it('L1 без onlyProblems и с onlyProblems={false} — все 12 шагов', () => {
    render(<StepStream steps={REAL_STEPS} />);
    expect(rows()).toHaveLength(12);
    cleanup();
    render(<StepStream steps={REAL_STEPS} onlyProblems={false} />);
    expect(rows()).toHaveLength(12);
  });

  it('L2 onlyProblems — только проблемные шаги 23, 51, 59 по порядку, data-index с нуля', () => {
    render(<StepStream steps={REAL_STEPS} onlyProblems />);
    expect(rows()).toEqual(['Шаг 23', 'Шаг 51', 'Шаг 59']);
    expect(screen.getAllByRole('listitem').map((li) => li.getAttribute('data-index'))).toEqual(['0', '1', '2']);
  });

  it('L3 строки при фильтре те же, что без него: подпись результата берётся из вызова по всем шагам', () => {
    render(<StepStream steps={REAL_STEPS} />);
    const full = ['Шаг 23', 'Шаг 51', 'Шаг 59'].map((n) => screen.getByRole('article', { name: n }).textContent);
    cleanup();
    render(<StepStream steps={REAL_STEPS} onlyProblems />);
    const filtered = ['Шаг 23', 'Шаг 51', 'Шаг 59'].map((n) => screen.getByRole('article', { name: n }).textContent);
    expect(filtered).toEqual(full);
    expect(filtered[0]).toContain('Get-Item');
  });
});
