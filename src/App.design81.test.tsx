// @vitest-environment jsdom
import '../tests/_guard.mjs';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('./components/sidebar/SessionSidebar', () => ({
  SessionSidebar: () => (
    <aside aria-label="Боковая панель сессий">
      <p>sidebar</p>
    </aside>
  ),
}));
vi.mock('./components/session/SessionPane', () => ({
  SessionPane: () => (
    <section aria-label="Выбранная сессия">
      <p>pane</p>
    </section>
  ),
}));

import App from './App';
import { SubagentTree } from './components/sidebar/SubagentTree';
import { useLayoutStore } from './store/useLayoutStore';
import { useSessionStore } from './store/useSessionStore';
import { chain, LEAF_A, OTHER, TOP } from '../tests/_sidebar_helpers';

let RealSessionSidebar: typeof import('./components/sidebar/SessionSidebar').SessionSidebar;

beforeAll(async () => {
  const mod = await vi.importActual<typeof import('./components/sidebar/SessionSidebar')>(
    './components/sidebar/SessionSidebar',
  );
  RealSessionSidebar = mod.SessionSidebar;
});

beforeEach(() => {
  window.localStorage.clear();
  useLayoutStore.getState().reset();
  window.localStorage.clear();
  useSessionStore.setState(useSessionStore.getInitialState(), true);
  document.documentElement.removeAttribute('data-theme');
  document.documentElement.removeAttribute('style');
});

afterEach(() => {
  cleanup();
  useSessionStore.setState(useSessionStore.getInitialState(), true);
});

const noop = () => {};

describe('Разметка шага 8.1 — 4.1: App.tsx', () => {
  it('у header шапки окна класс app-header, и этот класс ровно у одного элемента во всём окне', () => {
    const { container } = render(<App />);
    const main = container.querySelector('main.container');
    expect(main).not.toBeNull();

    const header = main!.querySelector(':scope > header');
    expect(header).not.toBeNull();
    expect(header!.classList.contains('app-header')).toBe(true);
    // с шага 8.8 названия в шапке нет — его показывает строка заголовка окна
    expect(within(header as HTMLElement).queryByRole('heading', { level: 1 })).toBeNull();
    expect(header!.querySelector('.header-controls')).not.toBeNull();

    const allAppHeaders = container.querySelectorAll('.app-header');
    expect(allAppHeaders).toHaveLength(1);
    expect(allAppHeaders[0]).toBe(header);
  });
});

describe('Разметка шага 8.1 — 4.1: SessionSidebar.tsx', () => {
  beforeEach(() => {
    useSessionStore.setState({
      listStatus: 'success',
      list: chain(),
      loadSessions: vi.fn().mockResolvedValue(undefined),
      selectSession: vi.fn().mockResolvedValue(undefined),
    });
  });

  it('у aside «Боковая панель сессий» класс sidebar', () => {
    render(<RealSessionSidebar />);
    const aside = screen.getByRole('complementary', { name: 'Боковая панель сессий' });
    expect(aside.tagName).toBe('ASIDE');
    expect(aside.classList.contains('sidebar')).toBe(true);
  });

  it('первый элемент aside — div.sidebar-head с h2 «Сессии» и обеими кнопками', () => {
    render(<RealSessionSidebar />);
    const aside = screen.getByRole('complementary', { name: 'Боковая панель сессий' });
    const first = aside.firstElementChild as HTMLElement | null;
    expect(first).not.toBeNull();
    expect(first!.tagName).toBe('DIV');
    expect(first!.classList.contains('sidebar-head')).toBe(true);

    const heading = within(first!).getByRole('heading', { level: 2 });
    expect(heading.textContent).toBe('Сессии');

    const buttons = within(first!).getAllByRole('button');
    expect(buttons).toHaveLength(2);
    expect(within(first!).getByRole('button', { name: 'Обновить список' }).textContent).toBe(
      'Обновить список',
    );
    expect(within(first!).getByRole('button', { name: 'Открыть файл .db' }).textContent).toBe(
      'Открыть .db…',
    );
  });
});

