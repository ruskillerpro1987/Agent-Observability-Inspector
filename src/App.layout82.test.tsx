// @vitest-environment jsdom
import '../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('./components/stream/StepStream', () => ({
  StepStream: () => <div role="list" aria-label="Лента шагов" data-testid="stream" />,
}));

vi.mock('./services/ipcClient', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./services/ipcClient')>();
  return {
    ...actual,
    getTimeTravelSnapshot: vi.fn(),
  };
});

import { AuditPanel } from './components/audit/AuditPanel';
import { FilesPanel } from './components/diff/FilesPanel';
import { SessionPane } from './components/session/SessionPane';
import { getTimeTravelSnapshot } from './services/ipcClient';
import { useSessionStore } from './store/useSessionStore';
import type { DecodedStep } from './types/domain';
import type { SessionDetails } from './types/sessions';
import type { GateSummary, TimeTravelSnapshot } from './types/timetravel';

const mockGetSnapshot = vi.mocked(getTimeTravelSnapshot);

const REAL_STEPS: DecodedStep[] = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/real_steps_7363ff4a.json'), 'utf8'),
);

const SESSION_A = '7363ff4a-5f34-40b5-85c8-0b899c254816';
const SESSION_B = '75424907-1111-4222-8333-0b899c254816';
const FILE_STEPS = [0, 5, 9];

// SYNTHETIC-FIXTURE: минимальная обёртка SessionDetails вокруг реальных шагов real_steps_7363ff4a.json для UI-тестов SessionPane, спецификация: docs/tasks/step_8.2_tz.md §4.5
function seedSession(
  id: string,
  steps: DecodedStep[] = REAL_STEPS,
  selectedStepIdx: number | null = null,
): void {
  const details: SessionDetails = {
    cascade_id: id,
    trajectory: {
      trajectory_id: `traj-${id.slice(0, 8)}`,
      cascade_id: id,
      trajectory_type: 4,
      source: 1,
    },
    parent_cascade_id: null,
    parent_missing: false,
    step_count: steps.length,
    steps,
  };
  useSessionStore.setState({
    detailsStatus: 'success',
    selectedStepIdx,
    details,
  });
}

// SYNTHETIC-FIXTURE: пустой снимок TimeTravelSnapshot для проверки обёртки .files-toolbar в FilesPanel, спецификация: docs/tasks/step_8.2_tz.md §4.6
function makeEmptySnapshot(stepIdx: number, cascadeId = SESSION_A): TimeTravelSnapshot {
  const gates: GateSummary = {
    typecheck: null,
    build: null,
    tests: null,
    cargo_test: null,
  };
  return {
    cascade_id: cascadeId,
    step_count: FILE_STEPS.length,
    first_idx: FILE_STEPS[0],
    last_idx: FILE_STEPS[FILE_STEPS.length - 1],
    snapshot: {
      step_idx: stepIdx,
      files: {},
      gates,
    },
  };
}

function markPaneChild(el: Element): string {
  return (
    el.tagName +
    (el.classList.contains('view-switch') ? '.view-switch' : '') +
    (el.classList.contains('session-info-toggle') ? '.session-info-toggle' : '') +
    (el.classList.contains('problem-nav') ? '.problem-nav' : '')
  );
}

beforeEach(() => {
  mockGetSnapshot.mockReset();
  useSessionStore.setState(useSessionStore.getInitialState(), true);
});

afterEach(() => {
  cleanup();
  useSessionStore.setState(useSessionStore.getInitialState(), true);
});

