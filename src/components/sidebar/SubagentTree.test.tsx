// @vitest-environment jsdom
// Тесты дерева сессий (шаг 2.2). Написаны верификатором; агент не имеет права их менять.
import '../../../tests/_guard.mjs';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { chain, LEAF_A, LEAF_B, listOf, MID, OTHER, sess, sub, TOP } from '../../../tests/_sidebar_helpers';
import { formatBytes } from './formatBytes';
import { SubagentTree } from './SubagentTree';
import { ancestorIds } from './sessionTree';

afterEach(cleanup);

const noop = () => {};
const items = () => screen.queryAllByRole('treeitem');
const idsShort = (ids: string[]) => ids.map((i) => i.slice(0, 8));

/** Короткие id (первые 8 символов) в порядке показа. */
function shownShortIds(): string[] {
  return items().map((li) => {
    const text = within(li).getAllByRole('button').find((b) => b.getAttribute('aria-label') === null)?.textContent ?? '';
    return text.slice(0, 8);
  });
}

describe('formatBytes', () => {
  it('F1: границы форматирования', () => {
    expect(formatBytes(0)).toBe('0 Б');
    expect(formatBytes(1023)).toBe('1023 Б');
    expect(formatBytes(1024)).toBe('1.0 КБ');
    expect(formatBytes(622592)).toBe('608.0 КБ');
    expect(formatBytes(1024 * 1024 - 1)).toBe('1024.0 КБ');
    expect(formatBytes(1024 * 1024)).toBe('1.0 МБ');
    expect(formatBytes(1536 * 1024)).toBe('1.5 МБ');
  });
});

describe('SubagentTree: структура', () => {
  it('T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)', () => {
    render(<SubagentTree list={chain()} selectedId={null} onSelect={noop} />);
    expect(screen.getByRole('tree', { name: 'Дерево сессий' })).toBeTruthy();
    expect(items()).toHaveLength(2);
    expect(shownShortIds()).toEqual(idsShort([TOP, OTHER]));
    for (const li of items()) expect(li.getAttribute('aria-level')).toBe('1');
  });

  it('T2: порядок корней берётся из root_ids, а не из порядка sessions', () => {
    const list = chain();
    const reversed = { ...list, root_ids: [OTHER, TOP] };
    render(<SubagentTree list={reversed} selectedId={null} onSelect={noop} />);
    expect(shownShortIds()).toEqual(idsShort([OTHER, TOP]));
  });

  it('T3: узел с детьми: aria-expanded="false" и кнопка «Развернуть»; лист: ни aria-expanded, ни кнопки раскрытия', () => {
    render(<SubagentTree list={chain()} selectedId={null} onSelect={noop} />);
    const [top, other] = items();
    expect(top.getAttribute('aria-expanded')).toBe('false');
    expect(within(top).getByRole('button', { name: 'Развернуть' })).toBeTruthy();
    expect(other.hasAttribute('aria-expanded')).toBe(false);
    expect(within(other).queryByRole('button', { name: 'Развернуть' })).toBeNull();
    expect(within(other).queryByRole('button', { name: 'Свернуть' })).toBeNull();
  });

  it('T4: раскрытие показывает детей в порядке child_ids с aria-level на 1 глубже; повторный клик скрывает', () => {
    render(<SubagentTree list={chain()} selectedId={null} onSelect={noop} />);
    fireEvent.click(screen.getByRole('button', { name: 'Развернуть' }));
    expect(items()).toHaveLength(3);
    expect(items()[0].getAttribute('aria-expanded')).toBe('true');
    expect(items()[1].getAttribute('aria-level')).toBe('2');
    expect(shownShortIds().slice(0, 2)).toEqual(idsShort([TOP, MID]));
    fireEvent.click(screen.getByRole('button', { name: 'Свернуть' }));
    expect(items()).toHaveLength(2);
    expect(items()[0].getAttribute('aria-expanded')).toBe('false');
  });

  it('T5: вложенность до 3 уровней: дети MID идут в порядке child_ids [LEAF_A, LEAF_B] на уровне 3', () => {
    render(<SubagentTree list={chain()} selectedId={null} onSelect={noop} />);
    fireEvent.click(screen.getByRole('button', { name: 'Развернуть' }));
    fireEvent.click(screen.getAllByRole('button', { name: 'Развернуть' })[0]);
    expect(shownShortIds()).toEqual(idsShort([TOP, MID, LEAF_A, LEAF_B, OTHER]));
    expect(items().map((li) => li.getAttribute('aria-level'))).toEqual(['1', '2', '3', '3', '1']);
  });

  it('T6: порядок детей определяется child_ids, а не порядком в sessions', () => {
    const list = chain();
    const swapped = {
      ...list,
      sessions: list.sessions.map((s) => (s.cascade_id === MID ? { ...s, child_ids: [LEAF_B, LEAF_A] } : s)),
    };
    render(<SubagentTree list={swapped} selectedId={MID} onSelect={noop} />);
    fireEvent.click(screen.getAllByRole('button', { name: 'Развернуть' })[0]);
    expect(shownShortIds()).toEqual(idsShort([TOP, MID, LEAF_B, LEAF_A, OTHER]));
  });
});

