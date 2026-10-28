// @vitest-environment jsdom
// Оформление карточки и ленты (шаг 2.3-D): перенос строк, рамка, ограничение высоты, зазор.
// Написаны верификатором; агент не имеет права их менять.
import '../../../tests/_guard.mjs';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { makeSteps, mockLayout, realStep, REAL_STEPS } from '../../../tests/_stream_helpers';
import { StepCard } from './StepCard';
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
  it('Y4: у каждого элемента ленты нижний отступ 8px (зазор входит в измеряемую высоту, а не в margin)', () => {
    render(<StepStream steps={makeSteps(50)} />);
    const items = screen.getAllByRole('listitem');
    expect(items.length).toBeGreaterThan(0);
    items.forEach((li) => {
      expect(li.style.paddingBottom).toBe('8px');
      expect(li.style.boxSizing).toBe('border-box');
      expect(li.style.marginBottom).toBe('');
    });
  });

  it('Y5: высота общей области = измеренные (по 100) + оценки остальных шагов, а не фиксированные 160 на шаг', () => {
    const steps = REAL_STEPS;
    render(<StepStream steps={steps} />);
    const n = screen.getAllByRole('listitem').length;
    const list = screen.getByRole('list', { name: 'Лента шагов' });
    const inner = list.firstElementChild as HTMLElement;
    // ожидаемое считаем независимо: измерено n карточек по 100, остальные — оценки из estimateStepHeight
    return import('./estimateStepHeight').then(({ estimateStepHeight }) => {
      const rest = steps.slice(n).reduce((s, st) => s + estimateStepHeight(st), 0);
      expect(parseFloat(inner.style.height)).toBe(n * 100 + rest);
      expect(parseFloat(inner.style.height)).not.toBe(n * 100 + (steps.length - n) * 160);
    });
  });

  it('Y6: оценка берётся по конкретному шагу: лента из длинных шагов выше ленты из коротких при тех же размерах окна', () => {
    const short = makeSteps(40);
    const long = makeSteps(40).map((s) => ({ ...s, final_response: 'x\n'.repeat(100) }));
    const { unmount } = render(<StepStream steps={short} />);
    const hs = parseFloat((screen.getByRole('list').firstElementChild as HTMLElement).style.height);
    unmount();
    render(<StepStream steps={long} />);
    const hl = parseFloat((screen.getByRole('list').firstElementChild as HTMLElement).style.height);
    expect(hl).toBeGreaterThan(hs);
  });
});
