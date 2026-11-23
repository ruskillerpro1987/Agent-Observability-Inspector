// @vitest-environment jsdom
import '../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('./components/stream/StepStream', () => ({
  StepStream: () => <div role="list" aria-label="Лента шагов" data-testid="stream" />,
}));

import { AuditPanel } from './components/audit/AuditPanel';
import { StepInspector } from './components/inspector/StepInspector';
import { SessionPane } from './components/session/SessionPane';
import * as StepCardMod from './components/stream/StepCard';
import { useSessionStore } from './store/useSessionStore';
import type { DecodedStep } from './types/domain';
import type { SessionDetails } from './types/sessions';

const { StepCard } = StepCardMod;

interface DemoFixture {
  sessions: Record<string, SessionDetails>;
}

const DEMO: DemoFixture = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/demo/aoi_demo.json'), 'utf8'),
);

const SESSION_7363 = '7363ff4a-5f34-40b5-85c8-0b899c254816';
const SESSION_7542 = '75424907-12ef-4f9d-b183-6f53a070d806';

const DETAILS_7363 = DEMO.sessions[SESSION_7363];
const DETAILS_7542 = DEMO.sessions[SESSION_7542];
const STEPS_7363 = DETAILS_7363.steps;
const STEPS_7542 = DETAILS_7542.steps;

type AuditTone = 'error' | 'warning' | 'ok' | 'na';

function expectedAuditRowTone(text: string): AuditTone | null {
  if (text.startsWith('[ошибка]')) return 'error';
  if (text.startsWith('[предупреждение]')) return 'warning';
  if (text.startsWith('[справка]')) return null;
  if (text.startsWith('✔ ')) return 'ok';
  if (text.startsWith('✘ [ошибка]')) return 'error';
  if (text.startsWith('✘ [предупреждение]')) return 'warning';
  if (text.startsWith('✘ ')) return 'error';
  if (text.startsWith('? ')) return 'warning';
  if (/^— .+: не применимо — /.test(text)) return 'na';
  const testRun = /^шаг \d+ · прошло (\d+), упало (\d+), пропущено \d+$/.exec(text);
  if (testRun !== null) {
    const passed = Number(testRun[1]);
    const failed = Number(testRun[2]);
    if (failed > 0) return 'error';
    if (passed > 0) return 'ok';
    return null;
  }
  const cmdCode = / → код (-?\d+)$/.exec(text);
  if (cmdCode !== null) {
    return Number(cmdCode[1]) !== 0 ? 'error' : null;
  }
  return null;
}

function getDemoStep(steps: readonly DecodedStep[], idx: number): DecodedStep {
  const found = steps.find((s) => s.idx === idx);
  if (!found) {
    throw new Error(`В фикстуре не найден шаг ${idx}`);
  }
  return found;
}

function getStatusToneFn(): (status: number) => 'error' | 'cancelled' | undefined {
  const fn = (StepCardMod as Record<string, unknown>).statusTone;
  expect(typeof fn, 'StepCard должен экспортировать statusTone').toBe('function');
  return fn as (status: number) => 'error' | 'cancelled' | undefined;
}

function getExitCodeToneFn(): (exitCode: number) => 'error' | undefined {
  const fn = (StepCardMod as Record<string, unknown>).exitCodeTone;
  expect(typeof fn, 'StepCard должен экспортировать exitCodeTone').toBe('function');
  return fn as (exitCode: number) => 'error' | undefined;
}

