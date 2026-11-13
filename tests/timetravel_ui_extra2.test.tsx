// @vitest-environment jsdom
// Доп. тесты верификатора к шагу 4.2-B, второй набор (дыры, найденные мутациями кода builder'а 4727495). Написано верификатором.
import './_guard.mjs';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { FilesPanel } from '../src/components/diff/FilesPanel';
import { getTimeTravelSnapshot } from '../src/services/ipcClient';
import { useSessionStore } from '../src/store/useSessionStore';
import type { SessionDetails } from '../src/types/sessions';
import type { FileConflict, FilePatch, FileSnapshot, TimeTravelSnapshot } from '../src/types/timetravel';

vi.mock('../src/services/ipcClient', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../src/services/ipcClient')>();
  return { ...actual, getTimeTravelSnapshot: vi.fn() };
});
const mockGet = vi.mocked(getTimeTravelSnapshot);

const CID = 'eeeeeeee-0000-4000-8000-000000000002';

// SYNTHETIC-FIXTURE: минимальные снимки для отдельных веток, спецификация: step_4.2b_tz.md B3 п.4, B4 п.3, B4 п.5
function file(path: string, over: Partial<FileSnapshot> = {}): FileSnapshot {
  return { path, completeness: 'Full', content: 'x\n', partial_patches: [], conflicts: [], deleted: false, ...over };
}
const P = (call_id: string): FilePatch => ({ step_idx: 1, call_id, tool: 'edit_file', target: 't', replacement: 'r' });
const C = (reason: FileConflict['reason']): FileConflict => ({
  step_idx: 1,
  call_id: 'c',
  tool: 'edit_file',
  reason,
  target: 't',
  replacement: 'r',
});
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

beforeEach(() => {
  mockGet.mockReset();
  useSessionStore.setState(useSessionStore.getInitialState(), true);
});
afterEach(cleanup);

describe('FilesPanel: доп. проверки верификатора, набор 2', () => {
  it('X8: «без изменений» учитывает каждое поле: правки (call_id), число конфликтов, причину конфликта', async () => {
    seed([0, 5], 5);
    const base = snap(0, [
      file('same.ts'),
      file('patch_call.ts', { completeness: 'Partial', content: null, partial_patches: [P('a')] }),
      file('patch_count.ts', { completeness: 'Partial', content: null, partial_patches: [P('a')] }),
      file('conf_count.ts', { completeness: 'Conflict', conflicts: [C('TargetNotFound')] }),
      file('conf_reason.ts', { completeness: 'Conflict', conflicts: [C('TargetNotFound')] }),
    ]);
    const cur = snap(5, [
      file('same.ts'),
      file('patch_call.ts', { completeness: 'Partial', content: null, partial_patches: [P('b')] }),
      file('patch_count.ts', { completeness: 'Partial', content: null, partial_patches: [P('a'), P('b')] }),
      file('conf_count.ts', { completeness: 'Conflict', conflicts: [C('TargetNotFound'), C('TargetNotFound')] }),
      file('conf_reason.ts', { completeness: 'Conflict', conflicts: [C('AmbiguousTarget')] }),
    ]);
    mockGet.mockImplementation(async (_c, idx) => (idx === 5 ? cur : base));
    render(<FilesPanel cascadeId={CID} stepIdxs={[0, 5]} />);
    await act(async () => {});
    const names = within(screen.getByRole('list', { name: 'Файлы на шаге' }))
      .getAllByRole('listitem')
      .map((li) => within(li).getByRole('button').textContent);
    expect(names).toEqual(['conf_count.ts', 'conf_reason.ts', 'patch_call.ts', 'patch_count.ts']);
  });

  it('X9: пока новый снимок не пришёл, список прежнего шага не показывается (B3 п.4)', async () => {
    seed([0, 5, 9], 5);
    let release!: () => void;
    const gate = new Promise<void>((r) => {
      release = r;
    });
    mockGet.mockImplementation(async (_c, idx) => {
      if (idx === 9) await gate;
      return snap(idx, [file(`f${idx}.ts`, { content: `${idx}\n` })]);
    });
    render(<FilesPanel cascadeId={CID} stepIdxs={[0, 5, 9]} />);
    await act(async () => {});
    expect(screen.getByRole('button', { name: 'f5.ts' })).toBeTruthy();
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Вперёд' }));
    });
    expect(screen.getByRole('status').textContent).toBe('Загрузка снимка…');
    expect(screen.queryByRole('list', { name: 'Файлы на шаге' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'f5.ts' })).toBeNull();
    await act(async () => {
      release();
    });
    expect(screen.getByRole('button', { name: 'f9.ts' })).toBeTruthy();
  });

  it('X10: выбор, сброшенный на шаге без файла, не возвращается, когда файл снова есть (B4 п.5)', async () => {
    seed([0, 5, 9], 5);
    mockGet.mockImplementation(async (_c, idx) =>
      idx === 9 ? snap(9, [file('other.ts')]) : snap(idx, [file('pick.ts', { content: `${idx}\n` })]),
    );
    render(<FilesPanel cascadeId={CID} stepIdxs={[0, 5, 9]} />);
    await act(async () => {});
    fireEvent.click(screen.getByRole('button', { name: 'pick.ts' }));
    expect(screen.getByRole('button', { name: 'pick.ts' }).getAttribute('aria-pressed')).toBe('true');
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Вперёд' }));
    });
    expect(screen.getByText('Выберите файл')).toBeTruthy();
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Назад' }));
    });
    expect(screen.getByRole('button', { name: 'pick.ts' }).getAttribute('aria-pressed')).toBe('false');
    expect(screen.getByText('Выберите файл')).toBeTruthy();
  });
});
