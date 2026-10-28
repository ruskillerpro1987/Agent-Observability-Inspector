// @vitest-environment jsdom
// Подключение ленты шагов в панель сессии (шаг 2.3). Написаны верификатором; агент не имеет права их менять.
import '../../../tests/_guard.mjs';
import { act, cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { makeSteps, mockLayout, REAL_STEPS, scrollTo } from '../../../tests/_stream_helpers';
import { useSessionStore } from '../../store/useSessionStore';
import type { SessionDetails } from '../../types/sessions';
import { SessionPane } from './SessionPane';

const A = '6c8c9cd8-f549-4add-938c-9611919cb1f7';
const B = '4dddb7de-e5f3-4ae6-8f09-385d50447ff2';

function details(id: string, steps = makeSteps(40, id)): SessionDetails {
  return {
    cascade_id: id,
    trajectory: { trajectory_id: `t-${id}`, cascade_id: id, trajectory_type: 4, source: 1 },
    parent_cascade_id: null,
    parent_missing: false,
    step_count: steps.length,
    steps,
  };
}

const seed = (s: Partial<ReturnType<typeof useSessionStore.getState>>) => useSessionStore.setState(s);
const pane = () => screen.getByRole('region', { name: 'Выбранная сессия' });

let restore: () => void;
beforeEach(() => {
  restore = mockLayout();
  useSessionStore.setState(useSessionStore.getInitialState(), true);
});
afterEach(() => {
  cleanup();
  restore();
});

describe('SessionPane: лента шагов', () => {
  it('P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии', () => {
    seed({ detailsStatus: 'success', details: details(A) });
    render(<SessionPane />);
    const list = within(pane()).getByRole('list', { name: 'Лента шагов' });
    const dl = pane().querySelector('dl') as HTMLElement;
    expect(dl).not.toBeNull();
    expect(dl.compareDocumentPosition(list) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(within(list).getByRole('article', { name: 'Шаг 0' })).toBeTruthy();
  });

  it('P2: показаны шаги именно этой сессии (реальные шаги 7363ff4a)', () => {
    seed({ detailsStatus: 'success', details: details(A, REAL_STEPS) });
    render(<SessionPane />);
    expect(within(pane()).getByRole('article', { name: 'Шаг 0' }).textContent).toContain('Промпт пользователя');
    expect(within(pane()).getByRole('article', { name: 'Шаг 1' }).textContent).toContain('view_file');
  });

  it.each(['idle', 'loading', 'error'] as const)('P3: при статусе %s ленты нет, даже если в сторе остались старые детали', (status) => {
    seed({ detailsStatus: status, details: details(A) });
    render(<SessionPane />);
    expect(screen.queryByRole('list', { name: 'Лента шагов' })).toBeNull();
    expect(screen.queryAllByRole('article')).toHaveLength(0);
  });

  it('P4: сессия без шагов — «В сессии нет шагов»', () => {
    seed({ detailsStatus: 'success', details: details(A, []) });
    render(<SessionPane />);
    expect(within(pane()).getByText('В сессии нет шагов')).toBeTruthy();
  });

  it('P5: переключение на другую сессию начинает ленту с начала, а не с прежней позиции прокрутки', () => {
    seed({ detailsStatus: 'success', details: details(A, makeSteps(5000, 'A')) });
    render(<SessionPane />);
    act(() => scrollTo(screen.getByRole('list', { name: 'Лента шагов' }), 100000));
    expect(screen.queryByText('A-0')).toBeNull();
    act(() => seed({ details: details(B, makeSteps(5000, 'B')) }));
    expect(screen.getByText('B-0')).toBeTruthy();
    expect(screen.queryByText(/^A-/)).toBeNull();
  });

  it('P6: сведения о сессии (Шагов, Идентификатор) по-прежнему на месте', () => {
    seed({ detailsStatus: 'success', details: details(A) });
    render(<SessionPane />);
    expect(within(pane()).getByText('Шагов').nextElementSibling?.textContent).toBe('40');
    expect(within(pane()).getByRole('heading', { name: `Сессия ${A.slice(0, 8)}` })).toBeTruthy();
  });
});