describe('SubagentTree: выбор', () => {
  it('T7: клик по основной кнопке вызывает onSelect ровно один раз с полным id; клик по «Развернуть» не вызывает', () => {
    const onSelect = vi.fn();
    render(<SubagentTree list={chain()} selectedId={null} onSelect={onSelect} />);
    fireEvent.click(screen.getByRole('button', { name: 'Развернуть' }));
    expect(onSelect).not.toHaveBeenCalled();
    fireEvent.click(within(items()[0]).getAllByRole('button').find((b) => b.getAttribute('aria-label') === null)!);
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith(TOP);
  });

  it('T8: вложенный узел тоже выбирается по своему id', () => {
    const onSelect = vi.fn();
    render(<SubagentTree list={chain()} selectedId={null} onSelect={onSelect} />);
    fireEvent.click(screen.getByRole('button', { name: 'Развернуть' }));
    fireEvent.click(screen.getByRole('button', { name: /Theme and UI Developer/ }));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith(MID);
  });

  it('T9: aria-selected="true" только у выбранного узла', () => {
    render(<SubagentTree list={chain()} selectedId={OTHER} onSelect={noop} />);
    expect(items().map((li) => li.getAttribute('aria-selected'))).toEqual(['false', 'true']);
  });

  it('T10: выбранный вложенный узел: предки раскрыты уже при первой отрисовке', () => {
    render(<SubagentTree list={chain()} selectedId={LEAF_B} onSelect={noop} />);
    expect(shownShortIds()).toEqual(idsShort([TOP, MID, LEAF_A, LEAF_B, OTHER]));
    expect(items().filter((li) => li.getAttribute('aria-selected') === 'true')).toHaveLength(1);
    expect(items()[3].getAttribute('aria-selected')).toBe('true');
  });

  it('T11: смена selectedId на вложенный узел раскрывает предков и не сворачивает раскрытое ранее', () => {
    const list = chain();
    const { rerender } = render(<SubagentTree list={list} selectedId={null} onSelect={noop} />);
    fireEvent.click(screen.getByRole('button', { name: 'Развернуть' }));
    expect(items()).toHaveLength(3);
    rerender(<SubagentTree list={list} selectedId={LEAF_A} onSelect={noop} />);
    expect(shownShortIds()).toEqual(idsShort([TOP, MID, LEAF_A, LEAF_B, OTHER]));
    rerender(<SubagentTree list={list} selectedId={OTHER} onSelect={noop} />);
    expect(items()).toHaveLength(5);
  });

  it('T12: предка выбранного узла можно свернуть вручную, и он не раскрывается снова без смены выбора', () => {
    const list = chain();
    const { rerender } = render(<SubagentTree list={list} selectedId={LEAF_A} onSelect={noop} />);
    expect(items()).toHaveLength(5);
    fireEvent.click(screen.getAllByRole('button', { name: 'Свернуть' })[0]);
    expect(items()).toHaveLength(2);
    rerender(<SubagentTree list={list} selectedId={LEAF_A} onSelect={noop} />);
    expect(items()).toHaveLength(2);
  });

  it('T12b: обновление list при том же selectedId не раскрывает заново предка, свёрнутого вручную', () => {
    const { rerender } = render(<SubagentTree list={chain()} selectedId={LEAF_A} onSelect={noop} />);
    expect(items()).toHaveLength(5);
    fireEvent.click(screen.getAllByRole('button', { name: 'Свернуть' })[0]);
    expect(items()).toHaveLength(2);
    rerender(<SubagentTree list={chain()} selectedId={LEAF_A} onSelect={noop} />);
    expect(items()).toHaveLength(2);
  });

  it('T12c: выбор вложенного узла раскрывает его предков, не сворачивая раскрытое вручную в другой ветке', () => {
    const list = listOf(
      [
        sess('aaaa0001', { child_ids: ['aaaa0002'] }),
        sess('aaaa0002', { parent_cascade_id: 'aaaa0001', subagent: sub('r', 't', 'active') }),
        sess('bbbb0001', { child_ids: ['bbbb0002'] }),
        sess('bbbb0002', { parent_cascade_id: 'bbbb0001', child_ids: ['bbbb0003'], subagent: sub('r', 't', 'active') }),
        sess('bbbb0003', { parent_cascade_id: 'bbbb0002', subagent: sub('r', 't', 'active') }),
      ],
      ['aaaa0001', 'bbbb0001'],
    );
    const { rerender } = render(<SubagentTree list={list} selectedId={null} onSelect={noop} />);
    fireEvent.click(screen.getAllByRole('button', { name: 'Развернуть' })[0]);
    expect(shownShortIds()).toEqual(['aaaa0001', 'aaaa0002', 'bbbb0001']);
    rerender(<SubagentTree list={list} selectedId="bbbb0003" onSelect={noop} />);
    expect(shownShortIds()).toEqual(['aaaa0001', 'aaaa0002', 'bbbb0001', 'bbbb0002', 'bbbb0003']);
  });

  it('T13: новая ссылка на list с тем же содержимым (обновление списка) сохраняет раскрытие', () => {
    const { rerender } = render(<SubagentTree list={chain()} selectedId={null} onSelect={noop} />);
    fireEvent.click(screen.getByRole('button', { name: 'Развернуть' }));
    expect(items()).toHaveLength(3);
    rerender(<SubagentTree list={chain()} selectedId={null} onSelect={noop} />);
    expect(items()).toHaveLength(3);
  });
});

