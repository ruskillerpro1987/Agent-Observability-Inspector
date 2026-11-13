// Доп. тест верификатора к шагу 5.2-B. Написан верификатором; агент не имеет права его менять.
// X1: formatCount не опирается на ICU (ТЗ п.3: «toLocaleString не использовать: разделитель зависит от версии ICU»).
//     В текущей версии Node русская локаль даёт тот же U+00A0, поэтому поведенческие тесты такую замену не ловят.
// X2: двузначная и пятизначная старшие группы (12 345, 12 345 678) — граница разбиения справа.
import './_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { formatCount } from '../src/components/telemetry/format';

const SRC = readFileSync(resolve(process.cwd(), 'src/components/telemetry/format.ts'), 'utf8');

describe('Доп. тесты верификатора: формат чисел 5.2-B', () => {
  it('X1: в format.ts нет toLocaleString и Intl', () => {
    expect(SRC).not.toMatch(/toLocaleString|Intl\s*\./);
  });

  it('X2: старшая группа из 2 цифр, разделитель U+00A0', () => {
    expect(formatCount(12345)).toBe('12 345');
    expect(formatCount(12345678)).toBe('12 345 678');
    expect(formatCount(100000)).toBe('100 000');
  });
});
