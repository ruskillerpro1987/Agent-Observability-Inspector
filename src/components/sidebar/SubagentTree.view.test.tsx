// @vitest-environment jsdom
import '../../../tests/_guard.mjs';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { chain, LEAF_A, LEAF_B, listOf, OTHER, sess, TOP } from '../../../tests/_sidebar_helpers';
import { formatSessionTime } from './sessionView';
import { buildSessionTree } from './sessionTree';
import { SubagentTree } from './SubagentTree';

afterEach(cleanup);

const noop = () => {};

describe('SubagentTree: 7.2-A строка, метаданные, title, nodes, forceExpanded', () => {
  it('отображает название, дату (через formatSessionTime), проект, шаги (stepCounts приоритетнее info.step_count), размер и id8', () => {
    const ms = 1794605961658;
    const expectedTime = formatSessionTime(ms, -new Date(ms).getTimezoneOffset());
    const id = '12345678-aaaa-4000-8000-000000000001';
    const list = listOf(
      [
        sess(id, {
          db_size_bytes: 2048,
          info: {
            title: 'Аудит релиза',
            preview: 'Превью',
            step_count: 15,
            last_modified_unix_ms: ms,
            workspace_uris: ['file:///f%3A/AI/Antigravity'],
            agent_name: 'Agent',
            parent_conversation_id: null,
          },
        }),
      ],
      [id],
    );

    const { rerender } = render(<SubagentTree list={list} selectedId={null} onSelect={noop} />);
    const btn = screen.getByRole('button');
    const titleSpan = btn.querySelector('.session-title');
    const metaSpan = btn.querySelector('.session-meta');
    expect(titleSpan?.textContent).toBe('Аудит релиза');
    expect(metaSpan?.textContent).toBe(
      `${expectedTime} · Antigravity · шагов: 15 · 2.0 КБ · 12345678`,
    );

    rerender(
      <SubagentTree
        list={list}
        selectedId={null}
        onSelect={noop}
        stepCounts={new Map([[id, 99]])}
      />,
    );
    expect(btn.querySelector('.session-meta')?.textContent).toBe(
      `${expectedTime} · Antigravity · шагов: 99 · 2.0 КБ · 12345678`,
    );
  });

  it('без названия показывает «Без названия», а в title кнопки — только cascade_id; с названием — полное название без обрезки до 120 + \\n + id', () => {
    const longTitle = `${'Я'.repeat(130)} финал`;
    const idNamed = 'aaaaaaaa-1111-2222-3333-444444444444';
    const idBare = 'bbbbbbbb-1111-2222-3333-444444444444';
    const list = listOf(
      [
        sess(idNamed, {
          info: {
            title: `  ${longTitle}  `,
            preview: '',
            step_count: 1,
            last_modified_unix_ms: 1000,
            workspace_uris: [],
            agent_name: '',
            parent_conversation_id: null,
          },
        }),
        sess(idBare),
      ],
      [idNamed, idBare],
    );

    render(<SubagentTree list={list} selectedId={null} onSelect={noop} />);
    const buttons = screen.getAllByRole('button');
    expect(buttons[0].querySelector('.session-title')?.textContent).toBe(
      `${longTitle.slice(0, 120)}…`,
    );
    expect(buttons[0].getAttribute('title')).toBe(`${longTitle}\n${idNamed}`);
    expect(buttons[1].querySelector('.session-title')?.textContent).toBe('Без названия');
    expect(buttons[1].getAttribute('title')).toBe(idBare);
  });

  it('свойство nodes рисуется вместо buildSessionTree(list)', () => {
    const full = chain();
    const customNodes = buildSessionTree(full).filter((n) => n.session.cascade_id === OTHER);
    render(<SubagentTree list={full} nodes={customNodes} selectedId={null} onSelect={noop} />);
    const items = screen.getAllByRole('treeitem');
    expect(items).toHaveLength(1);
    expect(items[0].querySelector('.session-meta')?.textContent).toContain(OTHER.slice(0, 8));
  });

  it('forceExpanded принудительно раскрывает указанные узлы, видимое раскрытие = expandedIds ∪ forceExpanded', () => {
    const full = chain();
    const { rerender } = render(
      <SubagentTree
        list={full}
        selectedId={null}
        onSelect={noop}
        forceExpanded={new Set([TOP])}
      />,
    );
    // TOP раскрыт через forceExpanded → видны TOP, MID, OTHER
    expect(screen.getAllByRole('treeitem')).toHaveLength(3);
    expect(screen.getAllByRole('treeitem')[0].getAttribute('aria-expanded')).toBe('true');

    // Раскроем вручную MID (добавится в expandedIds)
    const midItem = screen.getAllByRole('treeitem')[1];
    fireEvent.click(within(midItem).getByRole('button', { name: 'Развернуть' }));
    expect(screen.getAllByRole('treeitem')).toHaveLength(5);

    // Снимаем forceExpanded: TOP не был в expandedIds → сворачивается, но если снова раскрыть TOP, MID всё ещё в expandedIds
    rerender(
      <SubagentTree
        list={full}
        selectedId={null}
        onSelect={noop}
        forceExpanded={new Set()}
      />,
    );
    expect(screen.getAllByRole('treeitem')).toHaveLength(2);
    fireEvent.click(screen.getByRole('button', { name: 'Развернуть' }));
    expect(screen.getAllByRole('treeitem')).toHaveLength(5);
    expect(LEAF_A && LEAF_B).toBeTruthy();
  });
});