describe('SubagentTree: подписи и бейджи', () => {
  it('T14: корень показывает первые 8 символов id; подчинённый: роль · тип и состояние словами', () => {
    render(<SubagentTree list={chain()} selectedId={LEAF_B} onSelect={noop} />);
    const root = screen.getByRole('button', { name: new RegExp(`^${TOP.slice(0, 8)}`) });
    expect(root.textContent).toContain(TOP.slice(0, 8));
    expect(root.textContent).not.toContain(TOP.slice(0, 9));
    expect(screen.getByRole('button', { name: /Theme and UI Developer · DeepCoder активен/ })).toBeTruthy();
    expect(screen.getByRole('button', { name: /Layer 0 Worker · DeepCoderWorkerL0 остановлен/ })).toBeTruthy();
    expect(screen.getByRole('button', { name: /Improvement Worker · DeepCoderImprovementWorker неизвестно/ })).toBeTruthy();
  });

  it('T15: неизвестное строковое состояние показывается как есть, без падения', () => {
    const list = listOf([sess('s1', { subagent: sub('R', 'T', 'weird_state') })], ['s1']);
    render(<SubagentTree list={list} selectedId={null} onSelect={noop} />);
    expect(screen.getByRole('button', { name: /R · T weird_state/ })).toBeTruthy();
  });

  it('T16: бейджи: размер БД, «нет БД», «родитель не найден» показываются только когда применимы', () => {
    const list = listOf(
      [
        sess('aaaaaaaa1', { db_size_bytes: 622592 }),
        sess('bbbbbbbb2', { has_database: false, db_size_bytes: null }),
        sess('cccccccc3', { parent_missing: true }),
        sess('dddddddd4'),
      ],
      ['aaaaaaaa1', 'bbbbbbbb2', 'cccccccc3', 'dddddddd4'],
    );
    render(<SubagentTree list={list} selectedId={null} onSelect={noop} />);
    const text = (id: string) => screen.getByRole('button', { name: new RegExp(`^${id.slice(0, 8)}`) }).textContent ?? '';
    expect(text('aaaaaaaa1')).toContain('608.0 КБ');
    expect(text('aaaaaaaa1')).not.toContain('нет БД');
    expect(text('aaaaaaaa1')).not.toContain('родитель не найден');
    expect(text('bbbbbbbb2')).toContain('нет БД');
    expect(text('bbbbbbbb2')).not.toMatch(/\d (?:Б|КБ|МБ)/); // нет бейджа размера (подстрока « Б» есть в «нет БД», поэтому ищем цифру перед единицей)
    expect(text('cccccccc3')).toContain('родитель не найден');
    expect(text('dddddddd4')).not.toMatch(/нет БД|родитель не найден|КБ|МБ/);
  });

  it('T17: stepCounts: «шагов: N» только у узла, для которого число известно', () => {
    const counts = new Map([[MID, 380]]);
    render(<SubagentTree list={chain()} selectedId={MID} onSelect={noop} stepCounts={counts} />);
    const midBtn = screen.getByRole('button', { name: /Theme and UI Developer/ });
    expect(midBtn.textContent).toContain('шагов: 380');
    expect(screen.getAllByText(/шагов:/)).toHaveLength(1);
  });

  it('T18: без stepCounts ни у кого нет «шагов:»', () => {
    render(<SubagentTree list={chain()} selectedId={MID} onSelect={noop} />);
    expect(screen.queryAllByText(/шагов:/)).toHaveLength(0);
  });
});

