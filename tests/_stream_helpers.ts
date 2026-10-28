// Общие помощники тестов ленты шагов (шаг 2.3). Написаны верификатором.
// В jsdom нет вёрстки, поэтому размеры окна и карточек подменяются вручную.
import { fireEvent } from '@testing-library/react';
import type { DecodedStep } from '../src/types/domain';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

export const VIEWPORT_HEIGHT = 600;
export const CARD_HEIGHT = 100;

/** Реальные шаги сессии 7363ff4a, отсортированные по idx. */
export const REAL_STEPS: DecodedStep[] = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/real_steps_7363ff4a.json'), 'utf8'),
);

export function realStep(idx: number): DecodedStep {
  const s = REAL_STEPS.find((x) => x.idx === idx);
  if (!s) {
    throw new Error(`нет шага ${idx} в фикстуре`);
  }
  return s;
}

export function mockLayout(): () => void {
  const heightOf = (el: Element): number =>
    el.getAttribute('role') === 'list' ? VIEWPORT_HEIGHT : el.getAttribute('role') === 'listitem' ? CARD_HEIGHT : 0;
  const props: Array<[object, string, (el: Element) => number]> = [
    [HTMLElement.prototype, 'offsetHeight', heightOf],
    [HTMLElement.prototype, 'offsetWidth', () => 800],
    [Element.prototype, 'clientHeight', heightOf],
    [Element.prototype, 'clientWidth', () => 800],
  ];
  const saved = props.map(([proto, name]) => Object.getOwnPropertyDescriptor(proto, name));
  props.forEach(([proto, name, fn]) => {
    Object.defineProperty(proto, name, { configurable: true, get(this: Element) { return fn(this); } });
  });
  const savedRect = Element.prototype.getBoundingClientRect;
  Element.prototype.getBoundingClientRect = function (this: Element) {
    const h = heightOf(this);
    return { x: 0, y: 0, top: 0, left: 0, right: 800, bottom: h, width: 800, height: h, toJSON() { return {}; } } as DOMRect;
  };
  return () => {
    props.forEach(([proto, name], i) => {
      const d = saved[i];
      if (d) Object.defineProperty(proto, name, d);
      else delete (proto as Record<string, unknown>)[name];
    });
    Element.prototype.getBoundingClientRect = savedRect;
  };
}

export function scrollTo(el: HTMLElement, top: number): void {
  el.scrollTop = top;
  fireEvent.scroll(el);
}

export function makeSteps(n: number, tag = 'ответ'): DecodedStep[] {
  return Array.from({ length: n }, (_, i) => ({
    idx: i,
    step_type: 'ModelTurn' as const,
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: `${tag}-${i}`,
    tool_calls: [],
    tool_result: null,
  }));
}