function renderAuditWithAllChecks(steps: readonly DecodedStep[], sessionId: string): HTMLElement {
  render(<AuditPanel steps={steps} sessionId={sessionId} />);
  const panel = screen.getByRole('region', { name: 'Аудит сессии' });

  for (const label of [
    'Код: заглушки и фиктивные тесты',
    'Поведение: зацикливание и застревание',
    'Целостность свидетельств',
  ]) {
    const cb = screen.getByLabelText(label) as HTMLInputElement;
    if (!cb.checked) {
      fireEvent.click(cb);
    }
    expect(cb.checked).toBe(true);
  }

  const requiredInput = screen.getByLabelText(
    'Обязательные действия (по строке: название = регулярное выражение)',
  );
  fireEvent.change(requiredInput, {
    target: { value: 'Статус = git status\nНикогда = zzz_never_9183' },
  });

  expect(panel.querySelector('.audit-errors')).toBeNull();
  return panel;
}

function loadSessionInStore(details: SessionDetails): void {
  useSessionStore.setState({
    detailsStatus: 'success',
    selectedId: details.cascade_id,
    selectedStepIdx: null,
    details,
  });
}

beforeEach(() => {
  useSessionStore.setState(useSessionStore.getInitialState(), true);
});

afterEach(() => {
  cleanup();
  useSessionStore.setState(useSessionStore.getInitialState(), true);
});

describe('Разметка 8.3 — 4.1: тона строк аудита на настоящих данных', () => {
  it('у каждой строки .audit-row в обеих сессиях data-tone совпадает с таблицей п.1.1, встречаются все 5 случаев', () => {
    const seen = new Set<AuditTone | 'none'>();

    for (const [sessionId, steps] of [
      [SESSION_7363, STEPS_7363],
      [SESSION_7542, STEPS_7542],
    ] as const) {
      const panel = renderAuditWithAllChecks(steps, sessionId);
      const rows = [...panel.querySelectorAll('.audit-row')];
      expect(rows.length).toBeGreaterThan(20);

      for (const row of rows) {
        const text = row.textContent ?? '';
        const expected = expectedAuditRowTone(text);
        if (expected === null) {
          expect(row.hasAttribute('data-tone'), `${sessionId} | ${text}`).toBe(false);
          seen.add('none');
        } else {
          expect(row.getAttribute('data-tone'), `${sessionId} | ${text}`).toBe(expected);
          seen.add(expected);
        }
      }

      cleanup();
    }

    expect([...seen].sort()).toEqual(['error', 'na', 'none', 'ok', 'warning']);
  });

  it('75424907: коды команд 1/0, обязательные Статус/Никогда, и тон есть у button.audit-row и span.audit-row', () => {
    const panel = renderAuditWithAllChecks(STEPS_7542, SESSION_7542);
    const rows = [...panel.querySelectorAll('.audit-row')];

    const code1Rows = rows.filter((r) => (r.textContent ?? '').endsWith(' → код 1'));
    const code0Rows = rows.filter((r) => (r.textContent ?? '').endsWith(' → код 0'));
    expect(code1Rows.length).toBeGreaterThan(0);
    expect(code0Rows.length).toBeGreaterThan(0);

    for (const r of code1Rows) {
      expect(r.getAttribute('data-tone'), r.textContent ?? '').toBe('error');
    }
    for (const r of code0Rows) {
      expect(r.hasAttribute('data-tone'), r.textContent ?? '').toBe(false);
    }

    const doneReq = rows.filter((r) => /^✔ Статус \(шаг \d+\)$/.test(r.textContent ?? ''));
    const missingReq = rows.filter((r) => (r.textContent ?? '') === '✘ Никогда');
    expect(doneReq).toHaveLength(1);
    expect(missingReq).toHaveLength(1);
    expect(doneReq[0].tagName).toBe('BUTTON');
    expect(doneReq[0].getAttribute('data-tone')).toBe('ok');
    expect(missingReq[0].tagName).toBe('SPAN');
    expect(missingReq[0].getAttribute('data-tone')).toBe('error');

    const buttonsWithTone = [...panel.querySelectorAll('button.audit-row[data-tone]')];
    const spansWithTone = [...panel.querySelectorAll('span.audit-row[data-tone]')];
    expect(buttonsWithTone.length).toBeGreaterThan(0);
    expect(spansWithTone.length).toBeGreaterThan(0);
  });
});