describe('Разметка 8.2 — 4.1: AuditPanel с корнем', () => {
  it('прямые дети панели: вердикт, счётчики, audit-actions, закрытый details.audit-settings, details «Задание»', () => {
    render(<AuditPanel steps={REAL_STEPS} sessionId={SESSION_A} />);
    const panel = screen.getByRole('region', { name: 'Аудит сессии' });
    const kids = [...panel.children];

    expect(kids.length).toBeGreaterThanOrEqual(5);

    // [0] p.audit-verdict с role="status"
    expect(kids[0].tagName).toBe('P');
    expect(kids[0].classList.contains('audit-verdict')).toBe(true);
    expect(kids[0].getAttribute('role')).toBe('status');
    expect(['clean', 'warnings', 'violations']).toContain(kids[0].getAttribute('data-verdict'));
    expect(kids[0].textContent).toMatch(/^Вердикт: /);

    // [1] счётчики
    expect(kids[1].tagName).toBe('P');
    expect(kids[1].textContent).toMatch(/^Ошибок: \d+ · Предупреждений: \d+$/);

    // [2] div.audit-actions
    expect(kids[2].tagName).toBe('DIV');
    expect(kids[2].classList.contains('audit-actions')).toBe(true);

    // [3] details.audit-settings (закрыт)
    const settings = kids[3] as HTMLDetailsElement;
    expect(settings.tagName).toBe('DETAILS');
    expect(settings.classList.contains('audit-settings')).toBe(true);
    expect(settings.open).toBe(false);
    expect(settings.hasAttribute('open')).toBe(false);

    // ровно два ребёнка: summary «Настройки проверки» и div.audit-form
    expect(settings.children).toHaveLength(2);
    expect(settings.children[0].tagName).toBe('SUMMARY');
    expect(settings.children[0].textContent).toBe('Настройки проверки');
    expect(settings.children[1].tagName).toBe('DIV');
    expect(settings.children[1].classList.contains('audit-form')).toBe(true);

    // поле «Корень проекта» внутри details.audit-settings и .audit-form единственная
    const rootInput = within(settings).getByLabelText('Корень проекта') as HTMLInputElement;
    expect(settings.children[1].contains(rootInput)).toBe(true);
    expect(rootInput.value.trim().length).toBeGreaterThan(0);
    expect(document.querySelectorAll('.audit-form')).toHaveLength(1);
    expect(document.querySelectorAll('.audit-settings')).toHaveLength(1);

    // [4] details с summary «Задание»
    expect(kids[4].tagName).toBe('DETAILS');
    expect(kids[4].querySelector(':scope > summary')?.textContent).toBe('Задание');
  });

  it('ошибки настроек ul.audit-errors выводятся после details.audit-settings и перед «Задание»', () => {
    render(<AuditPanel steps={REAL_STEPS} sessionId={SESSION_A} />);
    const panel = screen.getByRole('region', { name: 'Аудит сессии' });
    const requiredInput = screen.getByLabelText(
      'Обязательные действия (по строке: название = регулярное выражение)',
    );
    fireEvent.change(requiredInput, { target: { value: 'неверная строка без равно' } });

    const kids = [...panel.children];
    expect(kids[3].tagName).toBe('DETAILS');
    expect(kids[3].classList.contains('audit-settings')).toBe(true);
    expect(kids[4].tagName).toBe('UL');
    expect(kids[4].classList.contains('audit-errors')).toBe(true);
    expect(kids[4].getAttribute('role')).toBe('alert');
    expect(kids[5].tagName).toBe('DETAILS');
    expect(kids[5].querySelector(':scope > summary')?.textContent).toBe('Задание');
  });
});

describe('Разметка 8.2 — 4.2: AuditPanel без корня', () => {
  it('details.audit-settings открыт первым ребёнком, последний ребёнок — статус «…укажите его в поле выше.», вердикта и кнопок нет', () => {
    render(<AuditPanel steps={[]} sessionId="empty-root" />);
    const panel = screen.getByRole('region', { name: 'Аудит сессии' });
    const kids = [...panel.children];

    expect(kids).toHaveLength(2);

    const settings = kids[0] as HTMLDetailsElement;
    expect(settings.tagName).toBe('DETAILS');
    expect(settings.classList.contains('audit-settings')).toBe(true);
    expect(settings.open).toBe(true);
    expect(settings.children).toHaveLength(2);
    expect(settings.children[0].tagName).toBe('SUMMARY');
    expect(settings.children[0].textContent).toBe('Настройки проверки');
    expect(settings.children[1].classList.contains('audit-form')).toBe(true);

    const last = kids[kids.length - 1];
    expect(last.tagName).toBe('P');
    expect(last.getAttribute('role')).toBe('status');
    expect(last.textContent).toBe('Не удалось определить корень проекта — укажите его в поле выше.');

    expect(panel.querySelector('.audit-verdict')).toBeNull();
    expect(panel.querySelector('.audit-actions')).toBeNull();
    expect(panel.textContent).not.toMatch(/Ошибок: \d+ · Предупреждений: \d+/);
    expect(document.querySelectorAll('.audit-form')).toHaveLength(1);
  });
});

