// @vitest-environment jsdom
// Тесты панели выбранной сессии (шаг 2.2-C). Написаны верификатором; агент не имеет права их менять.
import '../../../tests/_guard.mjs';
import { act, cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { useSessionStore } from '../../store/useSessionStore';
import type { SessionDetails } from '../../types/sessions';
import { SessionPane } from './SessionPane';

const ID = '6c8c9cd8-f549-4add-938c-9611919cb1f7';
const PARENT = '4dddb7de-e5f3-4ae6-8f09-385d50447ff2';

function details(over: Partial<SessionDetails> = {}): SessionDetails {
  return {
    cascade_id: ID,
    trajectory: { trajectory_id: 'traj-xyz', cascade_id: ID, trajectory_type: 4, source: 1 },
    parent_cascade_id: null,
    parent_missing: false,
    step_count: 380,
    steps: [],
    ...over,
  };
}

type Seed = Partial<ReturnType<typeof useSessionStore.getState>>;
const seed = (s: Seed) => useSessionStore.setState(s);
const pane = () => screen.getByRole('region', { name: 'Выбранная сессия' });

/** Значение <dd> по тексту <dt>. */
function value(label: string): string {
  const dt = within(pane()).getByText(label, { selector: 'dt' });
  const dd = dt.nextElementSibling;
  expect(dd?.tagName).toBe('DD');
  return dd?.textContent ?? '';
}

beforeEach(() => {
  useSessionStore.setState(useSessionStore.getInitialState(), true);
});

afterEach(() => {
  cleanup();
  useSessionStore.setState(useSessionStore.getInitialState(), true);
});

describe('SessionPane: состояния', () => {
  it('C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка', () => {
    render(<SessionPane />);
    expect(pane().textContent).toBe('Выберите сессию в списке слева или откройте файл .db');
    expect(screen.queryByRole('status')).toBeNull();
    expect(screen.queryByRole('alert')).toBeNull();
    expect(screen.queryByRole('heading')).toBeNull();
  });

  it('C2: загрузка: role="status" «Загрузка сессии…», подсказки и данных нет', () => {
    seed({ detailsStatus: 'loading', details: null, selectedId: ID });
    render(<SessionPane />);
    expect(screen.getByRole('status').textContent).toBe('Загрузка сессии…');
    expect(pane().textContent).toBe('Загрузка сессии…');
  });

  it('C3: ошибка: нейтральный текст «Сессия не загружена.» без role="alert" (причину показывает сайдбар)', () => {
    seed({ detailsStatus: 'error', details: null, detailsError: { message: 'boom', code: 'db' } });
    render(<SessionPane />);
    expect(pane().textContent).toBe('Сессия не загружена.');
    expect(screen.queryByRole('alert')).toBeNull();
    expect(pane().textContent).not.toContain('boom');
  });

  it('C4: успех: заголовок с 8 символами id и список с четырьмя полями', () => {
    seed({ detailsStatus: 'success', details: details(), selectedId: ID });
    render(<SessionPane />);
    expect(within(pane()).getByRole('heading', { level: 2 }).textContent).toBe(`Сессия ${ID.slice(0, 8)}`);
    expect(value('Идентификатор сессии')).toBe(ID);
    expect(value('Траектория')).toBe('traj-xyz');
    expect(value('Шагов')).toBe('380');
    expect(value('Родительская сессия')).toBe('нет');
    expect(within(pane()).getAllByRole('term')).toHaveLength(4);
    expect(pane().textContent).not.toContain('Выберите сессию');
  });

  it('C5: ноль шагов показывается как 0, а не пропадает', () => {
    seed({ detailsStatus: 'success', details: details({ step_count: 0 }) });
    render(<SessionPane />);
    expect(value('Шагов')).toBe('0');
  });

  it('C6: родитель известен: показывается его полный id; родитель не найден — id с пометкой', () => {
    seed({ detailsStatus: 'success', details: details({ parent_cascade_id: PARENT, parent_missing: false }) });
    const { unmount } = render(<SessionPane />);
    expect(value('Родительская сессия')).toBe(PARENT);
    unmount();
    seed({ detailsStatus: 'success', details: details({ parent_cascade_id: PARENT, parent_missing: true }) });
    render(<SessionPane />);
    expect(value('Родительская сессия')).toBe(`${PARENT} (не найдена)`);
  });

  it('C7: панель реагирует на смену состояния стора без перемонтирования', () => {
    render(<SessionPane />);
    expect(pane().textContent).toContain('Выберите сессию');
    act(() => seed({ detailsStatus: 'loading', details: null }));
    expect(screen.getByRole('status')).toBeTruthy();
    act(() => seed({ detailsStatus: 'success', details: details() }));
    expect(value('Шагов')).toBe('380');
    act(() => seed({ detailsStatus: 'idle', details: null }));
    expect(pane().textContent).toContain('Выберите сессию');
  });
});
