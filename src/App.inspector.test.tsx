// @vitest-environment jsdom
// Правая панель приложения показывает подробности выбранного шага (шаг 2.4-B1). Написаны верификатором; агент не имеет права их менять.
import '../tests/_guard.mjs';
import { act, cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { makeSteps } from '../tests/_stream_helpers';

vi.mock('./components/sidebar/SessionSidebar', () => ({
  SessionSidebar: () => <aside aria-label="Боковая панель сессий" />,
}));
vi.mock('./components/session/SessionPane', () => ({
  SessionPane: () => <section aria-label="Выбранная сессия" />,
}));

import App from './App';
import { useLayoutStore } from './store/useLayoutStore';
import { useSessionStore } from './store/useSessionStore';

const insp = () => screen.getByRole('complementary', { name: 'Инспектор' });
beforeEach(() => {
  window.localStorage.clear();
  useLayoutStore.getState().reset();
  useSessionStore.setState(useSessionStore.getInitialState(), true);
  (window as unknown as { matchMedia: unknown }).matchMedia = vi.fn(() => ({ matches: false, addEventListener() {}, removeEventListener() {} }));
});
afterEach(cleanup);

describe('App: инспектор справа', () => {
  it('N1: без выбора — заголовок «Инспектор» и подсказка', () => {
    render(<App />);
    expect(within(insp()).getByRole('heading', { level: 2 }).textContent).toBe('Инспектор');
    expect(insp().textContent).toBe('ИнспекторПодробности шага появятся здесь');
  });
  it('N2: после выбора шага в панели «Инспектор» появляется его карточка, подсказка исчезает', () => {
    const steps = makeSteps(5);
    useSessionStore.setState({
      details: { cascade_id: 'c', trajectory: { trajectory_id: 't', cascade_id: 'c', trajectory_type: 4, source: 1 }, parent_cascade_id: null, parent_missing: false, step_count: 5, steps },
      detailsStatus: 'success',
    } as never);
    render(<App />);
    act(() => useSessionStore.getState().selectStep(3));
    expect(within(insp()).getByRole('article', { name: 'Шаг 3' })).toBeTruthy();
    expect(within(insp()).queryByText('Подробности шага появятся здесь')).toBeNull();
    expect(within(insp()).getByRole('heading', { level: 2 }).textContent).toBe('Инспектор');
  });
  it('N3: карточка выбранного шага находится только в правой панели (не в центре и не слева)', () => {
    const steps = makeSteps(5);
    useSessionStore.setState({
      details: { cascade_id: 'c', trajectory: { trajectory_id: 't', cascade_id: 'c', trajectory_type: 4, source: 1 }, parent_cascade_id: null, parent_missing: false, step_count: 5, steps },
      detailsStatus: 'success',
    } as never);
    render(<App />);
    act(() => useSessionStore.getState().selectStep(1));
    expect(screen.getAllByRole('article')).toHaveLength(1);
    expect(insp().contains(screen.getByRole('article'))).toBe(true);
  });
});
