// @vitest-environment jsdom
// Тесты ленты шагов с виртуализацией (шаг 2.3, переработаны в 2.4-B1). Написаны верификатором; агент не имеет права их менять.
// В jsdom нет вёрстки: высота окна (600) подменяется в tests/_stream_helpers.ts. Карточки ленты теперь фиксированной высоты:
// шаг ленты ROW_STRIDE = 64 (карточка 56 + зазор 8), лента не измеряет карточки, а считает по константе.
import '../../../tests/_guard.mjs';
import { act, cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { makeSteps, mockLayout, REAL_STEPS, scrollTo, VIEWPORT_HEIGHT } from '../../../tests/_stream_helpers';
import { ROW_STRIDE } from './StepRow';
import { OVERSCAN, StepStream } from './StepStream';

let restore: () => void;
beforeEach(() => {
  restore = mockLayout();
});
afterEach(() => {
  cleanup();
  restore();
});

const scroller = () => screen.getByRole('list', { name: 'Лента шагов' });
const labels = () => screen.queryAllByRole('article').map((a) => a.getAttribute('aria-label'));
const idxs = () => labels().map((l) => Number((l ?? '').replace('Шаг ', '')));

describe('StepStream: виртуализация', () => {
  it('S1: пустой список — «В сессии нет шагов», ленты нет', () => {
    render(<StepStream steps={[]} />);
    expect(screen.getByText('В сессии нет шагов')).toBeTruthy();
    expect(screen.queryByRole('list')).toBeNull();
    expect(screen.queryAllByRole('article')).toHaveLength(0);
  });

  it('S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все', () => {
    render(<StepStream steps={makeSteps(5000)} />);
    const n = screen.queryAllByRole('article').length;
    expect(n).toBeGreaterThanOrEqual(7);
    expect(n).toBeLessThan(60);
    expect(labels()).toContain('Шаг 0');
    expect(labels()).not.toContain('Шаг 4999');
    expect(labels()).not.toContain('Шаг 2500');
  });

  it('S3: запас (overscan = 5): число карточек соответствует ceil(VIEWPORT_HEIGHT / ROW_STRIDE) + OVERSCAN', () => {
    render(<StepStream steps={makeSteps(5000)} />);
    const n = screen.queryAllByRole('article').length;
    const expected = Math.ceil(VIEWPORT_HEIGHT / ROW_STRIDE) + OVERSCAN;
    expect(n).toBeGreaterThanOrEqual(expected - 1);
    expect(n).toBeLessThanOrEqual(expected + 1);
  });

  it('S4: у ленты роль list и имя «Лента шагов», каждая карточка в listitem с data-index', () => {
    render(<StepStream steps={makeSteps(50)} />);
    const items = within(scroller()).getAllByRole('listitem');
    expect(items.length).toBe(screen.queryAllByRole('article').length);
    items.forEach((li, i) => {
      expect(li.getAttribute('data-index')).toBe(String(i));
      expect(within(li).getAllByRole('article')).toHaveLength(1);
    });
  });

  it('S5: карточки идут подряд по возрастанию без пропусков', () => {
    render(<StepStream steps={makeSteps(5000)} />);
    const ids = idxs();
    expect(ids[0]).toBe(0);
    ids.forEach((v, i) => expect(v).toBe(i));
  });

  it('S6: прокрутка вниз заменяет окно: начала уже нет, в DOM карточки из глубины', () => {
    render(<StepStream steps={makeSteps(5000)} />);
    act(() => scrollTo(scroller(), 100000));
    const ids = idxs();
    expect(ids.length).toBeGreaterThan(0);
    expect(ids.length).toBeLessThan(60);
    expect(ids).not.toContain(0);
    expect(Math.min(...ids)).toBeGreaterThan(300);
    ids.forEach((v, i) => i > 0 && expect(v).toBe(ids[i - 1] + 1));
  });

  it('S7: до конца ленты можно доскроллить: последний шаг достижим', () => {
    render(<StepStream steps={makeSteps(300)} />);
    act(() => scrollTo(scroller(), 10_000_000));
    expect(labels()).toContain('Шаг 299');
    expect(labels()).not.toContain('Шаг 0');
  });

  it('S8: прокрутка обратно наверх возвращает начало', () => {
    render(<StepStream steps={makeSteps(5000)} />);
    act(() => scrollTo(scroller(), 100000));
    act(() => scrollTo(scroller(), 0));
    expect(labels()).toContain('Шаг 0');
  });

  it('S9: в карточках из глубины ленты показан именно их текст (шаг ↔ карточка не перепутаны)', () => {
    render(<StepStream steps={makeSteps(5000)} />);
    act(() => scrollTo(scroller(), 100000));
    screen.queryAllByRole('article').forEach((a) => {
      const n = Number((a.getAttribute('aria-label') ?? '').replace('Шаг ', ''));
      expect(a.textContent).toContain(`ответ-${n}`);
    });
  });

  it('S10: длинная лента даёт прокручиваемый контейнер с ограниченной высотой', () => {
    render(<StepStream steps={makeSteps(5000)} />);
    const el = scroller() as HTMLElement;
    expect(el.style.overflow).toBe('auto');
    expect(el.style.height).not.toBe('');
  });
});

describe('StepStream: содержимое', () => {
  it('S11: реальные шаги: «Шаг 0» — задание, «Шаг 1» — модель с целями вызовов; подробностей в ленте нет (только краткая строка)', () => {
    render(<StepStream steps={REAL_STEPS} />);
    const a0 = screen.getByRole('article', { name: 'Шаг 0' });
    expect(a0.textContent).toContain('Задание');
    const a1 = screen.getByRole('article', { name: 'Шаг 1' });
    expect(a1.textContent).toContain('Модель');
    expect(a1.textContent).toContain('view_file Antigravity/PROJECT_RULES.md, view_file orchestration/SKILL.md');
    expect(within(a1).queryAllByRole('region')).toHaveLength(0);
    expect(a1.querySelectorAll('pre')).toHaveLength(0);
  });

  it('S12: номер в заголовке — это idx шага, а не позиция в массиве', () => {
    const steps = makeSteps(10).map((s, i) => ({ ...s, idx: 100 + i * 3 }));
    render(<StepStream steps={steps} />);
    expect(labels()[0]).toBe('Шаг 100');
    expect(labels()[1]).toBe('Шаг 103');
  });

  it('S13: новый набор шагов заменяет старый (старых карточек нет)', () => {
    const { rerender } = render(<StepStream steps={makeSteps(20)} />);
    expect(screen.getByText('ответ-0')).toBeTruthy();
    const other = makeSteps(3).map((s) => ({ ...s, final_response: `другой-${s.idx}` }));
    rerender(<StepStream steps={other} />);
    expect(screen.queryByText('ответ-0')).toBeNull();
    expect(screen.getByText('другой-0')).toBeTruthy();
    expect(screen.queryAllByRole('article')).toHaveLength(3);
  });

  it('S14: лента не меняет переданный массив шагов (заморожен — ошибки нет)', () => {
    const steps = Object.freeze(makeSteps(30).map((s) => Object.freeze(s))) as unknown as ReturnType<typeof makeSteps>;
    expect(() => render(<StepStream steps={steps} />)).not.toThrow();
  });

  it('S15: один шаг — одна карточка', () => {
    render(<StepStream steps={makeSteps(1)} />);
    expect(labels()).toEqual(['Шаг 0']);
  });
});