describe('Разметка 8.3 — 4.2: чистые функции statusTone и exitCodeTone', () => {
  it('statusTone: 7 → error, 6 → cancelled; 0, 3, 5, 8 → undefined', () => {
    const statusTone = getStatusToneFn();
    expect(statusTone(7)).toBe('error');
    expect(statusTone(6)).toBe('cancelled');
    for (const status of [0, 3, 5, 8]) {
      expect(statusTone(status), `status=${status}`).toBeUndefined();
    }
  });

  it('exitCodeTone: 0 → undefined; 1, -1, 255 → error', () => {
    const exitCodeTone = getExitCodeToneFn();
    expect(exitCodeTone(0)).toBeUndefined();
    for (const code of [1, -1, 255]) {
      expect(exitCodeTone(code), `exitCode=${code}`).toBe('error');
    }
  });
});

describe('Разметка 8.3 — 4.3: карточка StepCard (шаги 7363ff4a)', () => {
  const step53 = getDemoStep(STEPS_7363, 53);
  const step51 = getDemoStep(STEPS_7363, 51);
  const step22 = getDemoStep(STEPS_7363, 22);
  const step23 = getDemoStep(STEPS_7363, 23);

  it('шаги 53 (ошибка), 51 (отменён), 22 (выполнен): SPAN/P с классом ровно step-status и точным data-tone', () => {
    const cases: Array<{
      step: DecodedStep;
      statusText: string;
      resultStatusText: string;
      tone: 'error' | 'cancelled' | null;
    }> = [
      {
        step: step53,
        statusText: 'Статус: ошибка',
        resultStatusText: 'Статус результата: ошибка',
        tone: 'error',
      },
      {
        step: step51,
        statusText: 'Статус: отменён',
        resultStatusText: 'Статус результата: отменён',
        tone: 'cancelled',
      },
      {
        step: step22,
        statusText: 'Статус: выполнен',
        resultStatusText: 'Статус результата: выполнен',
        tone: null,
      },
    ];

    for (const c of cases) {
      const { unmount } = render(<StepCard step={c.step} />);
      const article = screen.getByRole('article', { name: `Шаг ${c.step.idx}` });
      const header = article.querySelector(':scope > header') as HTMLElement;
      expect(header).not.toBeNull();

      const headStatus = within(header).getByText(c.statusText);
      expect(headStatus.tagName).toBe('SPAN');
      expect(headStatus.className).toBe('step-status');
      if (c.tone === null) {
        expect(headStatus.hasAttribute('data-tone')).toBe(false);
      } else {
        expect(headStatus.getAttribute('data-tone')).toBe(c.tone);
      }

      const resultSec = within(article).getByRole('region', { name: 'Результат вызова' });
      const resStatus = within(resultSec).getByText(c.resultStatusText);
      expect(resStatus.tagName).toBe('P');
      expect(resStatus.className).toBe('step-status');
      if (c.tone === null) {
        expect(resStatus.hasAttribute('data-tone')).toBe(false);
      } else {
        expect(resStatus.getAttribute('data-tone')).toBe(c.tone);
      }

      unmount();
    }
  });

  it('Код выхода: 1 и -1 → P.step-status с data-tone="error"; 0 → P.step-status без data-tone', () => {
    const step23Neg: DecodedStep = {
      ...step23,
      tool_result: { ...step23.tool_result!, exit_code: -1 },
    };

    const cases: Array<{ step: DecodedStep; text: string; tone: 'error' | null }> = [
      { step: step23, text: 'Код выхода: 1', tone: 'error' },
      { step: step23Neg, text: 'Код выхода: -1', tone: 'error' },
      { step: step22, text: 'Код выхода: 0', tone: null },
    ];

    for (const c of cases) {
      const { unmount } = render(<StepCard step={c.step} />);
      const resultSec = screen.getByRole('region', { name: 'Результат вызова' });
      const codeEl = within(resultSec).getByText(c.text);
      expect(codeEl.tagName).toBe('P');
      expect(codeEl.className).toBe('step-status');
      if (c.tone === null) {
        expect(codeEl.hasAttribute('data-tone')).toBe(false);
      } else {
        expect(codeEl.getAttribute('data-tone')).toBe(c.tone);
      }
      unmount();
    }
  });

  it('статусы шага и результата независимы: шаг 53 с status: 3 и шаг 22 с status: 6', () => {
    const step53OkHead: DecodedStep = { ...step53, status: 3 };
    const { unmount: unmount1 } = render(<StepCard step={step53OkHead} />);
    const art1 = screen.getByRole('article', { name: 'Шаг 53' });
    const head1 = within(art1.querySelector(':scope > header') as HTMLElement).getByText(
      'Статус: выполнен',
    );
    expect(head1.tagName).toBe('SPAN');
    expect(head1.className).toBe('step-status');
    expect(head1.hasAttribute('data-tone')).toBe(false);

    const res1 = within(
      within(art1).getByRole('region', { name: 'Результат вызова' }),
    ).getByText('Статус результата: ошибка');
    expect(res1.tagName).toBe('P');
    expect(res1.className).toBe('step-status');
    expect(res1.getAttribute('data-tone')).toBe('error');
    unmount1();

    const step22CancelledHead: DecodedStep = { ...step22, status: 6 };
    const { unmount: unmount2 } = render(<StepCard step={step22CancelledHead} />);
    const art2 = screen.getByRole('article', { name: 'Шаг 22' });
    const head2 = within(art2.querySelector(':scope > header') as HTMLElement).getByText(
      'Статус: отменён',
    );
    expect(head2.tagName).toBe('SPAN');
    expect(head2.className).toBe('step-status');
    expect(head2.getAttribute('data-tone')).toBe('cancelled');

    const res2 = within(
      within(art2).getByRole('region', { name: 'Результат вызова' }),
    ).getByText('Статус результата: выполнен');
    expect(res2.tagName).toBe('P');
    expect(res2.className).toBe('step-status');
    expect(res2.hasAttribute('data-tone')).toBe(false);
    unmount2();
  });
});