describe('Разметка 8.2 — 4.3: поле и блок настроек не пересоздаются', () => {
  it('с корнем: стереть корень → тот же элемент поля, вердикта нет; ввести обратно → тот же элемент поля, вердикт первым ребёнком', () => {
    render(<AuditPanel steps={REAL_STEPS} sessionId={SESSION_A} />);
    const panel = screen.getByRole('region', { name: 'Аудит сессии' });
    const detailsBefore = panel.querySelector('details.audit-settings') as HTMLDetailsElement | null;
    expect(detailsBefore).not.toBeNull();

    const inputBefore = screen.getByLabelText('Корень проекта') as HTMLInputElement;
    const guessedRoot = inputBefore.value;
    expect(guessedRoot.trim().length).toBeGreaterThan(0);

    fireEvent.change(inputBefore, { target: { value: '' } });
    expect(screen.getByLabelText('Корень проекта')).toBe(inputBefore);
    expect(panel.querySelector('details.audit-settings')).toBe(detailsBefore);
    expect(panel.querySelector('.audit-verdict')).toBeNull();
    expect(panel.querySelector('.audit-actions')).toBeNull();
    expect(panel.firstElementChild).toBe(detailsBefore);

    fireEvent.change(inputBefore, { target: { value: guessedRoot } });
    expect(screen.getByLabelText('Корень проекта')).toBe(inputBefore);
    expect(panel.querySelector('details.audit-settings')).toBe(detailsBefore);
    expect(panel.firstElementChild?.tagName).toBe('P');
    expect(panel.firstElementChild?.classList.contains('audit-verdict')).toBe(true);
    expect(panel.children[3]).toBe(detailsBefore);
  });

  it('без корня: ввести корень → тот же элемент details, остаётся открытым, стоит ребёнком [3], вердикт первым ребёнком', () => {
    render(<AuditPanel steps={[]} sessionId="no-root-enter" />);
    const panel = screen.getByRole('region', { name: 'Аудит сессии' });
    const detailsBefore = panel.firstElementChild as HTMLDetailsElement | null;
    expect(detailsBefore).not.toBeNull();
    expect(detailsBefore!.tagName).toBe('DETAILS');
    expect(detailsBefore!.classList.contains('audit-settings')).toBe(true);
    expect(detailsBefore!.open).toBe(true);

    const inputBefore = screen.getByLabelText('Корень проекта') as HTMLInputElement;
    fireEvent.change(inputBefore, { target: { value: 'f:/AI/Antigravity' } });

    const detailsAfter = panel.querySelector('details.audit-settings') as HTMLDetailsElement | null;
    expect(detailsAfter).toBe(detailsBefore);
    expect(screen.getByLabelText('Корень проекта')).toBe(inputBefore);
    expect(detailsAfter!.open).toBe(true);
    expect(panel.children[3]).toBe(detailsBefore);
    expect(panel.firstElementChild?.tagName).toBe('P');
    expect(panel.firstElementChild?.classList.contains('audit-verdict')).toBe(true);
  });
});

