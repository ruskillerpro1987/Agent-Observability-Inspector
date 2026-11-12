// @vitest-environment jsdom
// Написан tester по ТЗ 4.2-B (B5).
import '../../../tests/_guard.mjs';
import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import type { FileSnapshot } from '../../types/timetravel';
import { DiffViewer } from './DiffViewer';
import { lineDiff, type LineDiff } from './lineDiff';

afterEach(cleanup);

// SYNTHETIC-FIXTURE: минимальные снимки FileSnapshot для изоляции веток DiffViewer, спецификация: step_4.2b_tz.md B5
function makeFile(over: Partial<FileSnapshot> = {}): FileSnapshot {
  return {
    path: 'src/example.ts',
    completeness: 'Full',
    content: '',
    partial_patches: [],
    conflicts: [],
    deleted: false,
    ...over,
  };
}

const viewer = () => screen.getByRole('region', { name: 'Просмотр файла' });

function assertMatchesLineDiff(container: HTMLElement, oldText: string | null, newText: string | null) {
  const expected = lineDiff(oldText, newText) as LineDiff;
  expect('tooLarge' in expected).toBe(false);
  const rows = within(container).queryAllByTestId('diff-line');
  expect(rows).toHaveLength(expected.lines.length);
  expected.lines.forEach((line, idx) => {
    const row = rows[idx];
    expect(row.getAttribute('data-kind')).toBe(line.kind);
    if (line.kind === 'same') {
      expect(row.getAttribute('data-old')).toBe(String(line.oldNo));
      expect(row.getAttribute('data-new')).toBe(String(line.newNo));
    } else if (line.kind === 'del') {
      expect(row.getAttribute('data-old')).toBe(String(line.oldNo));
      expect(row.getAttribute('data-new')).toBeNull();
    } else {
      expect(row.getAttribute('data-old')).toBeNull();
      expect(row.getAttribute('data-new')).toBe(String(line.newNo));
    }
    if (line.text !== '') {
      expect(row.textContent).toContain(line.text);
    }
  });
}