describe('Разметка 8.3 — 4.4: StepInspector, вкладка «Результат» (7363ff4a)', () => {
  const openResultTab = (stepIdx: number, details: SessionDetails = DETAILS_7363): HTMLElement => {
    loadSessionInStore(details);
    useSessionStore.getState().selectStep(stepIdx);
    render(<StepInspector />);
    fireEvent.click(screen.getByRole('tab', { name: 'Результат' }));
    return screen.getByRole('region', { name: 'Результат вызова' });
  };

  it('шаг 53 → «Статус результата: ошибка» (P.step-status, data-tone="error")', () => {
    const region = openResultTab(53);
    const el = within(region).getByText('Статус результата: ошибка');
    expect(el.tagName).toBe('P');
    expect(el.className).toBe('step-status');
    expect(el.getAttribute('data-tone')).toBe('error');
  });

  it('шаг 51 → «Статус результата: отменён» (P.step-status, data-tone="cancelled")', () => {
    const region = openResultTab(51);
    const el = within(region).getByText('Статус результата: отменён');
    expect(el.tagName).toBe('P');
    expect(el.className).toBe('step-status');
    expect(el.getAttribute('data-tone')).toBe('cancelled');
  });

  it('шаг 23 → «Код выхода: 1» (data-tone="error") и «Статус результата: выполнен» (без тона), класс везде step-status', () => {
    const region = openResultTab(23);
    const statusEl = within(region).getByText('Статус результата: выполнен');
    expect(statusEl.tagName).toBe('P');
    expect(statusEl.className).toBe('step-status');
    expect(statusEl.hasAttribute('data-tone')).toBe(false);

    const codeEl = within(region).getByText('Код выхода: 1');
    expect(codeEl.tagName).toBe('P');
    expect(codeEl.className).toBe('step-status');
    expect(codeEl.getAttribute('data-tone')).toBe('error');
  });

  it('шаг 22 → «Код выхода: 0» и «Статус результата: выполнен» (P.step-status без data-tone)', () => {
    const region = openResultTab(22);
    const statusEl = within(region).getByText('Статус результата: выполнен');
    expect(statusEl.tagName).toBe('P');
    expect(statusEl.className).toBe('step-status');
    expect(statusEl.hasAttribute('data-tone')).toBe(false);

    const codeEl = within(region).getByText('Код выхода: 0');
    expect(codeEl.tagName).toBe('P');
    expect(codeEl.className).toBe('step-status');
    expect(codeEl.hasAttribute('data-tone')).toBe(false);
  });

  it('шаг 23 с подменённым exit_code: -1 → «Код выхода: -1» (P.step-status, data-tone="error")', () => {
    const patchedDetails: SessionDetails = {
      ...DETAILS_7363,
      steps: DETAILS_7363.steps.map((s) =>
        s.idx === 23 && s.tool_result !== null
          ? { ...s, tool_result: { ...s.tool_result, exit_code: -1 } }
          : s,
      ),
    };
    const region = openResultTab(23, patchedDetails);
    const codeEl = within(region).getByText('Код выхода: -1');
    expect(codeEl.tagName).toBe('P');
    expect(codeEl.className).toBe('step-status');
    expect(codeEl.getAttribute('data-tone')).toBe('error');
  });
});