describe('Разметка 8.2 — 4.4: открытое состояние details.audit-settings не сбрасывается перерисовкой', () => {
  it('с корнем: открыть через open = true и перерисовать → открыт (тот же элемент); закрыть и перерисовать → закрыт', () => {
    render(<AuditPanel steps={REAL_STEPS} sessionId={SESSION_A} />);
    const panel = screen.getByRole('region', { name: 'Аудит сессии' });
    const details = panel.querySelector('details.audit-settings') as HTMLDetailsElement | null;
    expect(details).not.toBeNull();
    expect(details!.open).toBe(false);

    details!.open = true;
    const allowPush = screen.getByLabelText('Разрешить git push') as HTMLInputElement;
    expect(allowPush.checked).toBe(false);

    fireEvent.click(allowPush);
    expect(allowPush.checked).toBe(true);
    expect(panel.querySelector('details.audit-settings')).toBe(details);
    expect(details!.open).toBe(true);

    details!.open = false;
    fireEvent.click(allowPush);
    expect(allowPush.checked).toBe(false);
    expect(panel.querySelector('details.audit-settings')).toBe(details);
    expect(details!.open).toBe(false);
  });

  it('без корня: закрыть через open = false и перерисовать → остаётся закрытым (тот же элемент)', () => {
    render(<AuditPanel steps={[]} sessionId="empty-rerender" />);
    const panel = screen.getByRole('region', { name: 'Аудит сессии' });
    const details = panel.querySelector('details.audit-settings') as HTMLDetailsElement | null;
    expect(details).not.toBeNull();
    expect(details!.open).toBe(true);

    details!.open = false;
    const allowPush = screen.getByLabelText('Разрешить git push') as HTMLInputElement;
    fireEvent.click(allowPush);
    expect(allowPush.checked).toBe(true);
    expect(panel.querySelector('details.audit-settings')).toBe(details);
    expect(details!.open).toBe(false);
  });
});

describe('Разметка 8.2 — 4.5: сведения сессии в SessionPane', () => {
  it('по умолчанию: ребёнок [1] — button с классом ровно session-info-toggle, type="button", aria-expanded="true", «Скрыть сведения»; видны dl и «Телеметрия модели»', () => {
    seedSession(SESSION_A);
    render(<SessionPane />);
    const pane = screen.getByRole('region', { name: 'Выбранная сессия' });

    expect(pane.children[0].tagName).toBe('H2');

    const toggle = pane.children[1] as HTMLButtonElement;
    expect(toggle.tagName).toBe('BUTTON');
    expect(toggle.className).toBe('session-info-toggle');
    expect(toggle.getAttribute('type')).toBe('button');
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(toggle.textContent).toBe('Скрыть сведения');

    const dl = pane.querySelector('dl');
    expect(dl).not.toBeNull();
    expect(pane.children[2]).toBe(dl);

    const telemetry = screen.getByRole('region', { name: 'Телеметрия модели' });
    expect(pane.children[3]).toBe(telemetry);
  });

  it('щелчок скрывает dl и телеметрию (первые три ребёнка: H2, BUTTON.session-info-toggle, DIV.view-switch); повторный щелчок возвращает их', () => {
    seedSession(SESSION_A);
    render(<SessionPane />);
    const pane = screen.getByRole('region', { name: 'Выбранная сессия' });

    const toggle = screen.getByRole('button', { name: 'Скрыть сведения' });
    fireEvent.click(toggle);

    expect(toggle.textContent).toBe('Показать сведения');
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(pane.querySelector('dl')).toBeNull();
    expect(screen.queryByRole('region', { name: 'Телеметрия модели' })).toBeNull();

    const hiddenMarks = [...pane.children].map(markPaneChild);
    expect(hiddenMarks.slice(0, 3)).toEqual([
      'H2',
      'BUTTON.session-info-toggle',
      'DIV.view-switch',
    ]);
    expect(hiddenMarks[3]).toBe('DIV.problem-nav');
    expect(hiddenMarks).toHaveLength(5);

    fireEvent.click(toggle);
    expect(toggle.textContent).toBe('Скрыть сведения');
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(pane.querySelector('dl')).not.toBeNull();
    expect(pane.children[2].tagName).toBe('DL');
    expect(screen.getByRole('region', { name: 'Телеметрия модели' })).toBe(pane.children[3]);
  });

  it('скрытые сведения остаются скрытыми после переключения на «Аудит» и после смены сессии в хранилище', () => {
    seedSession(SESSION_A);
    render(<SessionPane />);
    const pane = screen.getByRole('region', { name: 'Выбранная сессия' });

    fireEvent.click(screen.getByRole('button', { name: 'Скрыть сведения' }));

    fireEvent.click(screen.getByRole('button', { name: 'Аудит' }));
    const toggleInAudit = screen.getByRole('button', { name: 'Показать сведения' });
    expect(toggleInAudit.getAttribute('aria-expanded')).toBe('false');
    expect(pane.querySelector('dl')).toBeNull();
    expect(screen.queryByRole('region', { name: 'Телеметрия модели' })).toBeNull();
    expect(pane.children[3].classList.contains('audit-panel')).toBe(true);

    act(() => {
      seedSession(SESSION_B, REAL_STEPS);
    });

    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe(
      `Сессия ${SESSION_B.slice(0, 8)}`,
    );
    const toggleAfterSwitch = screen.getByRole('button', { name: 'Показать сведения' });
    expect(toggleAfterSwitch.className).toBe('session-info-toggle');
    expect(toggleAfterSwitch.getAttribute('aria-expanded')).toBe('false');
    expect(pane.querySelector('dl')).toBeNull();
    expect(screen.queryByRole('region', { name: 'Телеметрия модели' })).toBeNull();
  });
});

