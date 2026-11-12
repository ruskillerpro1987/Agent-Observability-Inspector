// @vitest-environment jsdom
// Доп. тесты верификатора к шагу 4.2-B (закрывают дыры, найденные мутациями эталона). Написано верификатором.
import './_guard.mjs';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DiffViewer } from '../src/components/diff/DiffViewer';
import { FilesPanel } from '../src/components/diff/FilesPanel';
import { getTimeTravelSnapshot } from '../src/services/ipcClient';
import { useSessionStore } from '../src/store/useSessionStore';
import type { SessionDetails } from '../src/types/sessions';
import type { FilePatch, FileSnapshot, TimeTravelSnapshot } from '../src/types/timetravel';

vi.mock('../src/services/ipcClient', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../src/services/ipcClient')>();
  return { ...actual, getTimeTravelSnapshot: vi.fn() };
});
const mockGet = vi.mocked(getTimeTravelSnapshot);

const CID = 'eeeeeeee-0000-4000-8000-000000000001';

// SYNTHETIC-FIXTURE: минимальные снимки для отдельных веток, спецификация: step_4.2b_tz.md B3, B4, B5
function file(path: string, over: Partial<FileSnapshot> = {}): FileSnapshot {
  return { path, completeness: 'Full', content: '', partial_patches: [], conflicts: [], deleted: false, ...over };
}
function patch(step_idx: number, call_id: string, target: string): FilePatch {
  return { step_idx, call_id, tool: 'edit_file', target, replacement: target.toUpperCase() };
}
function snap(stepIdx: number, files: FileSnapshot[]): TimeTravelSnapshot {
  return {
    cascade_id: CID,
    step_count: 3,
    first_idx: 0,
    last_idx: 9,
    snapshot: {
      step_idx: stepIdx,
      files: Object.fromEntries(files.map((f) => [f.path, f])),
      gates: { typecheck: null, build: null, tests: null, cargo_test: null },
    },
  };
}
function deferred<T>() {
  let resolve!: (v: T) => void;
  let reject!: (e: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}
function seed(idxs: number[], selected: number | null) {
  useSessionStore.setState({
    detailsStatus: 'success',
    selectedStepIdx: selected,
    details: {
      cascade_id: CID,
      trajectory: { trajectory_id: 't', cascade_id: CID, trajectory_type: 4, source: 1 },
      parent_cascade_id: null,
      parent_missing: false,
      step_count: idxs.length,
      steps: idxs.map((idx) => ({ idx })) as unknown as SessionDetails['steps'],
    },
  });
}
const viewer = () => screen.getByRole('region', { name: 'Просмотр файла' });
const fileButtons = () =>
  within(screen.getByRole('list', { name: 'Файлы на шаге' }))
    .getAllByRole('listitem')
    .map((li) => within(li).getByRole('button').textContent);

beforeEach(() => {
  mockGet.mockReset();
  useSessionStore.setState(useSessionStore.getInitialState(), true);
});
afterEach(cleanup);

describe('DiffViewer: доп. проверки верификатора (B5)', () => {
  it('X1: Partial без базы — все правки новые', () => {
    const cur = file('p.ts', { completeness: 'Partial', content: null, partial_patches: [patch(2, 'a', 'x'), patch(3, 'b', 'y')] });
    render(<DiffViewer current={cur} base={null} baseLabel="нет в начальном состоянии" />);
    const items = within(within(viewer()).getByRole('list', { name: 'Частичные правки' })).getAllByRole('listitem');
    expect(items.map((i) => i.getAttribute('data-new'))).toEqual(['true', 'true']);
    expect(items.every((i) => (i.textContent ?? '').includes('новая'))).toBe(true);
  });

  it('X2: новизна правки — по call_id, а не по номеру шага', () => {
    const old = patch(4, 'call-a', 'x');
    const base = file('p.ts', { completeness: 'Partial', content: null, partial_patches: [old] });
    const cur = file('p.ts', { completeness: 'Partial', content: null, partial_patches: [old, patch(4, 'call-b', 'y')] });
    render(<DiffViewer current={cur} base={base} baseLabel="нет в снимке шага 1" />);
    const items = within(within(viewer()).getByRole('list', { name: 'Частичные правки' })).getAllByRole('listitem');
    expect(items.map((i) => i.getAttribute('data-new'))).toEqual([null, 'true']);
  });

  it('X3: Partial с известным текстом — дифф всё равно не строится', () => {
    const base = file('p.ts', { content: 'a\n' });
    const cur = file('p.ts', { completeness: 'Partial', content: 'a\nb\n', partial_patches: [patch(5, 'c', 'z')] });
    render(<DiffViewer current={cur} base={base} baseLabel="нет в снимке шага 1" />);
    expect(within(viewer()).queryAllByTestId('diff-line')).toHaveLength(0);
    expect(within(viewer()).getByRole('list', { name: 'Частичные правки' })).toBeTruthy();
  });

  it('X4: при наличии базы подпись baseLabel не выводится', () => {
    const base = file('f.ts', { content: 'a\n' });
    const cur = file('f.ts', { content: 'a\nb\n' });
    render(<DiffViewer current={cur} base={base} baseLabel="нет в снимке шага 7" />);
    expect(viewer().textContent).not.toContain('нет в снимке шага 7');
    expect(within(viewer()).getAllByTestId('diff-line')).toHaveLength(2);
  });
});

describe('FilesPanel: доп. проверки верификатора (B3, B4)', () => {
  it('X5: устаревший успешный ответ (обе половины) после нового — на экране новый шаг', async () => {
    seed([0, 5, 9], 5);
    const old5 = deferred<TimeTravelSnapshot>();
    const old0 = deferred<TimeTravelSnapshot>();
    mockGet.mockImplementation((_c, idx) => {
      if (mockGet.mock.calls.length <= 2) return idx === 5 ? old5.promise : old0.promise;
      return Promise.resolve(idx === 9 ? snap(9, [file('new9.ts', { content: 'n\n' })]) : snap(5, []));
    });
    render(<FilesPanel cascadeId={CID} stepIdxs={[0, 5, 9]} />);
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Вперёд' }));
    });
    expect(screen.getByRole('button', { name: 'new9.ts' })).toBeTruthy();
    await act(async () => {
      old5.resolve(snap(5, [file('stale5.ts', { content: 's\n' })]));
      old0.resolve(snap(0, []));
    });
    expect(screen.queryByRole('status')).toBeNull();
    expect(screen.getByRole('button', { name: 'new9.ts' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'stale5.ts' })).toBeNull();
    expect(screen.getByText('Шаг 9 (3 из 3)')).toBeTruthy();
  });

  it('X6: «С шага…» — переход на базу, равную текущему, не запрашивает базу (не больше одного вызова, только текущий)', async () => {
    seed([0, 5, 9], 5);
    mockGet.mockImplementation(async (_c, idx) => snap(idx, [file(`s${idx}.ts`, { content: `${idx}\n` })]));
    render(<FilesPanel cascadeId={CID} stepIdxs={[0, 5, 9]} />);
    await act(async () => {});
    await act(async () => {
      fireEvent.click(screen.getByRole('radio', { name: 'С шага…' }));
    });
    mockGet.mockClear();
    await act(async () => {
      fireEvent.change(screen.getByRole('combobox', { name: 'Базовый шаг' }), { target: { value: '5' } });
    });
    expect(screen.getByText('Базовый шаг должен быть раньше текущего')).toBeTruthy();
    expect(mockGet.mock.calls.length).toBeLessThanOrEqual(1);
    for (const call of mockGet.mock.calls) expect(call).toEqual([CID, 5]);
  });

  it('X7: «без изменений» — полное равенство снимка файла, а не только текста', async () => {
    seed([0, 5], 5);
    const same = file('same.ts', { content: 'a\n' });
    const base = snap(0, [same, file('del.ts', { content: 'd\n' }), file('kind.ts', { content: 'k\n' })]);
    const cur = snap(5, [
      same,
      file('del.ts', { content: 'd\n', deleted: true }),
      file('kind.ts', { completeness: 'Conflict', content: 'k\n', conflicts: [{ step_idx: 5, call_id: 'c', tool: 'edit_file', reason: 'TargetNotFound', target: 'q', replacement: 'w' }] }),
    ]);
    mockGet.mockImplementation(async (_c, idx) => (idx === 5 ? cur : base));
    render(<FilesPanel cascadeId={CID} stepIdxs={[0, 5]} />);
    await act(async () => {});
    expect(fileButtons()).toEqual(['del.ts', 'kind.ts']);
  });
});
