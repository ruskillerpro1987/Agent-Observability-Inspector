import { describe, it, expect } from 'vitest';
import { pluralSteps, statusBarText } from './format';

describe('pluralSteps', () => {
  const cases: Array<[number, string]> = [
    [0, '0 шагов'], [1, '1 шаг'], [2, '2 шага'], [3, '3 шага'], [4, '4 шага'], [5, '5 шагов'],
    [10, '10 шагов'], [11, '11 шагов'], [12, '12 шагов'], [13, '13 шагов'], [14, '14 шагов'],
    [15, '15 шагов'], [20, '20 шагов'], [21, '21 шаг'], [22, '22 шага'], [24, '24 шага'], [25, '25 шагов'],
    [100, '100 шагов'], [101, '101 шаг'], [102, '102 шага'], [111, '111 шагов'], [112, '112 шагов'],
    [114, '114 шагов'], [121, '121 шаг'], [356, '356 шагов'], [1001, '1001 шаг'], [11000, '11000 шагов'],
  ];
  for (const [n, want] of cases) {
    it(`${n} → «${want}»`, () => {
      expect(pluralSteps(n)).toBe(want);
    });
  }
});

describe('statusBarText', () => {
  const d = (id: string, n: number) => ({ cascade_id: id, step_count: n });
  it('idle → «Сессия не выбрана» (даже если details почему-то заполнен)', () => {
    expect(statusBarText({ detailsStatus: 'idle', details: null })).toBe('Сессия не выбрана');
    expect(statusBarText({ detailsStatus: 'idle', details: d('abcdef12-0', 3) })).toBe('Сессия не выбрана');
  });
  it('loading → «Загрузка сессии»', () => {
    expect(statusBarText({ detailsStatus: 'loading', details: null })).toBe('Загрузка сессии');
  });
  it('error → «Сессия не загружена»', () => {
    expect(statusBarText({ detailsStatus: 'error', details: null })).toBe('Сессия не загружена');
  });
  it('success: первые 8 символов id, разделитель « · », шаги со склонением', () => {
    expect(statusBarText({ detailsStatus: 'success', details: d('7363ff4a-5f34-40b5-85c8-0b899c254816', 356) }))
      .toBe('Сессия 7363ff4a · 356 шагов');
    expect(statusBarText({ detailsStatus: 'success', details: d('aaaaaaaa-0000', 1) })).toBe('Сессия aaaaaaaa · 1 шаг');
    expect(statusBarText({ detailsStatus: 'success', details: d('bbbbbbbb-0000', 22) })).toBe('Сессия bbbbbbbb · 22 шага');
    expect(statusBarText({ detailsStatus: 'success', details: d('cccccccc-0000', 0) })).toBe('Сессия cccccccc · 0 шагов');
  });
  it('success без details (рассинхрон) → «Сессия не выбрана», без исключения', () => {
    expect(statusBarText({ detailsStatus: 'success', details: null })).toBe('Сессия не выбрана');
  });
});
