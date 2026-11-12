// @vitest-environment jsdom
// Написан tester по ТЗ 4.2-B (B8). Реальные эталонные данные из шага 4.2-A.
import './_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getTimeTravelSnapshot } from '../src/services/ipcClient';
import { useSessionStore } from '../src/store/useSessionStore';
import type { SessionDetails } from '../src/types/sessions';
import type { TimeTravelSnapshot } from '../src/types/timetravel';
import { FilesPanel } from '../src/components/diff/FilesPanel';

vi.mock('../src/services/ipcClient', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../src/services/ipcClient')>();
  return {
    ...actual,
    getTimeTravelSnapshot: vi.fn(),
  };
});

const mockGetSnapshot = vi.mocked(getTimeTravelSnapshot);
const GOLDEN: TimeTravelSnapshot[] = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/timetravel_snapshot_golden.json'), 'utf8'),
);

beforeEach(() => {
  mockGetSnapshot.mockReset();
  useSessionStore.setState(useSessionStore.getInitialState(), true);
});

afterEach(cleanup);

describe('Time-Travel UI на эталоне timetravel_snapshot_golden.json (B8)', () => {
  it('R1: каждый эталонный снимок отображает все файлы, значки полноты, проверки и просмотр конфликта/файла', async () => {
    expect(GOLDEN.length).toBeGreaterThanOrEqual(2);

    for (const item of GOLDEN) {
      const idx = item.snapshot.step_idx;
      useSessionStore.setState({
        detailsStatus: 'success',
        selectedStepIdx: null,
        details: {
          cascade_id: item.cascade_id,
          trajectory: {
            trajectory_id: `traj-${item.cascade_id}`,
            cascade_id: item.cascade_id,
            trajectory_type: 4,
            source: 1,
          },
          parent_cascade_id: null,
          parent_missing: false,
          step_count: item.step_count,
          steps: [{ idx }] as unknown as SessionDetails['steps'],
        },
      });
      mockGetSnapshot.mockResolvedValueOnce(item);

      const { unmount } = render(
        <FilesPanel cascadeId={item.cascade_id} stepIdxs={[idx]} />,
      );
      await act(async () => {});

      expect(mockGetSnapshot).toHaveBeenLastCalledWith(item.cascade_id, idx);

      const fileList = screen.getByRole('list', { name: 'Файлы на шаге' });
      const items = within(fileList).getAllByRole('listitem');
      const expectedKeys = Object.keys(item.snapshot.files).sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
      expect(items).toHaveLength(expectedKeys.length);
      expect(items.map((li) => within(li).getByRole('button').textContent)).toEqual(expectedKeys);

      if (item.cascade_id.startsWith('7363ff4a')) {
        expect(idx).toBe(102);
        const fullCount = items.filter((li) => within(li).queryByText('Полный') !== null).length;
        const partialCount = items.filter((li) => within(li).queryByText('Частичный') !== null).length;
        const deletedCount = items.filter((li) => within(li).queryByText('удалён') !== null).length;
        expect(fullCount).toBe(11);
        expect(partialCount).toBe(1);
        expect(deletedCount).toBe(3);

        const partialItem = items.find((li) =>
          li.textContent?.includes('f:/ai/antigravity/temp_test_image.png'),
        );
        expect(partialItem).toBeTruthy();
        expect(within(partialItem!).getByText('Частичный')).toBeTruthy();

        const gates = within(screen.getByRole('list', { name: 'Проверки' }))
          .getAllByRole('listitem')
          .map((li) => li.textContent);
        expect(gates).toEqual([
          'typecheck: не запускался',
          'build: не запускался',
          'tests: шаг 40, код 0',
          'cargo test: не запускался',
        ]);
      }

      if (item.cascade_id.startsWith('55a0438d')) {
        expect(idx).toBe(470);
        expect(within(items[0]).getByText('Конфликт')).toBeTruthy();
        fireEvent.click(within(items[0]).getByRole('button', { name: 'f:/ai/antigravity/scripts/check_roles.mjs' }));

        const viewer = screen.getByRole('region', { name: 'Просмотр файла' });
        const conflicts = within(viewer).getByRole('list', { name: 'Конфликты' });
        expect(within(conflicts).getByRole('listitem').textContent).toContain(
          'шаг 470, edit_file: фрагмент не найден',
        );
        expect(within(viewer).getAllByTestId('diff-line').length).toBeGreaterThan(0);
      }

      unmount();
    }
  });
});
