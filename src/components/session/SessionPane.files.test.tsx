// @vitest-environment jsdom
// Написан tester по ТЗ 4.2-B (B7).
import '../../../tests/_guard.mjs';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useSessionStore } from '../../store/useSessionStore';
import type { SessionDetails } from '../../types/sessions';
import { SessionPane } from './SessionPane';

vi.mock('../stream/StepStream', () => ({
  StepStream: () => <div role="list" aria-label="Лента шагов" data-testid="stream" />,
}));
vi.mock('../audit/AuditPanel', () => ({
  AuditPanel: ({ steps, sessionId }: { steps: unknown[]; sessionId: string }) => (
    <div data-testid="audit" data-sid={sessionId} data-n={steps.length} />
  ),
}));
vi.mock('../diff/FilesPanel', () => ({
  FilesPanel: ({ cascadeId, stepIdxs }: { cascadeId: string; stepIdxs: number[] }) => (
    <div
      data-testid="files-panel"
      data-cascade-id={cascadeId}
      data-step-idxs={JSON.stringify(stepIdxs)}
    />
  ),
}));

const SID_A = '6c8c9cd8-f549-4add-938c-9611919cb1f7';
const SID_B = 'bbbbbbbb-f549-4add-938c-9611919cb1f7';

// SYNTHETIC-FIXTURE: минимальный SessionDetails для проверки вкладки «Файлы» в SessionPane, спецификация: step_4.2b_tz.md B7
function seed(id: string, idxs: number[]) {
  const steps = idxs.map((idx) => ({ idx, tool_result: null })) as unknown as SessionDetails['steps'];
  useSessionStore.setState({
    detailsStatus: 'success',
    details: {
      cascade_id: id,
      trajectory: { trajectory_id: `t-${id}`, cascade_id: id, trajectory_type: 4, source: 1 },
      parent_cascade_id: null,
      parent_missing: false,
      step_count: steps.length,
      steps,
    },
  });
}

const btn = (name: string) => screen.getByRole('button', { name });

beforeEach(() => {
  useSessionStore.setState(useSessionStore.getInitialState(), true);
});
afterEach(cleanup);

describe('SessionPane: вкладка «Файлы» (B7)', () => {
  it('S1: третья кнопка «Файлы» в группе «Вид сессии» с aria-pressed', () => {
    seed(SID_A, [1, 2]);
    render(<SessionPane />);

    const group = screen.getByRole('group', { name: 'Вид сессии' });
    const buttons = within(group).getAllByRole('button');
    expect(buttons.map((b) => b.textContent)).toEqual(['Лента', 'Аудит', 'Файлы']);
    expect(btn('Лента').getAttribute('aria-pressed')).toBe('true');
    expect(btn('Аудит').getAttribute('aria-pressed')).toBe('false');
    expect(btn('Файлы').getAttribute('aria-pressed')).toBe('false');
  });

  it('S2: клик по «Файлы» монтирует FilesPanel с cascadeId и отсортированными уникальными stepIdxs', () => {
    seed(SID_A, [10, 2, 10, 5]);
    render(<SessionPane />);

    fireEvent.click(btn('Файлы'));

    expect(btn('Файлы').getAttribute('aria-pressed')).toBe('true');
    expect(btn('Лента').getAttribute('aria-pressed')).toBe('false');
    expect(btn('Аудит').getAttribute('aria-pressed')).toBe('false');
    expect(screen.queryByTestId('stream')).toBeNull();
    expect(screen.queryByTestId('audit')).toBeNull();

    const files = screen.getByTestId('files-panel');
    expect(files.dataset.cascadeId).toBe(SID_A);
    expect(JSON.parse(files.dataset.stepIdxs ?? '[]')).toEqual([2, 5, 10]);
  });

  it('S3: переключение между Файлы / Лента / Аудит и сброс на Ленту при смене сессии', () => {
    seed(SID_A, [0, 3]);
    render(<SessionPane />);

    fireEvent.click(btn('Файлы'));
    expect(screen.getByTestId('files-panel')).toBeTruthy();

    fireEvent.click(btn('Аудит'));
    expect(screen.queryByTestId('files-panel')).toBeNull();
    expect(screen.getByTestId('audit')).toBeTruthy();

    fireEvent.click(btn('Лента'));
    expect(screen.getByTestId('stream')).toBeTruthy();

    fireEvent.click(btn('Файлы'));
    expect(screen.getByTestId('files-panel')).toBeTruthy();

    act(() => seed(SID_B, [1]));
    expect(btn('Лента').getAttribute('aria-pressed')).toBe('true');
    expect(btn('Файлы').getAttribute('aria-pressed')).toBe('false');
    expect(screen.getByTestId('stream')).toBeTruthy();
    expect(screen.queryByTestId('files-panel')).toBeNull();
  });

  it('S4: при пустой сессии (нет шагов) вкладка «Файлы» показывает «В сессии нет шагов» и не монтирует FilesPanel', () => {
    seed(SID_A, []);
    render(<SessionPane />);

    fireEvent.click(btn('Файлы'));

    expect(btn('Файлы').getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByText('В сессии нет шагов')).toBeTruthy();
    expect(screen.queryByTestId('files-panel')).toBeNull();
  });
});
