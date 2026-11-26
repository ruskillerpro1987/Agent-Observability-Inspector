// @vitest-environment jsdom
// Тесты верификатора шага 8.10: строка проблемных шагов в центральной панели (ТЗ docs/tasks/step_8.10_tz.md §3).
import '../../../tests/_guard.mjs';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { DecodedStep } from '../../types/domain';
import { useSessionStore } from '../../store/useSessionStore';
import { makeSteps, mockLayout, REAL_STEPS } from '../../../tests/_stream_helpers';
import { SessionPane } from './SessionPane';

vi.mock('../audit/AuditPanel', () => ({
  AuditPanel: () => <div className="audit-panel" data-testid="audit" />,
}));
vi.mock('../diff/FilesPanel', () => ({
  FilesPanel: () => <div className="files-panel" data-testid="files" />,
}));

const A = '7363ff4a-5f34-40b5-85c8-0b899c254816';
const B = 'bbbbbbbb-5f34-40b5-85c8-0b899c254816';
const seed = (id: string, steps: DecodedStep[]) =>
  useSessionStore.setState({
    detailsStatus: 'success',
    details: {
      cascade_id: id,
      trajectory: { trajectory_id: 't', cascade_id: id, trajectory_type: 4, source: 1 },
      parent_cascade_id: null,
      parent_missing: false,
      step_count: steps.length,
      steps,
    },
  } as never);
const pane = () => screen.getByRole('region', { name: 'Выбранная сессия' });
const btn = (n: string) => screen.getByRole('button', { name: n });
const navs = () => pane().querySelectorAll('.problem-nav');
const rows = () => screen.queryAllByRole('article').map((a) => a.getAttribute('aria-label'));

let restore: () => void;
beforeEach(() => {
  useSessionStore.setState(useSessionStore.getInitialState(), true);
  restore = mockLayout();
});
afterEach(() => {
  cleanup();
  restore();
});

describe('SessionPane 8.10: строка проблемных шагов', () => {
  it('I1 «Лента»: строка «Проблемные шаги» — прямой ребёнок секции сразу после переключателя вида, лента последней', () => {
    seed(A, REAL_STEPS);
    render(<SessionPane />);
    const kids = [...pane().children];
    const nav = screen.getByRole('toolbar', { name: 'Проблемные шаги' });
    expect(navs()).toHaveLength(1);
    const i = kids.indexOf(nav);
    expect(i).toBeGreaterThan(0);
    expect(kids[i - 1].className).toBe('view-switch');
    expect(kids[i + 1]).toBe(screen.getByRole('list', { name: 'Лента шагов' }));
    expect(pane().lastElementChild).toBe(kids[i + 1]);
    expect(nav.textContent).toContain('ошибок 2');
    expect(nav.textContent).toContain('отменено 1');
  });

  it('I2 на «Аудите» и «Файлах» строки нет; при возврате на «Ленту» она снова одна', () => {
    seed(A, REAL_STEPS);
    render(<SessionPane />);
    fireEvent.click(btn('Аудит'));
    expect(screen.getByTestId('audit')).toBeTruthy();
    expect(navs()).toHaveLength(0);
    fireEvent.click(btn('Файлы'));
    expect(screen.getByTestId('files')).toBeTruthy();
    expect(navs()).toHaveLength(0);
    fireEvent.click(btn('Лента'));
    expect(navs()).toHaveLength(1);
  });

  it('I3 «Следующая проблема» выделяет шаг 23 в ленте (aria-current) и показывает «1 из 3»', () => {
    seed(A, REAL_STEPS);
    render(<SessionPane />);
    fireEvent.click(btn('Следующая проблема'));
    expect(useSessionStore.getState().selectedStepIdx).toBe(23);
    expect(screen.getByRole('article', { name: 'Шаг 23' }).getAttribute('aria-current')).toBe('true');
    expect(pane().querySelector('.problem-nav__pos')!.textContent).toBe('1 из 3');
  });

  it('I4 «Только проблемы»: в ленте 23, 51, 59; повторный щелчок — снова все 12', () => {
    seed(A, REAL_STEPS);
    render(<SessionPane />);
    expect(rows()).toHaveLength(12);
    fireEvent.click(btn('Только проблемы'));
    expect(btn('Только проблемы').getAttribute('aria-pressed')).toBe('true');
    expect(rows()).toEqual(['Шаг 23', 'Шаг 51', 'Шаг 59']);
    fireEvent.click(btn('Только проблемы'));
    expect(btn('Только проблемы').getAttribute('aria-pressed')).toBe('false');
    expect(rows()).toHaveLength(12);
  });

  it('I5 фильтр сохраняется при переходе на «Аудит» и обратно и сбрасывается при смене сессии', () => {
    seed(A, REAL_STEPS);
    render(<SessionPane />);
    fireEvent.click(btn('Только проблемы'));
    fireEvent.click(btn('Аудит'));
    fireEvent.click(btn('Лента'));
    expect(btn('Только проблемы').getAttribute('aria-pressed')).toBe('true');
    expect(rows()).toEqual(['Шаг 23', 'Шаг 51', 'Шаг 59']);
    act(() => seed(B, REAL_STEPS));
    expect(btn('Только проблемы').getAttribute('aria-pressed')).toBe('false');
    expect(rows()).toHaveLength(12);
  });

  it('I6 сессия без проблемных шагов: «Ошибок и отменённых шагов нет», кнопок перехода и фильтра нет, лента целиком', () => {
    seed(A, makeSteps(5));
    render(<SessionPane />);
    const nav = screen.getByRole('toolbar', { name: 'Проблемные шаги' });
    expect(nav.textContent).toBe('Ошибок и отменённых шагов нет');
    expect(screen.queryByRole('button', { name: 'Следующая проблема' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Только проблемы' })).toBeNull();
    expect(rows()).toHaveLength(5);
  });

  it('I7 сессия без шагов: строка «Ошибок и отменённых шагов нет» и «В сессии нет шагов»', () => {
    seed(A, []);
    render(<SessionPane />);
    expect(screen.getByRole('toolbar', { name: 'Проблемные шаги' }).textContent).toBe('Ошибок и отменённых шагов нет');
    expect(screen.getByText('В сессии нет шагов')).toBeTruthy();
  });
});
