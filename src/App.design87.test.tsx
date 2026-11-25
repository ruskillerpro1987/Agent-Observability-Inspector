// @vitest-environment jsdom
// Тесты верификатора шага 8.7: отметки ✔/✘/? значками (MarkedText), подписи кнопок шапки (ТЗ docs/tasks/step_8.7_tz.md §3).
import '../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';

// Пакет аудита можно подменить в одном тесте (E6); по умолчанию — настоящий buildAuditPacket.
const packetOverride = vi.hoisted(() => ({
  fn: null as null | ((p: import('./analysis/audit').AuditPacket) => import('./analysis/audit').AuditPacket),
}));
vi.mock('./analysis/audit', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./analysis/audit')>();
  return {
    ...actual,
    buildAuditPacket: (...args: Parameters<typeof actual.buildAuditPacket>) => {
      const packet = actual.buildAuditPacket(...args);
      return packetOverride.fn === null ? packet : packetOverride.fn(packet);
    },
  };
});
import { AuditPanel } from './components/audit/AuditPanel';
import { useLayoutStore } from './store/useLayoutStore';
import { useSessionStore } from './store/useSessionStore';
import type { SessionDetails } from './types/sessions';

interface DemoFixture {
  sessions: Record<string, SessionDetails>;
}

const DEMO: DemoFixture = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/demo/aoi_demo.json'), 'utf8'),
);

const SESSION_7363 = '7363ff4a-5f34-40b5-85c8-0b899c254816';
const SESSION_7542 = '75424907-12ef-4f9d-b183-6f53a070d806';
const WAIT_OPTS = { timeout: 2500 };
const MARKS = ['✔', '✘', '?'];

/** Значок, которого ждём для строки с отметкой: ✔ → pass, ? → question, ✘ → warning при тоне warning, иначе error. */
function expectedMarkIcon(mark: string, tone: string | null): string {
  if (mark === '✔') return 'pass';
  if (mark === '?') return 'question';
  return tone === 'warning' ? 'warning' : 'error';
}

/**
 * Строка .audit-row с отметкой: ровно три дочерних узла — значок, span.audit-mark «<отметка> », текст без отметки.
 * Без отметки — никаких значков и span.audit-mark внутри строки.
 * Возвращает имя значка или null.
 */
function checkRow(row: Element, tone: string | null, context: string): string | null {
  const text = row.textContent ?? '';
  const mark = MARKS.includes(text[0]) && text[1] === ' ' ? text[0] : null;
  if (mark === null) {
    expect(row.querySelectorAll('.aoi-icon, .audit-mark'), `${context}: «${text.slice(0, 40)}»`).toHaveLength(0);
    return null;
  }
  const icon = expectedMarkIcon(mark, tone);
  const nodes = row.childNodes;
  expect(nodes, `${context}: три узла в «${text.slice(0, 40)}»`).toHaveLength(3);
  const iconEl = nodes[0] as HTMLElement;
  expect(iconEl.nodeType).toBe(Node.ELEMENT_NODE);
  expect(iconEl.outerHTML).toBe(`<span class="codicon codicon-${icon} aoi-icon" aria-hidden="true"></span>`);
  const markEl = nodes[1] as HTMLElement;
  expect(markEl.outerHTML).toBe(`<span class="audit-mark">${mark} </span>`);
  expect(nodes[2].nodeType).toBe(Node.TEXT_NODE);
  expect(nodes[2].textContent).toBe(text.slice(2));
  return icon;
}

afterEach(() => {
  cleanup();
});