describe('Разметка 8.3 — 4.5: пустые состояния', () => {
  it('SessionPane без сессии: «Выберите сессию…» — P с классом ровно empty-state', () => {
    render(<SessionPane />);
    const pane = screen.getByRole('region', { name: 'Выбранная сессия' });
    const msg = within(pane).getByText('Выберите сессию в списке слева или откройте файл .db');
    expect(msg.tagName).toBe('P');
    expect(msg.className).toBe('empty-state');
    expect(msg.parentElement).toBe(pane);
  });

  it('StepInspector без выбора (нет сессии и с загруженной сессией): первый элемент — p.empty-state', () => {
    const { container, unmount } = render(<StepInspector />);
    expect(container.children).toHaveLength(1);
    const firstNoSession = container.firstElementChild as HTMLElement | null;
    expect(firstNoSession).not.toBeNull();
    expect(firstNoSession!.tagName).toBe('P');
    expect(firstNoSession!.className).toBe('empty-state');
    expect(firstNoSession!.textContent).toBe('Подробности шага появятся здесь');
    unmount();

    loadSessionInStore(DETAILS_7363);
    const { container: c2 } = render(<StepInspector />);
    expect(c2.children).toHaveLength(1);
    const firstNoStep = c2.firstElementChild as HTMLElement | null;
    expect(firstNoStep).not.toBeNull();
    expect(firstNoStep!.tagName).toBe('P');
    expect(firstNoStep!.className).toBe('empty-state');
    expect(firstNoStep!.textContent).toBe('Подробности шага появятся здесь');
  });

  it('StepInspector с несуществующим выбранным шагом (selectedStepIdx: 99999): первый элемент — p.empty-state', () => {
    loadSessionInStore(DETAILS_7363);
    expect(DETAILS_7363.steps.some((s) => s.idx === 99999)).toBe(false);
    useSessionStore.setState({ selectedStepIdx: 99999 });
    expect(useSessionStore.getState().selectedStepIdx).toBe(99999);

    const { container } = render(<StepInspector />);
    expect(container.children).toHaveLength(1);
    const first = container.firstElementChild as HTMLElement | null;
    expect(first).not.toBeNull();
    expect(first!.tagName).toBe('P');
    expect(first!.className).toBe('empty-state');
    expect(first!.textContent).toBe('Подробности шага появятся здесь');
  });
});
