// VITEST-1: vitest 4 вместо 3 (Dependabot #1–#5: tinypool ×2 critical, vitest/@vitest/mocker moderate).
// Написан верификатором; агент не имеет права его менять.
// Красный до обновления (vitest 3.2.7, tinypool 1.1.1, ссылка на типы "vitest"), зелёный после.
// Заодно не даёт откатить обновление обратно.
import './_guard.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const readJson = (rel: string) => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));

// "4.1.12" -> [4, 1, 12]; не версия -> ошибка (а не тихое 0).
function ver(v: unknown): number[] {
  const m = typeof v === 'string' ? v.match(/^(\d+)\.(\d+)\.(\d+)/) : null;
  if (!m) throw new Error(`не версия: ${String(v)}`);
  return [Number(m[1]), Number(m[2]), Number(m[3])];
}
function atLeast(v: unknown, min: string): boolean {
  const a = ver(v);
  const b = ver(min);
  for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] > b[i];
  return true;
}

describe('VITEST-1: vitest 4', () => {
  const pkg = readJson('package.json');
  const lock = readJson('package-lock.json');

  it('D1: package.json — "vitest": "^4.1.12", vite остаётся "^6.4.6"', () => {
    expect(pkg.devDependencies.vitest).toBe('^4.1.12');
    expect(pkg.devDependencies.vite).toBe('^6.4.6');
  });

  it('D2: package-lock.json — корень и установленные vitest/@vitest/mocker >= 4.1.12', () => {
    expect(lock.packages[''].devDependencies.vitest).toBe('^4.1.12');
    expect(atLeast(lock.packages['node_modules/vitest']?.version, '4.1.12')).toBe(true);
    expect(atLeast(lock.packages['node_modules/@vitest/mocker']?.version, '4.1.12')).toBe(true);
  });

  it('D3: tinypool (2 critical) — нет в package-lock.json или >= 2.1.2', () => {
    const tp = lock.packages['node_modules/tinypool'];
    if (tp !== undefined) expect(atLeast(tp.version, '2.1.2')).toBe(true);
    const anyOld = Object.entries(lock.packages as Record<string, { version?: string }>)
      .filter(([k]) => k.endsWith('node_modules/tinypool'))
      .filter(([, v]) => !atLeast(v.version, '2.1.2'))
      .map(([k, v]) => `${k}@${v.version}`);
    expect(anyOld).toEqual([]);
  });

  it('D4: установленный vitest совпадает с package-lock.json (обновлено командой npm, а не руками)', () => {
    const installed = readJson('node_modules/vitest/package.json').version;
    expect(installed).toBe(lock.packages['node_modules/vitest'].version);
  });

  it('D5: vite.config.ts — первая строка ссылается на типы "vitest/config", старой ссылки "vitest" нет', () => {
    const text = fs.readFileSync(path.join(ROOT, 'vite.config.ts'), 'utf8');
    expect(text.split(/\r?\n/)[0]).toBe('/// <reference types="vitest/config" />');
    expect(text).not.toMatch(/reference types="vitest"/);
  });
});
