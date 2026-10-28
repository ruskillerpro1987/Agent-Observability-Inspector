// Зависимость для виртуализации ленты (шаг 2.3). Написан верификатором; агент не имеет права его менять.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const lock = JSON.parse(readFileSync(new URL('../package-lock.json', import.meta.url), 'utf8'));

describe('шаг 2.3: зависимость @tanstack/react-virtual', () => {
  it('D1: @tanstack/react-virtual 3.x указана в dependencies (не в devDependencies)', () => {
    expect(String(pkg.dependencies?.['@tanstack/react-virtual'])).toMatch(/^\^?3\.\d+\.\d+$/);
    expect(pkg.devDependencies?.['@tanstack/react-virtual']).toBeUndefined();
  });

  it('D2: пакет закреплён в package-lock.json', () => {
    const entry = lock.packages?.['node_modules/@tanstack/react-virtual'];
    expect(entry).toBeTruthy();
    expect(String(entry.version)).toMatch(/^3\./);
  });

  it('D3: другие библиотеки виртуализации не добавлены', () => {
    const all = { ...pkg.dependencies, ...pkg.devDependencies };
    for (const name of ['react-window', 'react-virtualized', 'react-virtuoso', 'react-window-infinite-loader']) {
      expect(all[name]).toBeUndefined();
    }
  });
});
