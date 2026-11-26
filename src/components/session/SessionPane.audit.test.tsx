// @vitest-environment jsdom
// Переключатель «Лента / Аудит» в центральной панели (шаг 2.10). Написано верификатором.
import '../../../tests/_guard.mjs';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useSessionStore } from '../../store/useSessionStore';
import { SessionPane } from './SessionPane';

vi.mock('../stream/StepStream', () => ({
  StepStream: () => <div role="list" aria-label="Лента шагов" data-testid="stream" />,
}));
vi.mock('../audit/AuditPanel', () => ({
  AuditPanel: ({ steps, sessionId }: { steps: unknown[]; sessionId: string }) => (
    <div className="audit-panel" data-testid="audit" data-sid={sessionId} data-n={steps.length} />
  ),
}));

const A = '6c8c9cd8-f549-4add-938c-9611919cb1f7';
const B = 'bbbbbbbb-f549-4add-938c-9611919cb1f7';
const seed = (id: string, steps: unknown[] = [{ idx: 1, tool_result: null }, { idx: 2, tool_result: null }]) =>
  useSessionStore.setState({
    detailsStatus: 'success',
    details: { cascade_id: id, trajectory: { trajectory_id: 't', cascade_id: id, trajectory_type: 4, source: 1 }, parent_cascade_id: null, parent_missing: false, step_count: steps.length, steps },
  } as never);
const pane = () => screen.getByRole('region', { name: 'Выбранная сессия' });
const btn = (n: string) => screen.getByRole('button', { name: n });

beforeEach(() => useSessionStore.setState(useSessionStore.getInitialState(), true));
afterEach(cleanup);

describe('SessionPane: переключатель вида', () => {
  it('V1: по умолчанию «Лента» нажата, «Аудит» нет; видна лента, аудита нет', () => {
    seed(A);
    render(<SessionPane />);
    expect(btn('Лента').getAttribute('aria-pressed')).toBe('true');
    expect(btn('Аудит').getAttribute('aria-pressed')).toBe('false');
    expect(screen.getByTestId('stream')).toBeTruthy();
    expect(screen.queryByTestId('audit')).toBeNull();
  });
  it('V2: «Аудит» показывает страницу аудита вместо ленты, с шагами и идентификатором сессии', () => {
    seed(A);
    render(<SessionPane />);
    fireEvent.click(btn('Аудит'));
    expect(btn('Аудит').getAttribute('aria-pressed')).toBe('true');
    expect(btn('Лента').getAttribute('aria-pressed')).toBe('false');
    expect(screen.queryByTestId('stream')).toBeNull();
    const a = screen.getByTestId('audit');
    expect(a.dataset.sid).toBe(A);
    expect(a.dataset.n).toBe('2');
  });
  it('V3: обратно на «Ленту»', () => {
    seed(A);
    render(<SessionPane />);
    fireEvent.click(btn('Аудит'));
    fireEvent.click(btn('Лента'));
    expect(screen.getByTestId('stream')).toBeTruthy();
    expect(screen.queryByTestId('audit')).toBeNull();
    expect(btn('Лента').getAttribute('aria-pressed')).toBe('true');
  });
  it('V4: повторное нажатие на уже выбранный вид ничего не меняет', () => {
    seed(A);
    render(<SessionPane />);
    fireEvent.click(btn('Лента'));
    expect(screen.getByTestId('stream')).toBeTruthy();
    fireEvent.click(btn('Аудит'));
    fireEvent.click(btn('Аудит'));
    expect(screen.getByTestId('audit')).toBeTruthy();
  });
  it('V5: кнопки собраны в группу «Вид сессии», порядок: Лента, Аудит, Файлы (шаг 4.2-B)', () => {
    seed(A);
    render(<SessionPane />);
    const g = screen.getByRole('group', { name: 'Вид сессии' });
    expect([...g.querySelectorAll('button')].map((b) => b.textContent)).toEqual(['Лента', 'Аудит', 'Файлы']);
    expect(g.classList.contains('view-switch')).toBe(true);
  });
  it('V6: при смене сессии вид возвращается на «Ленту»', () => {
    seed(A);
    render(<SessionPane />);
    fireEvent.click(btn('Аудит'));
    expect(screen.getByTestId('audit')).toBeTruthy();
    act(() => seed(B));
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe('Сессия bbbbbbbb');
    expect(screen.getByTestId('stream')).toBeTruthy();
    expect(screen.queryByTestId('audit')).toBeNull();
    expect(btn('Лента').getAttribute('aria-pressed')).toBe('true');
  });
  it('V7: пока сессия та же, обновление данных не сбрасывает вид', () => {
    seed(A);
    render(<SessionPane />);
    fireEvent.click(btn('Аудит'));
    act(() => seed(A, [{ idx: 1, tool_result: null }, { idx: 2, tool_result: null }, { idx: 3, tool_result: null }]));
    expect(screen.getByTestId('audit').dataset.n).toBe('3');
  });
  it('V8: переключателя нет, пока сессия не загружена (пусто, загрузка, ошибка)', () => {
    const { unmount } = render(<SessionPane />);
    expect(screen.queryByRole('group', { name: 'Вид сессии' })).toBeNull();
    unmount();
    useSessionStore.setState({ detailsStatus: 'loading' } as never);
    render(<SessionPane />);
    expect(screen.queryByRole('group', { name: 'Вид сессии' })).toBeNull();
  });
});

describe('SessionPane: структура для вёрстки с аудитом', () => {
  it('W1: в виде «Аудит» страница — прямой ребёнок секции и последний; h2 и dl тоже прямые', () => {
    seed(A);
    render(<SessionPane />);
    fireEvent.click(btn('Аудит'));
    const p = pane();
    expect(screen.getByTestId('audit').parentElement).toBe(p);
    expect(p.lastElementChild).toBe(screen.getByTestId('audit'));
    expect(p.querySelector('h2')?.parentElement).toBe(p);
    expect(p.querySelector('dl')?.parentElement).toBe(p);
  });
  it('W2: переключатель — прямой ребёнок секции, между шапкой телеметрии (шаг 5.2-B) и содержимым, в обоих видах; кнопка сведений — сразу после h2 (шаг 8.2); в «Ленте» после переключателя — строка проблем (шаг 8.10)', () => {
    seed(A);
    render(<SessionPane />);
    for (const v of ['Лента', 'Аудит']) {
      fireEvent.click(btn(v));
      const mark = (c: Element) =>
        c.tagName +
        (c.classList.contains('view-switch') ? '.view-switch' : '') +
        (c.classList.contains('session-info-toggle') ? '.session-info-toggle' : '');
      const kids = [...pane().children].map(mark);
      expect(kids.slice(0, 5)).toEqual(['H2', 'BUTTON.session-info-toggle', 'DL', 'SECTION', 'DIV.view-switch']);
      expect(kids).toHaveLength(v === 'Лента' ? 7 : 6);
      expect(pane().children[3].getAttribute('aria-label')).toBe('Телеметрия модели');
      if (v === 'Лента') {
        expect(pane().children[5].className).toBe('problem-nav');
      }
    }
  });
  it('W3: в виде «Лента» лента — последний ребёнок, список ровно один, у секции нет встроенных размеров', () => {
    seed(A);
    render(<SessionPane />);
    expect(pane().lastElementChild).toBe(screen.getByTestId('stream'));
    expect(pane().querySelectorAll('[role="list"]')).toHaveLength(1);
    expect(pane().getAttribute('style')).toBeNull();
  });
});
