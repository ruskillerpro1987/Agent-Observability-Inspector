// @vitest-environment jsdom
// Раскладка секции «Открытый файл» и отступы дерева (правки по живой проверке, шаг 2.3).
// Написаны верификатором; агент не имеет права их менять.
import '../../../tests/_guard.mjs';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { chain, LEAF_A, MID, TOP } from '../../../tests/_sidebar_helpers';
import type { SessionDetails } from '../../types/sessions';
import { useSessionStore } from '../../store/useSessionStore';
import { SessionSidebar } from './SessionSidebar';
import { SubagentTree } from './SubagentTree';

const FILE_ID = 'f00dcafe-1111-4222-8333-444455556666';
const FILE = 'D:\\Мои сессии\\7363ff4a-5f34-40b5-85c8-0b899c254816.db';

function details(id: string, steps: number): SessionDetails {
  return {
    cascade_id: id,
    trajectory: { trajectory_id: `t-${id}`, cascade_id: id, trajectory_type: 4, source: 1 },
    parent_cascade_id: null,
    parent_missing: false,
    step_count: steps,
    steps: [],
  };
}

beforeEach(() => {
  useSessionStore.setState(useSessionStore.getInitialState(), true);
  useSessionStore.setState({ loadSessions: vi.fn().mockResolvedValue(undefined), listStatus: 'success', list: chain() });
});
afterEach(cleanup);

describe('SessionSidebar: секция «Открытый файл» не слипается', () => {
  it('L1: имя файла, короткий id и «шагов: N» лежат в трёх разных блоках (p/div), а не подряд в одной строке', () => {
    useSessionStore.setState({
      selectedId: FILE_ID,
      openedFile: { path: FILE, cascadeId: FILE_ID },
      detailsStatus: 'success',
      details: details(FILE_ID, 103),
    });
    render(<SessionSidebar />);
    const section = screen.getByRole('region', { name: 'Открытый файл' });
    const blockOf = (el: HTMLElement) => el.closest('p, div, li, dd, dt');
    const name = within(section).getByText('7363ff4a-5f34-40b5-85c8-0b899c254816.db');
    const id = within(section).getByText(FILE_ID.slice(0, 8));
    const steps = within(section).getByText('шагов: 103');
    const blocks = [blockOf(name), blockOf(id), blockOf(steps)];
    blocks.forEach((b) => {
      expect(b).not.toBeNull();
      expect(b).not.toBe(section);
      expect(section.contains(b)).toBe(true);
    });
    expect(new Set(blocks).size).toBe(3);
  });

  it('L2: порядок в секции: имя, id, шаги, затем кнопка «Закрыть файл»', () => {
    useSessionStore.setState({
      selectedId: FILE_ID,
      openedFile: { path: FILE, cascadeId: FILE_ID },
      detailsStatus: 'success',
      details: details(FILE_ID, 5),
    });
    render(<SessionSidebar />);
    const section = screen.getByRole('region', { name: 'Открытый файл' });
    const t = section.textContent ?? '';
    const order = ['7363ff4a-5f34-40b5-85c8-0b899c254816.db', FILE_ID.slice(0, 8), 'шагов: 5', 'Закрыть файл'].map((x) => t.indexOf(x));
    expect(order.every((i) => i >= 0)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });

  it('L3: без деталей блока «шагов» нет вовсе (пустого абзаца не остаётся)', () => {
    useSessionStore.setState({ selectedId: FILE_ID, openedFile: { path: FILE, cascadeId: FILE_ID }, detailsStatus: 'loading', details: null });
    render(<SessionSidebar />);
    const section = screen.getByRole('region', { name: 'Открытый файл' });
    expect(section.querySelectorAll('p')).toHaveLength(2);
  });

  it('L4: кнопка «Закрыть файл» по-прежнему вызывает clearSelection', () => {
    const clearSelection = vi.fn();
    useSessionStore.setState({ clearSelection, selectedId: FILE_ID, openedFile: { path: FILE, cascadeId: FILE_ID } });
    render(<SessionSidebar />);
    fireEvent.click(screen.getByRole('button', { name: 'Закрыть файл' }));
    expect(clearSelection).toHaveBeenCalledTimes(1);
  });
});

describe('SubagentTree: отступы по глубине', () => {
  it('L5: отступ слева = 16px на уровень вложенности (корень 0, потомок 16, правнук 32)', () => {
    render(<SubagentTree list={chain()} selectedId={LEAF_A} onSelect={() => {}} />);
    const byLevel = (lvl: number) => screen.getAllByRole('treeitem').filter((li) => li.getAttribute('aria-level') === String(lvl));
    expect(byLevel(1).length).toBeGreaterThan(0);
    byLevel(1).forEach((li) => expect(li.style.marginLeft).toBe('0px'));
    expect(byLevel(2).length).toBe(1);
    byLevel(2).forEach((li) => expect(li.style.marginLeft).toBe('16px'));
    expect(byLevel(3).length).toBe(2);
    byLevel(3).forEach((li) => expect(li.style.marginLeft).toBe('32px'));
    // sanity: раскрыты именно TOP -> MID
    expect(TOP && MID).toBeTruthy();
  });
});
