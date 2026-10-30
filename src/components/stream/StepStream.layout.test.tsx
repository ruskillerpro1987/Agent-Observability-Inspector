// @vitest-environment jsdom
// Лента шагов не задаёт себе высоту от окна (шаг 2.5-C). Написано верификатором.
// Живая проверка 2.5-B показала: height 70vh + заголовок над лентой > высоты центра → лишняя внешняя прокрутка.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { makeSteps, mockLayout } from '../../../tests/_stream_helpers';
import { StepStream } from './StepStream';

let restore: () => void;
beforeEach(() => {
  restore = mockLayout();
});
afterEach(() => {
  cleanup();
  restore();
});
const src = readFileSync(resolve(process.cwd(), 'src/components/stream/StepStream.tsx'), 'utf8');

describe('StepStream: высота определяется контейнером', () => {
  it('H1: в исходнике ленты нет высот в vh/dvh/svh/lvh', () => {
    expect(src).not.toMatch(/\d\s*[dsl]?vh\b/);
    expect(src).not.toMatch(/['"`]\s*\d+(?:\.\d+)?\s*[dsl]?vh\s*['"`]/);
  });
  it('H2: inline-высота контейнера прокрутки — 100% (остаток задаёт flex в App.css), overflow: auto', () => {
    render(<StepStream steps={makeSteps(30)} />);
    const el = screen.getByRole('list', { name: 'Лента шагов' });
    expect(el.style.height).toBe('100%');
    expect(el.style.overflow).toBe('auto');
  });
  it('H3: контейнер не использует фиксированные px/vh/max-height', () => {
    render(<StepStream steps={makeSteps(30)} />);
    const el = screen.getByRole('list', { name: 'Лента шагов' });
    expect(el.style.maxHeight).toBe('');
    expect(el.style.minHeight).not.toMatch(/vh|px(?!\b)/);
    expect(el.style.height).not.toMatch(/px|vh/);
  });
});
