import './_guard.mjs';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';

// main.tsx монтирует приложение через react-dom/client. Среда тестов — node (без DOM),
// поэтому createRoot подменяем и проверяем, КАК его вызвали, а не значения констант.
const { createRoot, render } = vi.hoisted(() => {
  const render = vi.fn();
  const createRoot = vi.fn(() => ({ render }));
  return { createRoot, render };
});

vi.mock('react-dom/client', () => ({
  default: { createRoot },
  createRoot,
}));

import App, { App as NamedApp } from '../src/App';
import { renderApp } from '../src/main';

/** Подменяет глобальный document: getElementById отдаёт контейнер только для id="root". */
function stubDocument(rootContainer: unknown) {
  const getElementById = vi.fn((id: string) => (id === 'root' ? rootContainer : null));
  vi.stubGlobal('document', { getElementById });
  return getElementById;
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

describe('App: реально отрисованная разметка', () => {
  const html = renderToStaticMarkup(React.createElement(App));

  it('корневой элемент — <main class="container">', () => {
    expect(html).toMatch(/^<main class="container">/);
    expect(html).toMatch(/<\/main>$/);
  });

  it('без заголовка и подзаголовка приложения (шаг 8.8: название показывает строка заголовка окна)', () => {
    expect(html).not.toContain('<h1>');
    expect(html).not.toContain('Agent Observability Inspector');
    expect(html).not.toContain('Pure Antigravity Edition');
    expect(html).toContain('<header class="app-header"><button type="button" aria-label="Свернуть панель сессий"');
  });

  it('default-экспорт — тот же компонент, что и именованный (его импортирует main.tsx)', () => {
    expect(App).toBe(NamedApp);
  });
});

describe('renderApp: монтирование в корневой контейнер', () => {
  it('без document (среда без DOM) возвращает false и не создаёт React-root', () => {
    expect(typeof document).toBe('undefined');
    expect(renderApp()).toBe(false);
    expect(createRoot).not.toHaveBeenCalled();
  });

  it('если контейнера #root нет, возвращает false и не создаёт React-root', () => {
    const getElementById = stubDocument(null);
    expect(renderApp()).toBe(false);
    expect(getElementById).toHaveBeenCalledWith('root');
    expect(createRoot).not.toHaveBeenCalled();
  });

  it('монтирует <App/> внутри <StrictMode> именно в найденный контейнер #root', () => {
    const container = { name: 'root-container' };
    stubDocument(container);

    expect(renderApp()).toBe(true);

    expect(createRoot).toHaveBeenCalledTimes(1);
    expect(createRoot).toHaveBeenCalledWith(container);
    expect(render).toHaveBeenCalledTimes(1);

    const element = render.mock.calls[0][0] as React.ReactElement<{ children: React.ReactElement }>;
    expect(element.type).toBe(React.StrictMode);
    expect(element.props.children.type).toBe(App);
  });
});

describe('index.html: точка входа', () => {
  const html = readFileSync(fileURLToPath(new URL('../index.html', import.meta.url)), 'utf8');

  it('содержит контейнер с id="root", в который монтирует renderApp', () => {
    expect(html).toMatch(/<div id="root"><\/div>/);
  });

  it('подключает /src/main.tsx как модуль', () => {
    expect(html).toMatch(/<script type="module" src="\/src\/main\.tsx"><\/script>/);
  });
});
