// @vitest-environment jsdom
// Оформление карточки шага (StepCard, теперь в инспекторе) и зазор ленты (шаг 2.3-D; Y5/Y6 про оценку высоты по содержимому удалены в 2.4-B1): перенос строк, рамка, ограничение высоты, зазор.
// Написаны верификатором; агент не имеет права их менять.
import '../../../tests/_guard.mjs';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { makeSteps, mockLayout, realStep } from '../../../tests/_stream_helpers';
import { StepCard } from './StepCard';
import { ROW_GAP } from './StepRow';
import { StepStream } from './StepStream';

let restore: () => void;
beforeEach(() => { restore = mockLayout(); });
afterEach(() => { cleanup(); restore(); });

describe('StepCard: стили', () => {
  it('Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)', () => {
    for (const idx of [2, 12, 47, 18]) {
      const { unmount } = render(<StepCard step={realStep(idx)} />);
      const pres = Array.from(screen.getByRole('article', { name: `Шаг ${idx}` }).querySelectorAll('pre'));
      expect(pres.length).toBeGreaterThan(0);
      pres.forEach((pre) => {
        expect(pre.style.whiteSpace).toBe('pre-wrap');
        expect(pre.style.overflowWrap).toBe('anywhere');
        expect(pre.style.maxHeight).toBe('240px');
        expect(pre.style.overflow).toBe('auto');
      });
      unmount();
    }
  });

  it('Y2: у карточки есть рамка 1px solid и внутренний отступ 8px, размер считается с учётом рамки', () => {
    render(<StepCard step={realStep(0)} />);
    const a = screen.getByRole('article', { name: 'Шаг 0' });
    expect(a.style.border).toContain('1px solid');
    expect(a.style.padding).toBe('8px');
    expect(a.style.boxSizing).toBe('border-box');
  });

  it('Y2b: корневой элемент карточки имеет класс step-card', () => {
    render(<StepCard step={realStep(0)} />);
    expect(screen.getByRole('article', { name: 'Шаг 0' }).classList.contains('step-card')).toBe(true);
  });

  it('Y3: промпт и ответ (user_prompt/final_response) тоже в ограниченных pre', () => {
    render(<StepCard step={{ ...realStep(0), user_prompt: 'x\n'.repeat(500), final_response: 'y\n'.repeat(500) }} />);
    const pres = Array.from(screen.getByRole('article').querySelectorAll('pre'));
    expect(pres).toHaveLength(2);
    pres.forEach((p) => expect(p.style.maxHeight).toBe('240px'));
  });
});

describe('StepStream: зазор и оценка высоты', () => {
  it('Y4: у каждого элемента ленты нижний отступ ROW_GAP (зазор входит в измеряемую высоту, а не в margin)', () => {
    render(<StepStream steps={makeSteps(50)} />);
    const items = screen.getAllByRole('listitem');
    expect(items.length).toBeGreaterThan(0);
    items.forEach((li) => {
      expect(li.style.paddingBottom).toBe(`${ROW_GAP}px`);
      expect(li.style.boxSizing).toBe('border-box');
      expect(li.style.marginBottom).toBe('');
    });
  });
});
