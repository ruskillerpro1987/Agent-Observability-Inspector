// @vitest-environment jsdom
// Структура центральной панели для вёрстки «лента занимает остаток высоты» (шаг 2.5-C). Написано верификатором.
// Правила App.css адресуют детей секции напрямую (.layout > section > …), поэтому вложенность важна.
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useSessionStore } from '../../store/useSessionStore';
import { SessionPane } from './SessionPane';

vi.mock('../stream/StepStream', () => ({
  StepStream: () => <div role="list" aria-label="Лента шагов" data-testid="stream" />,
}));

const ID = '6c8c9cd8-f549-4add-938c-9611919cb1f7';
const seed = () =>
  useSessionStore.setState({
    detailsStatus: 'success',
    details: {
      cascade_id: ID,
      trajectory: { trajectory_id: 't', cascade_id: ID, trajectory_type: 4, source: 1 },
      parent_cascade_id: null,
      parent_missing: false,
      step_count: 3,
      steps: [],
    },
  } as never);
const pane = () => screen.getByRole('region', { name: 'Выбранная сессия' });

beforeEach(() => useSessionStore.setState(useSessionStore.getInitialState(), true));
afterEach(cleanup);

describe('SessionPane: структура для вёрстки', () => {
  it('L1: заголовок, список сведений и лента — прямые дети секции (не в обёртках)', () => {
    seed();
    render(<SessionPane />);
    const p = pane();
    expect(p.querySelector('h2')?.parentElement).toBe(p);
    expect(p.querySelector('dl')?.parentElement).toBe(p);
    expect(screen.getByTestId('stream').parentElement).toBe(p);
  });
  it('L2: лента — последний ребёнок секции, после сведений', () => {
    seed();
    render(<SessionPane />);
    expect(pane().lastElementChild).toBe(screen.getByTestId('stream'));
  });
  it('L3: на самой секции нет inline-размеров (высоту задаёт только App.css)', () => {
    seed();
    render(<SessionPane />);
    const st = (pane() as HTMLElement).style;
    expect(st.height).toBe('');
    expect(st.maxHeight).toBe('');
    expect(st.minHeight).toBe('');
    expect(st.overflow).toBe('');
  });
  it('L4: ровно один элемент с role=list внутри панели', () => {
    seed();
    render(<SessionPane />);
    expect(pane().querySelectorAll('[role="list"]')).toHaveLength(1);
  });
});