describe('SubagentTree: устойчивость к странным данным', () => {
  it('T19: root_ids и child_ids с неизвестными id пропускаются без падения', () => {
    const list = listOf([sess('real0001', { child_ids: ['ghost-child', 'real0002'] }), sess('real0002')], ['ghost-root', 'real0001']);
    render(<SubagentTree list={list} selectedId={null} onSelect={noop} />);
    expect(items()).toHaveLength(1);
    fireEvent.click(screen.getByRole('button', { name: 'Развернуть' }));
    expect(items()).toHaveLength(2);
  });

  it('T20: цикл (A -> B -> A) не зависает; повторно A внутри B не показывается', () => {
    const list = listOf([sess('aaaaaaaa', { child_ids: ['bbbbbbbb'] }), sess('bbbbbbbb', { child_ids: ['aaaaaaaa'] })], ['aaaaaaaa']);
    render(<SubagentTree list={list} selectedId={null} onSelect={noop} />);
    fireEvent.click(screen.getByRole('button', { name: 'Развернуть' }));
    expect(items()).toHaveLength(2);
    expect(screen.queryAllByRole('button', { name: 'Развернуть' })).toHaveLength(0);
  });

  it('T21: сессия, недостижимая из root_ids, не отображается', () => {
    const list = listOf([sess('root0001'), sess('lost0001')], ['root0001']);
    render(<SubagentTree list={list} selectedId={null} onSelect={noop} />);
    expect(items()).toHaveLength(1);
  });

  it('T22: пустой список: дерево есть, узлов нет', () => {
    render(<SubagentTree list={listOf([], [])} selectedId={null} onSelect={noop} />);
    expect(screen.getByRole('tree')).toBeTruthy();
    expect(items()).toHaveLength(0);
  });

  it('T23: один и тот же id в root_ids дважды не дублируется', () => {
    const list = listOf([sess('dup00001')], ['dup00001', 'dup00001']);
    render(<SubagentTree list={list} selectedId={null} onSelect={noop} />);
    expect(items()).toHaveLength(1);
  });

  it('T24: выбранный id, которого нет в списке, не ломает отрисовку и ничего не выделяет', () => {
    render(<SubagentTree list={chain()} selectedId="ghost" onSelect={noop} />);
    expect(items().filter((li) => li.getAttribute('aria-selected') === 'true')).toHaveLength(0);
  });

  it('T25: stepCounts со значением 0 показывает «шагов: 0» (ноль не считается «неизвестно»)', () => {
    render(<SubagentTree list={chain()} selectedId={OTHER} onSelect={noop} stepCounts={new Map([[OTHER, 0]])} />);
    expect(screen.getAllByText(/шагов:/)).toHaveLength(1);
    expect(screen.getByText('шагов: 0')).toBeTruthy();
  });

  it('T26: циклическая цепочка родителей (A.parent=B, B.parent=A) не зависает при выборе; предок раскрывается', () => {
    const list = listOf(
      [
        sess('bbbbbbbb', { parent_cascade_id: 'aaaaaaaa', child_ids: ['aaaaaaaa'] }),
        sess('aaaaaaaa', { parent_cascade_id: 'bbbbbbbb' }),
      ],
      ['bbbbbbbb'],
    );
    render(<SubagentTree list={list} selectedId="aaaaaaaa" onSelect={noop} />);
    expect(items()).toHaveLength(2);
    expect(items()[1].getAttribute('aria-selected')).toBe('true');
  });

  it('T27: родитель выбранного узла отсутствует в списке: цепочка обрывается без ошибки', () => {
    const list = listOf([sess('child001', { parent_cascade_id: 'ghost-parent', parent_missing: true })], ['child001']);
    render(<SubagentTree list={list} selectedId="child001" onSelect={noop} />);
    expect(items()).toHaveLength(1);
    expect(items()[0].getAttribute('aria-selected')).toBe('true');
    expect(screen.getByRole('button', { name: /родитель не найден/ })).toBeTruthy();
  });
});

describe('ancestorIds', () => {
  it('T28: цепочка предков от ближайшего к корню; отсутствующий родитель в неё не попадает', () => {
    expect(ancestorIds(chain(), LEAF_A)).toEqual([MID, TOP]);
    expect(ancestorIds(chain(), TOP)).toEqual([]);
    const ghost = listOf([sess('child001', { parent_cascade_id: 'ghost-parent', parent_missing: true })], ['child001']);
    expect(ancestorIds(ghost, 'child001')).toEqual([]);
    expect(ancestorIds(ghost, 'unknown-id')).toEqual([]);
  });
});