describe('DiffViewer (B5)', () => {
  it('D1: Full — секция «Просмотр файла» с заголовком-путём и строками diff-line по lineDiff', () => {
    const base = makeFile({
      path: 'src/math.ts',
      content: 'line_same_1\nline_removed\nline_same_2\n',
    });
    const current = makeFile({
      path: 'src/math.ts',
      content: 'line_same_1\nline_added_a\nline_added_b\nline_same_2\n',
    });

    render(<DiffViewer current={current} base={base} baseLabel="нет в снимке шага 1" />);

    const root = viewer();
    expect(within(root).getByRole('heading').textContent).toContain('src/math.ts');
    assertMatchesLineDiff(root, base.content, current.content);
  });

  it('D2: oldNoEol и newNoEol — «нет перевода строки в конце» по 1 разу на каждую сторону без EOL', () => {
    const baseNoEol = makeFile({ content: 'alpha\nbeta' });
    const currWithEol = makeFile({ content: 'alpha\nbeta\n' });
    const { rerender } = render(
      <DiffViewer current={currWithEol} base={baseNoEol} baseLabel="нет в снимке шага 1" />,
    );
    expect(within(viewer()).getAllByText(/нет перевода строки в конце/)).toHaveLength(1);
    assertMatchesLineDiff(viewer(), baseNoEol.content, currWithEol.content);

    const baseWithEol = makeFile({ content: 'alpha\nbeta\n' });
    const currNoEol = makeFile({ content: 'alpha\nbeta' });
    rerender(<DiffViewer current={currNoEol} base={baseWithEol} baseLabel="нет в снимке шага 1" />);
    expect(within(viewer()).getAllByText(/нет перевода строки в конце/)).toHaveLength(1);

    rerender(<DiffViewer current={currNoEol} base={baseNoEol} baseLabel="нет в снимке шага 1" />);
    expect(within(viewer()).getAllByText(/нет перевода строки в конце/)).toHaveLength(2);

    rerender(<DiffViewer current={currWithEol} base={baseWithEol} baseLabel="нет в снимке шага 1" />);
    expect(within(viewer()).queryAllByText(/нет перевода строки в конце/)).toHaveLength(0);
  });

  it('D3: base === null — выводит baseLabel, все строки add, без слова «создан»', () => {
    const current = makeFile({
      path: 'src/fresh.ts',
      content: 'first_line\nsecond_line\n',
    });
    const { rerender } = render(
      <DiffViewer current={current} base={null} baseLabel="нет в снимке шага 3" />,
    );

    const root = viewer();
    expect(root.textContent).toContain('нет в снимке шага 3');
    expect(root.textContent).not.toMatch(/создан/i);
    assertMatchesLineDiff(root, null, current.content);
    const rows = within(root).getAllByTestId('diff-line');
    expect(rows.every((r) => r.getAttribute('data-kind') === 'add')).toBe(true);

    rerender(<DiffViewer current={current} base={null} baseLabel="нет в начальном состоянии" />);
    expect(viewer().textContent).toContain('нет в начальном состоянии');
    expect(viewer().textContent).not.toMatch(/создан/i);
  });

  it('D4: tooLarge — выводит числа строк и не строит diff-line', () => {
    const oldContent = Array.from({ length: 10_000 }, (_, i) => `old_${i}`).join('\n') + '\n';
    const newContent = Array.from({ length: 10_001 }, (_, i) => `new_${i}`).join('\n') + '\n';
    render(
      <DiffViewer
        current={makeFile({ content: newContent })}
        base={makeFile({ content: oldContent })}
        baseLabel="нет в снимке шага 1"
      />,
    );

    const root = viewer();
    expect(root.textContent).toContain('Слишком большой для сравнения: 10000 → 10001 строк');
    expect(within(root).queryAllByTestId('diff-line')).toHaveLength(0);
  });

  it('D5: Partial — без diff-line, список «Частичные правки», новые с data-new="true" и «новая»', () => {
    const oldPatch = {
      step_idx: 4,
      call_id: 'call-old',
      tool: 'edit_file',
      target: 'oldA',
      replacement: 'newA',
    };
    const newPatch = {
      step_idx: 8,
      call_id: 'call-new',
      tool: 'replace_file_content',
      target: 'oldB',
      replacement: 'newB',
    };
    const base = makeFile({
      path: 'src/part.ts',
      completeness: 'Partial',
      content: null,
      partial_patches: [oldPatch],
    });
    const current = makeFile({
      path: 'src/part.ts',
      completeness: 'Partial',
      content: null,
      partial_patches: [oldPatch, newPatch],
    });

    render(<DiffViewer current={current} base={base} baseLabel="нет в снимке шага 4" />);

    const root = viewer();
    expect(within(root).queryAllByTestId('diff-line')).toHaveLength(0);
    const list = within(root).getByRole('list', { name: 'Частичные правки' });
    const items = within(list).getAllByRole('listitem');
    expect(items).toHaveLength(2);

    expect(items[0].textContent).toContain('шаг 4, edit_file: oldA → newA');
    expect(items[0].getAttribute('data-new')).toBeNull();
    expect(items[0].textContent).not.toContain('новая');

    expect(items[1].textContent).toContain('шаг 8, replace_file_content: oldB → newB');
    expect(items[1].getAttribute('data-new')).toBe('true');
    expect(items[1].textContent).toContain('новая');
  });

  it('D6: Conflict — дифф по content (или «Текст неизвестен» при null) и перевод всех трёх причин', () => {
    const base = makeFile({ path: 'src/conf.ts', content: 'before_line\n' });
    const currentWithContent = makeFile({
      path: 'src/conf.ts',
      completeness: 'Conflict',
      content: 'after_line\n',
      conflicts: [
        {
          step_idx: 10,
          call_id: 'c1',
          tool: 'edit_file',
          reason: 'TargetNotFound',
          target: 't1',
          replacement: 'r1',
        },
        {
          step_idx: 11,
          call_id: 'c2',
          tool: 'replace_file_content',
          reason: 'AmbiguousTarget',
          target: 't2',
          replacement: 'r2',
        },
        {
          step_idx: 12,
          call_id: 'c3',
          tool: 'edit_file',
          reason: 'EmptyTarget',
          target: '',
          replacement: 'r3',
        },
      ],
    });

    const { rerender } = render(
      <DiffViewer current={currentWithContent} base={base} baseLabel="нет в снимке шага 9" />,
    );

    const root = viewer();
    assertMatchesLineDiff(root, base.content, currentWithContent.content);
    const list = within(root).getByRole('list', { name: 'Конфликты' });
    const items = within(list).getAllByRole('listitem');
    expect(items).toHaveLength(3);
    expect(items[0].textContent).toContain('шаг 10, edit_file: фрагмент не найден');
    expect(items[1].textContent).toContain('шаг 11, replace_file_content: фрагмент встречается несколько раз');
    expect(items[2].textContent).toContain('шаг 12, edit_file: пустой фрагмент');

    const currentNullContent = makeFile({
      ...currentWithContent,
      content: null,
    });
    rerender(
      <DiffViewer current={currentNullContent} base={base} baseLabel="нет в снимке шага 9" />,
    );
    expect(viewer().textContent).toContain('Текст неизвестен');
    expect(within(viewer()).queryAllByTestId('diff-line')).toHaveLength(0);
    expect(within(viewer()).getAllByRole('listitem')).toHaveLength(3);
  });

  it('D7: deleted — «Помечен удалённым на этом шаге или раньше» дополняет просмотр', () => {
    const current = makeFile({
      path: 'src/gone.ts',
      completeness: 'Full',
      content: 'removed_body\n',
      deleted: true,
    });

    render(<DiffViewer current={current} base={null} baseLabel="нет в начальном состоянии" />);

    const root = viewer();
    expect(root.textContent).toContain('Помечен удалённым на этом шаге или раньше');
    assertMatchesLineDiff(root, null, current.content);
  });
});