describe('Разметка шага 8.1 — 4.1: SubagentTree.tsx', () => {
  it('у сессии с детьми кнопка раскрытия tree-toggle и кнопка выбора tree-row с .session-title и .session-meta', () => {
    render(<SubagentTree list={chain()} selectedId={null} onSelect={noop} />);
    const [topItem] = screen.getAllByRole('treeitem');

    const toggle = topItem.querySelector(':scope > button.tree-toggle');
    expect(toggle).not.toBeNull();
    expect(toggle!.getAttribute('type')).toBe('button');
    expect(toggle!.getAttribute('aria-label')).toBe('Развернуть');

    const row = topItem.querySelector(':scope > button.tree-row');
    expect(row).not.toBeNull();
    expect(row!.getAttribute('type')).toBe('button');
    expect(row!.querySelector('.session-title')).not.toBeNull();
    expect(row!.querySelector('.session-meta')).not.toBeNull();

    expect(within(topItem).getAllByRole('button')).toEqual([toggle, row]);
  });

  it('у сессии без детей ровно одна кнопка tree-row и нет tree-toggle', () => {
    render(<SubagentTree list={chain()} selectedId={null} onSelect={noop} />);
    const [, otherItem] = screen.getAllByRole('treeitem');

    expect(otherItem.querySelector('.tree-toggle')).toBeNull();
    const buttons = within(otherItem).getAllByRole('button');
    expect(buttons).toHaveLength(1);
    expect(buttons[0].classList.contains('tree-row')).toBe(true);
    expect(buttons[0].parentElement).toBe(otherItem);
    expect(buttons[0].querySelector('.session-title')).not.toBeNull();
    expect(buttons[0].querySelector('.session-meta')).not.toBeNull();
  });

  it('после раскрытия у детей те же классы (tree-toggle у узла с детьми, tree-row у всех, без tree-toggle у листьев)', () => {
    render(<SubagentTree list={chain()} selectedId={null} onSelect={noop} />);
    fireEvent.click(screen.getByRole('button', { name: 'Развернуть' }));

    const afterFirstExpand = screen.getAllByRole('treeitem');
    expect(afterFirstExpand).toHaveLength(3);
    const [topExpanded, midItem] = afterFirstExpand;

    const topToggle = topExpanded.querySelector(':scope > button.tree-toggle');
    expect(topToggle).not.toBeNull();
    expect(topToggle!.getAttribute('aria-label')).toBe('Свернуть');

    const midToggle = midItem.querySelector(':scope > button.tree-toggle');
    const midRow = midItem.querySelector(':scope > button.tree-row');
    expect(midToggle).not.toBeNull();
    expect(midRow).not.toBeNull();
    expect(midRow!.querySelector('.session-title')).not.toBeNull();
    expect(midRow!.querySelector('.session-meta')).not.toBeNull();

    fireEvent.click(midToggle!);
    const allItems = screen.getAllByRole('treeitem');
    expect(allItems).toHaveLength(5);

    for (const leafItem of [allItems[2], allItems[3]]) {
      expect(leafItem.querySelector('.tree-toggle')).toBeNull();
      const buttons = within(leafItem).getAllByRole('button');
      expect(buttons).toHaveLength(1);
      expect(buttons[0].classList.contains('tree-row')).toBe(true);
      expect(buttons[0].parentElement).toBe(leafItem);
      expect(buttons[0].querySelector('.session-title')).not.toBeNull();
      expect(buttons[0].querySelector('.session-meta')).not.toBeNull();
    }
  });

  it('выбранная сессия: aria-selected="true" у treeitem, где button.tree-row — прямой ребёнок', () => {
    for (const id of [TOP, OTHER, LEAF_A]) {
      const { container, unmount } = render(
        <SubagentTree list={chain()} selectedId={id} onSelect={noop} />,
      );
      const selectedItems = container.querySelectorAll('[role="treeitem"][aria-selected="true"]');
      expect(selectedItems).toHaveLength(1);

      const directRow = container.querySelector('[role="treeitem"][aria-selected="true"] > .tree-row');
      expect(directRow).not.toBeNull();
      expect(directRow!.tagName).toBe('BUTTON');
      expect(directRow!.parentElement).toBe(selectedItems[0]);
      expect(directRow!.querySelector('.session-title')).not.toBeNull();
      expect(directRow!.querySelector('.session-meta')).not.toBeNull();
      unmount();
    }
  });
});
