// @vitest-environment jsdom
import '../../../tests/_guard.mjs';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { makeSteps, mockLayout, REAL_STEPS } from '../../../tests/_stream_helpers';
import { ROW_GAP, ROW_STRIDE } from './StepRow';
import { StepStream } from './StepStream';

let restore: () => void;
beforeEach(() => {
  restore = mockLayout();
});
afterEach(() => {
  cleanup();
  restore();
});

describe('StepStream 7.2-B: индекс вызовов и шаг ленты 30px', () => {
  it('строка результата в ленте показывает цель вызова из другого шага', () => {
    render(<StepStream steps={REAL_STEPS} />);
    const row2 = screen.getByRole('article', { name: 'Шаг 2' });
    expect(row2.querySelector('.step-row__summary')?.textContent).toBe('view_file Antigravity/PROJECT_RULES.md');
    const row23 = screen.getByRole('article', { name: 'Шаг 23' });
    expect(row23.querySelector('.step-row__summary')?.textContent).toBe(
      'run_command Get-Item "non_existent_file_test_error_12345.xyz"',
    );
    expect(row23.querySelector('.step-row__problem--error')?.textContent).toBe('код 1');
  });

  it('высота ленты и элементов использует ROW_STRIDE=30, а paddingBottom равен ROW_GAP=2', () => {
    expect(ROW_STRIDE).toBe(30);
    expect(ROW_GAP).toBe(2);
    render(<StepStream steps={makeSteps(50)} />);
    const inner = screen.getByRole('list', { name: 'Лента шагов' }).firstElementChild as HTMLElement;
    expect(inner.style.height).toBe(`${50 * ROW_STRIDE}px`);
    const items = screen.getAllByRole('listitem');
    expect(items.length).toBeGreaterThan(0);
    items.forEach((li, i) => {
      expect(li.style.height).toBe('30px');
      expect(li.style.transform).toBe(`translateY(${i * 30}px)`);
      expect(li.style.paddingBottom).toBe('2px');
    });
  });
});