describe('8.7 §3.1: AuditPanel — отметки значками на настоящих данных демо', () => {
  afterEach(() => {
    useSessionStore.setState(useSessionStore.getInitialState(), true);
  });

  function countIcons(sessionId: string): Record<string, number> {
    const { unmount } = render(<AuditPanel steps={DEMO.sessions[sessionId].steps} sessionId={sessionId} />);
    const panel = screen.getByRole('region', { name: 'Аудит сессии' });
    const counts: Record<string, number> = {};
    const rows = [...panel.querySelectorAll('.audit-row')];
    expect(rows.length).toBeGreaterThan(0);
    for (const row of rows) {
      const icon = checkRow(row, row.getAttribute('data-tone'), sessionId.slice(0, 8));
      const key = `${row.tagName}:${icon ?? 'none'}`;
      counts[key] = (counts[key] ?? 0) + 1;
    }
    // все span.audit-mark — только прямые дети строк .audit-row, по одному на строку с отметкой
    const marks = [...panel.querySelectorAll('.audit-mark')];
    expect(marks.every((m) => m.parentElement?.classList.contains('audit-row'))).toBe(true);
    unmount();
    return counts;
  }

  it('E1 7363ff4a: ✔ → pass ×5, ✘ с тоном error → error ×1, ✘ с тоном warning → warning ×1; прочие строки без значков', () => {
    expect(countIcons(SESSION_7363)).toEqual({
      'SPAN:pass': 5,
      'SPAN:error': 1,
      'SPAN:warning': 1,
      'SPAN:none': 24,
      'BUTTON:none': 27,
    });
  });

  it('E2 75424907: ✔ → pass в span ×15 и в кнопках ×6, ? → question ×3, ✘ → error ×1', () => {
    expect(countIcons(SESSION_7542)).toEqual({
      'SPAN:pass': 15,
      'BUTTON:pass': 6,
      'SPAN:question': 3,
      'SPAN:error': 1,
      'SPAN:none': 28,
      'BUTTON:none': 33,
    });
  });

  // SYNTHETIC-FIXTURE: в демо нет строки-кнопки «✘» с тоном warning (пункт процесса «не выполнено» уровня предупреждения с номером шага);
  // в настоящем пакете 7363ff4a у первых двух пунктов процесса подменены status/severity/stepIdx; спецификация: docs/tasks/step_8.7_tz.md §1 Д
  it('E6 строки-кнопки с «✘»: тон warning → значок warning, тон error → значок error (пакет 7363ff4a с подменёнными пунктами процесса)', () => {
    packetOverride.fn = (p) => {
      if (p.process === null || p.process.length < 2) throw new Error('в пакете 7363ff4a нет пунктов процесса');
      return {
        ...p,
        process: p.process.map((it, i) =>
          i === 0 ? { ...it, status: 'missing', severity: 'warning', stepIdx: 3 }
            : i === 1 ? { ...it, status: 'missing', severity: 'error', stepIdx: 4 } : it,
        ),
      };
    };
    try {
      render(<AuditPanel steps={DEMO.sessions[SESSION_7363].steps} sessionId={SESSION_7363} />);
      const panel = screen.getByRole('region', { name: 'Аудит сессии' });
      const buttons = [...panel.querySelectorAll('section[aria-labelledby="audit-sec-process"] button.audit-row')];
      expect(buttons.map((b) => [b.getAttribute('data-tone'), checkRow(b, b.getAttribute('data-tone'), 'процесс')])).toEqual([
        ['warning', 'warning'],
        ['error', 'error'],
      ]);
      expect(buttons[0].textContent?.startsWith('✘ [предупреждение] ')).toBe(true);
      expect(buttons[1].textContent?.startsWith('✘ [ошибка] ')).toBe(true);
    } finally {
      packetOverride.fn = null;
    }
  });
});

describe('8.7 §3.2: MarkedText напрямую', () => {
  async function renderMarked(text: string, tone?: string | null): Promise<HTMLElement> {
    // путь не литералом: на коде до 8.7 файла нет — падают только эти тесты, а не весь файл
    const path = './components/audit/MarkedText';
    const mod = (await import(/* @vite-ignore */ path)) as typeof import('./components/audit/MarkedText');
    const { container } = render(
      <span className="audit-row">
        <mod.MarkedText text={text} tone={tone} />
      </span>,
    );
    return container.firstElementChild as HTMLElement;
  }

  const cases: Array<[string, string | null | undefined, string]> = [
    ['✔ готово', undefined, '<span class="codicon codicon-pass aoi-icon" aria-hidden="true"></span><span class="audit-mark">✔ </span>готово'],
    ['✘ нет', undefined, '<span class="codicon codicon-error aoi-icon" aria-hidden="true"></span><span class="audit-mark">✘ </span>нет'],
    ['✘ нет', 'error', '<span class="codicon codicon-error aoi-icon" aria-hidden="true"></span><span class="audit-mark">✘ </span>нет'],
    ['✘ нет', 'warning', '<span class="codicon codicon-warning aoi-icon" aria-hidden="true"></span><span class="audit-mark">✘ </span>нет'],
    ['✘ нет', null, '<span class="codicon codicon-error aoi-icon" aria-hidden="true"></span><span class="audit-mark">✘ </span>нет'],
    ['? не ясно', undefined, '<span class="codicon codicon-question aoi-icon" aria-hidden="true"></span><span class="audit-mark">? </span>не ясно'],
    ['? не ясно', 'warning', '<span class="codicon codicon-question aoi-icon" aria-hidden="true"></span><span class="audit-mark">? </span>не ясно'],
    ['✔ ', 'ok', '<span class="codicon codicon-pass aoi-icon" aria-hidden="true"></span><span class="audit-mark">✔ </span>'],
    ['✔  два', undefined, '<span class="codicon codicon-pass aoi-icon" aria-hidden="true"></span><span class="audit-mark">✔ </span> два'],
    ['✔', undefined, '✔'],
    ['✔x', undefined, '✔x'],
    ['', undefined, ''],
    ['— не применимо', 'na', '— не применимо'],
    ['[ошибка] шаг 3', 'error', '[ошибка] шаг 3'],
    ['x ✔ a', undefined, 'x ✔ a'],
    [' ✔ a', undefined, ' ✔ a'],
    ['! a', undefined, '! a'],
  ];

  for (const [text, tone, html] of cases) {
    it(`E3 «${text}» (tone ${String(tone)})`, async () => {
      const row = await renderMarked(text, tone);
      expect(row.innerHTML).toBe(html);
      expect(row.textContent).toBe(text);
    });
  }
});

