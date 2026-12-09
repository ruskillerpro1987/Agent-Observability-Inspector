// @vitest-environment jsdom
import '../../../tests/_guard.mjs';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi, type Mock } from 'vitest';
import { listOf, sess, sub } from '../../../tests/_sidebar_helpers';
import { useSessionStore } from '../../store/useSessionStore';
import type { SessionSummary } from '../../types/sessions';
import { SessionSidebar } from './SessionSidebar';

let loadSessions: Mock<(...args: any[]) => any>;
let selectSession: Mock<(...args: any[]) => any>;

function mkSess(
  id: string,
  title: string,
  ms: number,
  projectUri: string | null,
  over: Partial<SessionSummary> = {},
): SessionSummary {
  return sess(id, {
    ...over,
    info: {
      title,
      preview: '',
      step_count: 3,
      last_modified_unix_ms: ms,
      workspace_uris: projectUri ? [projectUri] : [],
      agent_name: 'DeepCoder',
      parent_conversation_id: null,
    },
  });
}

function buildSampleList() {
  return listOf(
    [
      mkSess('r-old001', 'Яблоко старое', 1000, 'file:///f%3A/AI/Beta', {
        child_ids: ['c-sub01'],
      }),
      mkSess('c-sub01', 'Иголка внутри', 1500, 'file:///f%3A/AI/ChildOnly', {
        parent_cascade_id: 'r-old001',
        subagent: sub('Исследователь', 'research', 'alive'),
      }),
      mkSess('r-mid002', 'Абрикос средний', 2000, 'file:///f%3A/AI/Alpha'),
      mkSess('r-new003', 'Груша новая', 3000, null),
    ],
    ['r-old001', 'r-mid002', 'r-new003'],
  );
}

const titlesInTree = () =>
  screen
    .getAllByRole('treeitem')
    .map((li) => li.querySelector('.session-title')?.textContent ?? '');

beforeEach(() => {
  loadSessions = vi.fn().mockResolvedValue(undefined);
  selectSession = vi.fn().mockResolvedValue(undefined);
  useSessionStore.setState(useSessionStore.getInitialState(), true);
  useSessionStore.setState({
    loadSessions,
    selectSession,
    listStatus: 'success',
    list: buildSampleList(),
  });
});

afterEach(() => {
  cleanup();
  useSessionStore.setState(useSessionStore.getInitialState(), true);
});

describe('SessionSidebar: поиск, сортировка и фильтр по проекту (шаг 7.2-A)', () => {
  it('по умолчанию сортирует корни «Сначала новые»', () => {
    render(<SessionSidebar />);
    const sortSelect = screen.getByLabelText('Сортировка') as HTMLSelectElement;
    expect(sortSelect.value).toBe('newest');
    expect(titlesInTree()).toEqual(['Груша новая', 'Абрикос средний', 'Яблоко старое']);
  });

  it('смена сортировки на «Сначала старые» и «По названию» меняет порядок корней', () => {
    render(<SessionSidebar />);
    const sortSelect = screen.getByLabelText('Сортировка');

    fireEvent.change(sortSelect, { target: { value: 'oldest' } });
    expect(titlesInTree()).toEqual(['Яблоко старое', 'Абрикос средний', 'Груша новая']);

    fireEvent.change(sortSelect, { target: { value: 'title' } });
    expect(titlesInTree()).toEqual(['Абрикос средний', 'Груша новая', 'Яблоко старое']);
  });

  it('поиск показывает «Найдено: N из M» и автоматически раскрывает предка совпавшего ребёнка', () => {
    render(<SessionSidebar />);
    const search = screen.getByLabelText('Поиск сессий');
    fireEvent.change(search, { target: { value: 'иголка' } });

    expect(screen.getByRole('status').textContent).toBe('Найдено: 1 из 4');
    expect(titlesInTree()).toEqual(['Яблоко старое', 'Иголка внутри']);

    fireEvent.change(search, { target: { value: '' } });
    expect(screen.queryByRole('status')).toBeNull();
    expect(titlesInTree()).toEqual(['Груша новая', 'Абрикос средний', 'Яблоко старое']);
  });

  it('если список не пуст, но ничего не совпало — показывает «Ничего не найдено» и не рисует дерево', () => {
    render(<SessionSidebar />);
    fireEvent.change(screen.getByLabelText('Поиск сессий'), {
      target: { value: 'несуществующая строка 999' },
    });

    expect(screen.getByText('Ничего не найдено')).toBeTruthy();
    expect(screen.getByRole('status').textContent).toBe('Найдено: 0 из 4');
    expect(screen.queryByRole('tree')).toBeNull();
  });

  it('список проектов содержит только уникальные проекты корней (отсортированные по ru), и выбор проекта фильтрует список', () => {
    render(<SessionSidebar />);
    const projectSelect = screen.getByLabelText('Проект') as HTMLSelectElement;
    const optionValues = [...within(projectSelect).getAllByRole('option')].map((o) => [
      (o as HTMLOptionElement).value,
      o.textContent,
    ]);
    expect(optionValues).toEqual([
      ['', 'Все проекты'],
      ['Alpha', 'Alpha'],
      ['Beta', 'Beta'],
    ]);

    fireEvent.change(projectSelect, { target: { value: 'Beta' } });
    expect(screen.getByRole('status').textContent).toBe('Найдено: 2 из 4');
    expect(titlesInTree()).toEqual(['Яблоко старое']);
  });

  it('выбранная сессия остаётся выбранной в сторе и после сброса фильтра снова подсвечена', () => {
    useSessionStore.setState({ selectedId: 'r-new003' });
    render(<SessionSidebar />);

    const projectSelect = screen.getByLabelText('Проект');
    fireEvent.change(projectSelect, { target: { value: 'Alpha' } });
    expect(titlesInTree()).toEqual(['Абрикос средний']);
    expect(useSessionStore.getState().selectedId).toBe('r-new003');

    fireEvent.change(projectSelect, { target: { value: '' } });
    const items = screen.getAllByRole('treeitem');
    expect(items[0].getAttribute('aria-selected')).toBe('true');
  });
});
