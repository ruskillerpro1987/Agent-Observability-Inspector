// Статический контракт раскладки (шаг 2.2-C). Написан верификатором; агент не имеет права его менять.
// Сам вид проверяется глазами при запуске `cargo tauri dev`; здесь только то, что без CSS страница развалится.
import './_guard.mjs';
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = resolve(__dirname, '..');
const read = (rel: string): string => readFileSync(join(root, rel), 'utf8');

describe('раскладка приложения', () => {
  it('L1: App.tsx подключает ./App.css, а файл существует', () => {
    expect(read('src/App.tsx')).toMatch(/import\s+['"]\.\/App\.css['"]/);
    expect(existsSync(join(root, 'src', 'App.css'))).toBe(true);
  });

  it('L2: в App.css есть .layout с display: flex, а боковая панель не сжимается до нуля', () => {
    const css = read('src/App.css');
    expect(css).toMatch(/\.layout\s*\{[^}]*display\s*:\s*flex/);
    expect(css).toMatch(/aside[^{]*\{[^}]*flex\s*:\s*0\s+0\s+\d+px/);
  });

  it('L3: App.tsx оборачивает сайдбар и панель в элемент с классом layout', () => {
    expect(read('src/App.tsx')).toMatch(/className="layout"[\s\S]*<SessionSidebar\s*\/>[\s\S]*<SessionPane\s*\/>[\s\S]*<\/div>/);
  });
});