describe('8.7 §3.3: всё окно на демо-данных (demoMain)', () => {
  function getPane(): HTMLElement {
    return screen.getByRole('region', { name: 'Выбранная сессия' });
  }

  beforeAll(async () => {
    cleanup();
    useSessionStore.setState(useSessionStore.getInitialState(), true);
    useLayoutStore.getState().reset();
    document.body.innerHTML = '<div id="root"></div>';
    await import('./demo/demoMain');
    await waitFor(() => {
      expect(useSessionStore.getState().listStatus).toBe('success');
    }, WAIT_OPTS);
  });

  afterAll(() => {
    useSessionStore.setState(useSessionStore.getInitialState(), true);
    useLayoutStore.getState().reset();
    document.body.innerHTML = '';
    delete (window as { __TAURI_INTERNALS__?: unknown }).__TAURI_INTERNALS__;
    delete (window as { __TAURI_EVENT_PLUGIN_INTERNALS__?: unknown }).__TAURI_EVENT_PLUGIN_INTERNALS__;
  });

  function checkHeaderButton(name: string, icon: string): HTMLElement {
    const btn = screen.getByRole('button', { name });
    expect(btn.getAttribute('title')).toBe(name);
    expect(btn.getAttribute('aria-label')).toBe(name);
    expect(btn.innerHTML).toBe(
      `<span class="codicon codicon-${icon} aoi-icon" aria-hidden="true"></span><span class="header-btn__label">${name}</span>`,
    );
    // с шага 8.8 кнопка панели сессий — первый ребёнок шапки, кнопка инспектора — в .header-controls
    if (icon === 'layout-sidebar-left') {
      expect(btn.parentElement?.matches('header.app-header')).toBe(true);
      expect(btn.parentElement?.firstElementChild).toBe(btn);
    } else {
      expect(btn.closest('header.app-header .header-controls')).not.toBeNull();
    }
    return btn;
  }

  it('E4 кнопки шапки: значок + span.header-btn__label с подписью, title = aria-label = подпись; при сворачивании меняются все три', () => {
    try {
      const left = checkHeaderButton('Свернуть панель сессий', 'layout-sidebar-left');
      const right = checkHeaderButton('Свернуть инспектор', 'layout-sidebar-right');
      expect(document.querySelectorAll('.header-btn__label')).toHaveLength(2);

      fireEvent.click(left);
      checkHeaderButton('Развернуть панель сессий', 'layout-sidebar-left');
      fireEvent.click(right);
      checkHeaderButton('Развернуть инспектор', 'layout-sidebar-right');

      fireEvent.click(screen.getByRole('button', { name: 'Развернуть панель сессий' }));
      fireEvent.click(screen.getByRole('button', { name: 'Развернуть инспектор' }));
      checkHeaderButton('Свернуть панель сессий', 'layout-sidebar-left');
      checkHeaderButton('Свернуть инспектор', 'layout-sidebar-right');
      expect(document.querySelectorAll('.header-btn__label')).toHaveLength(2);
    } finally {
      act(() => {
        useLayoutStore.setState({ leftCollapsed: false, rightCollapsed: false });
      });
    }
  });

  it('E5 99115745 → «Сабы»: заявления в отчётах — значки ✔ pass ×3, ✘ error ×3; прочие строки карточек без значков отметок', async () => {
    const pane = getPane();
    const tree = await screen.findByRole('tree', { name: 'Дерево сессий' }, WAIT_OPTS);
    fireEvent.click(within(tree).getByRole('button', { name: /99115745/ }));
    await within(pane).findByRole('heading', { level: 2, name: 'Сессия 99115745' }, WAIT_OPTS);
    fireEvent.click(within(pane).getByRole('button', { name: 'Сабы' }));
    await within(pane).findByText('Сабов 4 · нужно посмотреть 3 · ошибок чтения 0', undefined, WAIT_OPTS);

    const panel = pane.querySelector('.subagents-panel')!;
    const claimRows = new Set(panel.querySelectorAll('.subagent-report > ul > li > span.audit-row'));
    const counts: Record<string, number> = {};
    for (const row of panel.querySelectorAll('.audit-row')) {
      if (!claimRows.has(row)) {
        // строки вне списка заявлений значков отметок не получают (8.7 меняет только заявления)
        expect(row.querySelectorAll('.aoi-icon, .audit-mark'), (row.textContent ?? '').slice(0, 40)).toHaveLength(0);
        continue;
      }
      const icon = checkRow(row, null, 'заявление');
      const key = icon ?? 'none';
      counts[key] = (counts[key] ?? 0) + 1;
    }
    expect(counts).toEqual({ pass: 3, error: 3 });
  });
});