describe('Разметка 8.2 — 4.6: закреплённая панель кнопок FilesPanel', () => {
  it('первый ребёнок .files-panel — div.files-toolbar с .timetravel-bar и [role="radiogroup"]; «С шага…» добавляет селект «Базовый шаг» третьим ребёнком; тело вне обёртки', async () => {
    seedSession(SESSION_A, [], 5);
    mockGetSnapshot.mockImplementation(async (_cid, idx) => makeEmptySnapshot(idx));

    const { container } = render(<FilesPanel cascadeId={SESSION_A} stepIdxs={FILE_STEPS} />);
    await act(async () => {});

    const panel = container.querySelector('.files-panel') as HTMLElement | null;
    expect(panel).not.toBeNull();

    expect(document.querySelectorAll('.files-toolbar')).toHaveLength(1);

    const toolbar = panel!.firstElementChild as HTMLElement | null;
    expect(toolbar).not.toBeNull();
    expect(toolbar!.tagName).toBe('DIV');
    expect(toolbar!.className).toBe('files-toolbar');

    expect(toolbar!.children).toHaveLength(2);
    expect(toolbar!.children[0].classList.contains('timetravel-bar')).toBe(true);
    expect(toolbar!.children[1].getAttribute('role')).toBe('radiogroup');
    expect(toolbar!.children[1].getAttribute('aria-label')).toBe('Сравнение');
    expect(screen.queryByRole('combobox', { name: 'Базовый шаг' })).toBeNull();

    // Тело («Нет изменённых файлов», галочка, проверки) — внутри .files-panel, но вне .files-toolbar
    const emptyMsg = screen.getByText('Нет изменённых файлов');
    const unchangedCheckbox = screen.getByRole('checkbox', { name: 'Показать без изменений' });
    const gatesList = screen.getByRole('list', { name: 'Проверки' });
    for (const bodyNode of [emptyMsg, unchangedCheckbox, gatesList]) {
      expect(panel!.contains(bodyNode)).toBe(true);
      expect(toolbar!.contains(bodyNode)).toBe(false);
    }

    // Выбор «С шага…» добавляет селект «Базовый шаг» третьим ребёнком той же обёртки
    await act(async () => {
      fireEvent.click(screen.getByRole('radio', { name: 'С шага…' }));
    });

    const baseSelect = screen.getByRole('combobox', { name: 'Базовый шаг' });
    expect(toolbar!.children).toHaveLength(3);
    expect(toolbar!.children[0].classList.contains('timetravel-bar')).toBe(true);
    expect(toolbar!.children[1].getAttribute('role')).toBe('radiogroup');
    expect(toolbar!.children[2]).toBe(baseSelect);
    expect(baseSelect.parentElement).toBe(toolbar);
    expect(document.querySelectorAll('.files-toolbar')).toHaveLength(1);
    expect(toolbar!.contains(screen.getByText('Нет изменённых файлов'))).toBe(false);

    // Возврат на «С предыдущим шагом» убирает селект из обёртки
    await act(async () => {
      fireEvent.click(screen.getByRole('radio', { name: 'С предыдущим шагом' }));
    });
    expect(toolbar!.children).toHaveLength(2);
    expect(screen.queryByRole('combobox', { name: 'Базовый шаг' })).toBeNull();
  });
});
