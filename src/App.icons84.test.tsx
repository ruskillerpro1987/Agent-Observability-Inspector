// @vitest-environment jsdom
import '../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { AuditPanel } from './components/audit/AuditPanel';
import * as StepInspectorMod from './components/inspector/StepInspector';
import { Icon, ICON_NAMES, type IconName } from './components/shell/Icon';
import * as StepRowMod from './components/stream/StepRow';
import { buildCallIndex, stepProblem, stepTypeShort } from './components/stream/stepSummary';
import { useLayoutStore } from './store/useLayoutStore';
import { useSessionStore } from './store/useSessionStore';
import type { StepType } from './types/domain';
import type { SessionDetails } from './types/sessions';

const { INSPECTOR_TABS } = StepInspectorMod;
const { StepRow } = StepRowMod;

interface DemoFixture {
  sessions: Record<string, SessionDetails>;
}

const DEMO: DemoFixture = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/demo/aoi_demo.json'), 'utf8'),
);

const SESSION_7363 = '7363ff4a-5f34-40b5-85c8-0b899c254816';
const SESSION_7542 = '75424907-12ef-4f9d-b183-6f53a070d806';

const STEPS_7363 = DEMO.sessions[SESSION_7363].steps;
const STEPS_7542 = DEMO.sessions[SESSION_7542].steps;

const WAIT_OPTS = { timeout: 2500 };

const ICON_NAME_SET = new Set<string>(ICON_NAMES);

const EXPECTED_VERDICT_ICONS: Record<string, IconName> = {
  clean: 'pass',
  warnings: 'warning',
  violations: 'error',
};

const EXPECTED_VERDICT_LABELS: Record<string, string> = {
  clean: 'Чисто',
  warnings: 'Предупреждения',
  violations: 'Нарушения',
};

function expectedStepTypeIcon(t: StepType): IconName {
  if (t === 'UserPrompt') return 'account';
  if (t === 'ModelTurn') return 'sparkle';
  if (t === 'ToolResult') return 'output';
  if (t === 'IncomingMessage') return 'mail';
  return 'question';
}

function expectedProblemIcon(kind: 'error' | 'cancelled'): IconName {
  return kind === 'error' ? 'error' : 'circle-slash';
}

/** Значки элемента без значков вложенной метки вкладки (span.view-badge, шаг 8.13). */
function ownIcons(el: Element): Element[] {
  return [...el.querySelectorAll('.aoi-icon')].filter(
    (icon) => icon.parentElement === el || icon.closest('.view-badge') === null,
  );
}

function expectElementIcon(el: Element, expectedName: IconName, context = ''): HTMLSpanElement {
  const prefix = context ? `${context}: ` : '';
  const first = el.firstChild;
  expect(first, `${prefix}первый дочерний узел отсутствует`).not.toBeNull();
  expect(
    first!.nodeType,
    `${prefix}первый дочерний узел должен быть элементом <span>, а не текстовым узлом`,
  ).toBe(Node.ELEMENT_NODE);

  const span = first as HTMLElement;
  expect(span.tagName, `${prefix}значок должен быть <span>`).toBe('SPAN');
  expect(span.getAttribute('class'), `${prefix}точный class значка`).toBe(
    `codicon codicon-${expectedName} aoi-icon`,
  );
  expect(span.getAttribute('aria-hidden'), `${prefix}aria-hidden="true"`).toBe('true');
  expect(span.attributes, `${prefix}ровно 2 атрибута у значка`).toHaveLength(2);
  expect(span.childNodes, `${prefix}у значка не должно быть дочерних узлов`).toHaveLength(0);
  expect(span.textContent, `${prefix}у значка должен быть пустой текст`).toBe('');
  expect(
    ownIcons(el),
    `${prefix}у родителя должен быть ровно один значок .aoi-icon`,
  ).toHaveLength(1);
  return span as HTMLSpanElement;
}

function assertAllDocumentIconsValid(context: string): string[] {
  const icons = [...document.querySelectorAll('.aoi-icon')];
  expect(icons.length, `${context}: в документе должны быть значки .aoi-icon`).toBeGreaterThan(0);

  const names: string[] = [];
  for (let i = 0; i < icons.length; i++) {
    const icon = icons[i];
    const tag = `${context} [icon #${i}]`;
    expect(icon.tagName, `${tag}: SPAN`).toBe('SPAN');
    expect(icon.getAttribute('aria-hidden'), `${tag}: aria-hidden="true"`).toBe('true');
    expect(icon.textContent, `${tag}: пустой текст`).toBe('');
    expect(icon.childNodes, `${tag}: нет детей`).toHaveLength(0);
    expect(icon.attributes, `${tag}: ровно 2 атрибута`).toHaveLength(2);

    const parent = icon.parentElement;
    expect(parent, `${tag}: должен быть родитель`).not.toBeNull();
    expect(parent!.firstChild, `${tag}: первый дочерний узел родителя`).toBe(icon);
    expect(ownIcons(parent!), `${tag}: у родителя ровно один значок`).toHaveLength(1);

    const cls = icon.getAttribute('class') ?? '';
    const match = /^codicon codicon-([a-z0-9-]+) aoi-icon$/.exec(cls);
    expect(match, `${tag}: некорректный class="${cls}"`).not.toBeNull();
    const name = match![1];
    expect(ICON_NAME_SET.has(name), `${tag}: имя "${name}" должно входить в ICON_NAMES`).toBe(true);
    names.push(name);
  }
  return names;
}

describe('5.4: компонент Icon', () => {
  afterEach(() => {
    cleanup();
  });

  it('render(<Icon name="refresh" />) даёт точную разметку <span class="codicon codicon-refresh aoi-icon" aria-hidden="true"></span>', () => {
    const { container } = render(<Icon name="refresh" />);
    expect(container.innerHTML).toBe(
      '<span class="codicon codicon-refresh aoi-icon" aria-hidden="true"></span>',
    );
  });

  it('каждое имя из ICON_NAMES рендерится с точным классом, aria-hidden="true" и без детей', () => {
    for (const name of ICON_NAMES) {
      const { container, unmount } = render(<Icon name={name} />);
      expect(container.innerHTML, `Icon name="${name}"`).toBe(
        `<span class="codicon codicon-${name} aoi-icon" aria-hidden="true"></span>`,
      );
      unmount();
    }
  });
});

describe('5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS', () => {
  afterEach(() => {
    cleanup();
  });

  it('StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки', () => {
    const seenTypes = new Set<string>();
    const seenProblems = new Set<string>();

    for (const [sessionId, steps] of [
      [SESSION_7363, STEPS_7363],
      [SESSION_7542, STEPS_7542],
    ] as const) {
      const calls = buildCallIndex(steps);
      expect(steps.length).toBeGreaterThan(50);

      for (const step of steps) {
        const { container, unmount } = render(
          <StepRow step={step} onSelect={() => {}} calls={calls} />,
        );
        const row = container.querySelector('article.step-row');
        expect(row, `${sessionId} шаг ${step.idx}: article.step-row`).not.toBeNull();

        const typeEl = row!.querySelector('.step-row__type');
        expect(typeEl, `${sessionId} шаг ${step.idx}: .step-row__type`).not.toBeNull();
        expectElementIcon(
          typeEl!,
          expectedStepTypeIcon(step.step_type),
          `${sessionId} шаг ${step.idx} .step-row__type`,
        );
        expect(typeEl!.textContent).toBe(stepTypeShort(step.step_type));
        if (typeof step.step_type === 'string') {
          seenTypes.add(step.step_type);
        }

        const problem = stepProblem(step);
        const probEl = row!.querySelector('.step-row__problem');
        if (problem !== null) {
          expect(probEl, `${sessionId} шаг ${step.idx}: .step-row__problem`).not.toBeNull();
          expectElementIcon(
            probEl!,
            expectedProblemIcon(problem.kind),
            `${sessionId} шаг ${step.idx} .step-row__problem`,
          );
          expect(probEl!.textContent).toBe(problem.text);
          expect(row!.querySelectorAll('.aoi-icon')).toHaveLength(2);
          seenProblems.add(problem.kind);
        } else {
          expect(probEl).toBeNull();
          expect(row!.querySelectorAll('.aoi-icon')).toHaveLength(1);
        }

        unmount();
      }
    }

    expect([...seenTypes].sort()).toEqual([
      'IncomingMessage',
      'ModelTurn',
      'ToolResult',
      'UserPrompt',
    ]);
    expect([...seenProblems].sort()).toEqual(['cancelled', 'error']);
  });

  it('stepTypeIcon: UserPrompt, ModelTurn, ToolResult, IncomingMessage и { Unknown: 9 } → question', () => {
    const fn = (StepRowMod as Record<string, unknown>).stepTypeIcon;
    expect(typeof fn, 'StepRow.tsx должен экспортировать stepTypeIcon').toBe('function');
    const stepTypeIcon = fn as (t: StepType) => IconName;

    expect(stepTypeIcon('UserPrompt')).toBe('account');
    expect(stepTypeIcon('ModelTurn')).toBe('sparkle');
    expect(stepTypeIcon('ToolResult')).toBe('output');
    expect(stepTypeIcon('IncomingMessage')).toBe('mail');
    expect(stepTypeIcon({ Unknown: 9 })).toBe('question');
  });

  it('PROBLEM_ICONS и INSPECTOR_TAB_ICONS точно соответствуют п.2.2', () => {
    const problemIcons = (StepRowMod as Record<string, unknown>).PROBLEM_ICONS;
    expect(problemIcons, 'StepRow.tsx должен экспортировать PROBLEM_ICONS').toEqual({
      error: 'error',
      cancelled: 'circle-slash',
    });

    const tabIcons = (StepInspectorMod as Record<string, unknown>).INSPECTOR_TAB_ICONS;
    expect(tabIcons, 'StepInspector.tsx должен экспортировать INSPECTOR_TAB_ICONS').toEqual({
      overview: 'info',
      thoughts: 'lightbulb',
      calls: 'tools',
      result: 'output',
    });
  });
});

describe('5.6: AuditPanel на настоящих данных всех 12 демо-сессий', () => {
  beforeEach(() => {
    useSessionStore.setState(useSessionStore.getInitialState(), true);
  });

  afterEach(() => {
    cleanup();
    useSessionStore.setState(useSessionStore.getInitialState(), true);
  });

  it('все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня', () => {
    const entries = Object.entries(DEMO.sessions);
    expect(entries).toHaveLength(12);

    const seenVerdicts = new Set<string>();
    let withVerdictCount = 0;
    let noRootCount = 0;

    for (const [sessionId, details] of entries) {
      const { unmount } = render(<AuditPanel steps={details.steps} sessionId={sessionId} />);
      const panel = screen.getByRole('region', { name: 'Аудит сессии' });
      const verdictEl = panel.querySelector('.audit-verdict');

      if (verdictEl !== null) {
        withVerdictCount += 1;
        const verdict = verdictEl.getAttribute('data-verdict') ?? '';
        expect(EXPECTED_VERDICT_ICONS[verdict], `${sessionId}: неожиданный data-verdict="${verdict}"`).toBeDefined();
        seenVerdicts.add(verdict);

        expectElementIcon(verdictEl, EXPECTED_VERDICT_ICONS[verdict], `${sessionId} verdict`);
        expect(verdictEl.textContent?.startsWith('Вердикт: ')).toBe(true);
        expect(verdictEl.textContent).toBe(`Вердикт: ${EXPECTED_VERDICT_LABELS[verdict]}`);

        const copyReportBtn = within(panel).getByRole('button', { name: 'Скопировать отчёт' });
        expectElementIcon(copyReportBtn, 'copy', `${sessionId} Скопировать отчёт`);
        expect(copyReportBtn.textContent).toBe('Скопировать отчёт');

        const copyJsonBtn = within(panel).getByRole('button', { name: 'Скопировать JSON' });
        expectElementIcon(copyJsonBtn, 'json', `${sessionId} Скопировать JSON`);
        expect(copyJsonBtn.textContent).toBe('Скопировать JSON');

        // 8.7: плюс по одному значку на каждую отметку ✔/✘/? в строках (span.audit-mark)
        expect(panel.querySelectorAll('.aoi-icon'), `${sessionId}: 3 значка в панели и значки отметок`).toHaveLength(
          3 + panel.querySelectorAll('.audit-row > .audit-mark').length,
        );
      } else {
        noRootCount += 1;
        expect(
          within(panel).getByText(
            'Не удалось определить корень проекта — укажите его в поле выше.',
          ),
        ).toBeTruthy();
        expect(panel.querySelectorAll('.aoi-icon'), `${sessionId}: без корня значков 0`).toHaveLength(0);
      }

      unmount();
    }

    expect(withVerdictCount).toBeGreaterThan(0);
    expect(noRootCount).toBeGreaterThan(0);
    expect(withVerdictCount + noRootCount).toBe(12);
    expect([...seenVerdicts]).toEqual(['violations']);
  });
});

describe('5.7: всё окно на демо-данных (demoMain)', () => {
  function getPane(): HTMLElement {
    return screen.getByRole('region', { name: 'Выбранная сессия' });
  }

  function getInspector(): HTMLElement {
    return screen.getByRole('complementary', { name: 'Инспектор' });
  }

  async function ensureSessionLoaded(shortId: string): Promise<HTMLElement> {
    const pane = getPane();
    const existing = within(pane).queryByRole('heading', {
      level: 2,
      name: `Сессия ${shortId}`,
    });
    if (existing !== null) {
      return pane;
    }
    const tree = await screen.findByRole('tree', { name: 'Дерево сессий' }, WAIT_OPTS);
    fireEvent.click(within(tree).getByRole('button', { name: new RegExp(shortId) }));
    await within(pane).findByRole('heading', { level: 2, name: `Сессия ${shortId}` }, WAIT_OPTS);
    return pane;
  }

  beforeAll(async () => {
    cleanup();
    useSessionStore.setState(useSessionStore.getInitialState(), true);
    useLayoutStore.getState().reset();
    document.title = '';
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
    delete (window as { __TAURI_EVENT_PLUGIN_INTERNALS__?: unknown })
      .__TAURI_EVENT_PLUGIN_INTERNALS__;
  });

  it('пустой экран: ровно 6 значков в порядке документа, у кнопок шапки только значок (8.9), прежний текст прочих кнопок и пустых состояний', () => {
    expect(useSessionStore.getState().detailsStatus).toBe('idle');

    const collapseLeft = screen.getByRole('button', { name: 'Свернуть панель сессий' });
    expectElementIcon(collapseLeft, 'layout-sidebar-left', 'Свернуть панель сессий');
    expect(collapseLeft.textContent).toBe(''); // с шага 8.9 у кнопок шапки только значок

    const collapseRight = screen.getByRole('button', { name: 'Свернуть инспектор' });
    expectElementIcon(collapseRight, 'layout-sidebar-right', 'Свернуть инспектор');
    expect(collapseRight.textContent).toBe(''); // с шага 8.9 у кнопок шапки только значок

    const refreshBtn = screen.getByRole('button', { name: 'Обновить список' });
    expectElementIcon(refreshBtn, 'refresh', 'Обновить список');
    expect(refreshBtn.textContent).toBe('Обновить список');

    const openDbBtn = screen.getByRole('button', { name: 'Открыть файл .db' });
    expectElementIcon(openDbBtn, 'folder-opened', 'Открыть .db…');
    expect(openDbBtn.textContent).toBe('Открыть .db…');

    const paneEmpty = getPane().querySelector('p.empty-state');
    expect(paneEmpty).not.toBeNull();
    expectElementIcon(paneEmpty!, 'inbox', 'SessionPane empty-state');
    expect(paneEmpty!.textContent).toBe('Выберите сессию в списке слева или откройте файл .db');

    const inspectorEmpty = getInspector().querySelector('p.empty-state');
    expect(inspectorEmpty).not.toBeNull();
    expectElementIcon(inspectorEmpty!, 'info', 'StepInspector empty-state');
    expect(inspectorEmpty!.textContent).toBe('Подробности шага появятся здесь');

    const docIcons = assertAllDocumentIconsValid('пустой экран');
    expect(docIcons).toEqual([
      'layout-sidebar-left',
      'layout-sidebar-right',
      'refresh',
      'folder-opened',
      'inbox',
      'info',
    ]);
  });

  it('кнопки шапки: щелчок «Свернуть…» → «Развернуть…» с тем же значком, без текста (8.9); обратно — то же', () => {
    try {
      fireEvent.click(screen.getByRole('button', { name: 'Свернуть панель сессий' }));
      const expandLeft = screen.getByRole('button', { name: 'Развернуть панель сессий' });
      expectElementIcon(expandLeft, 'layout-sidebar-left', 'Развернуть панель сессий');
      expect(expandLeft.textContent).toBe(''); // с шага 8.9 у кнопок шапки только значок
      assertAllDocumentIconsValid('левая панель свёрнута');

      fireEvent.click(expandLeft);
      const collapseLeft = screen.getByRole('button', { name: 'Свернуть панель сессий' });
      expectElementIcon(collapseLeft, 'layout-sidebar-left', 'Свернуть панель сессий (обратно)');
      expect(collapseLeft.textContent).toBe(''); // с шага 8.9 у кнопок шапки только значок
      assertAllDocumentIconsValid('левая панель развёрнута');

      fireEvent.click(screen.getByRole('button', { name: 'Свернуть инспектор' }));
      const expandRight = screen.getByRole('button', { name: 'Развернуть инспектор' });
      expectElementIcon(expandRight, 'layout-sidebar-right', 'Развернуть инспектор');
      expect(expandRight.textContent).toBe(''); // с шага 8.9 у кнопок шапки только значок
      assertAllDocumentIconsValid('инспектор свёрнут');

      fireEvent.click(expandRight);
      const collapseRight = screen.getByRole('button', { name: 'Свернуть инспектор' });
      expectElementIcon(collapseRight, 'layout-sidebar-right', 'Свернуть инспектор (обратно)');
      expect(collapseRight.textContent).toBe(''); // с шага 8.9 у кнопок шапки только значок
      assertAllDocumentIconsValid('инспектор развёрнут');
    } finally {
      act(() => {
        useLayoutStore.setState({ leftCollapsed: false, rightCollapsed: false });
      });
    }
  });

  it('7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы)', async () => {
    const pane = await ensureSessionLoaded('7363ff4a');

    const inspectorEmpty = getInspector().querySelector('p.empty-state');
    expect(inspectorEmpty).not.toBeNull();
    expectElementIcon(inspectorEmpty!, 'info', 'инспектор без выбранного шага');

    const toggleBtn = pane.querySelector('button.session-info-toggle');
    expect(toggleBtn).not.toBeNull();
    expect(toggleBtn!.textContent).toBe('Скрыть сведения');
    expectElementIcon(toggleBtn!, 'chevron-up', 'Скрыть сведения');

    fireEvent.click(toggleBtn!);
    expect(toggleBtn!.textContent).toBe('Показать сведения');
    expectElementIcon(toggleBtn!, 'chevron-down', 'Показать сведения');
    assertAllDocumentIconsValid('7363ff4a сведения скрыты');

    fireEvent.click(toggleBtn!);
    expect(toggleBtn!.textContent).toBe('Скрыть сведения');
    expectElementIcon(toggleBtn!, 'chevron-up', 'Скрыть сведения (обратно)');

    const viewSwitch = within(pane).getByRole('group', { name: 'Вид сессии' });
    const buttons = within(viewSwitch).getAllByRole('button');
    const expectedTabs: Array<[string, IconName]> = [
      ['Лента', 'list-flat'],
      ['Аудит', 'checklist'],
      ['Файлы', 'files'],
      ['Сабы', 'type-hierarchy-sub'],
    ];
    expect(buttons).toHaveLength(expectedTabs.length);
    // С шага 8.13 подпись вкладки — в span.view-switch__label, за ней может стоять метка.
    expect(buttons.map((b) => b.querySelector('.view-switch__label')?.textContent)).toEqual(
      expectedTabs.map(([label]) => label),
    );

    for (let i = 0; i < expectedTabs.length; i++) {
      const [label, icon] = expectedTabs[i];
      expectElementIcon(buttons[i], icon, `вкладка вида «${label}»`);
    }

    expect(within(pane).getByRole('button', { name: 'Лента' })).toBe(buttons[0]);
    assertAllDocumentIconsValid('7363ff4a вкладки вида');
  });

  it('инспектор 7363ff4a: selectStep(53) → вкладки со значками info/lightbulb/tools/output и getByRole("tab", { name: "Результат" }); selectedStepIdx: 99999 → пустое состояние со значком info', async () => {
    await ensureSessionLoaded('7363ff4a');

    act(() => {
      useSessionStore.getState().selectStep(53);
    });

    const inspector = getInspector();
    const tablist = await within(inspector).findByRole('tablist', { name: 'Разделы шага' }, WAIT_OPTS);
    const tabs = within(tablist).getAllByRole('tab');
    const expectedIcons: IconName[] = ['info', 'lightbulb', 'tools', 'output'];

    expect(tabs).toHaveLength(INSPECTOR_TABS.length);
    expect(tabs.map((t) => t.textContent)).toEqual(INSPECTOR_TABS.map((t) => t.label));
    for (let i = 0; i < tabs.length; i++) {
      expectElementIcon(tabs[i], expectedIcons[i], `вкладка инспектора ${INSPECTOR_TABS[i].label}`);
    }
    expect(within(inspector).getByRole('tab', { name: 'Результат' })).toBe(tabs[3]);
    assertAllDocumentIconsValid('инспектор шаг 53');

    act(() => {
      useSessionStore.setState({ selectedStepIdx: 99999 });
    });
    expect(useSessionStore.getState().selectedStepIdx).toBe(99999);

    const missingEmpty = inspector.querySelector('p.empty-state');
    expect(missingEmpty).not.toBeNull();
    expectElementIcon(missingEmpty!, 'info', 'инспектор шаг 99999 не найден');
    expect(missingEmpty!.textContent).toBe('Подробности шага появятся здесь');
    assertAllDocumentIconsValid('инспектор шаг 99999 не найден');
  });

  it('«Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования', async () => {
    const pane = await ensureSessionLoaded('7363ff4a');

    fireEvent.click(within(pane).getByRole('button', { name: 'Аудит' }));
    const audit = await within(pane).findByRole('region', { name: 'Аудит сессии' }, WAIT_OPTS);

    const verdictEl = audit.querySelector('.audit-verdict');
    expect(verdictEl).not.toBeNull();
    const verdict = verdictEl!.getAttribute('data-verdict') ?? '';
    expect(EXPECTED_VERDICT_ICONS[verdict]).toBeDefined();
    expectElementIcon(verdictEl!, EXPECTED_VERDICT_ICONS[verdict], 'Аудит 7363ff4a verdict');
    expect(verdictEl!.textContent).toBe(`Вердикт: ${EXPECTED_VERDICT_LABELS[verdict]}`);

    const copyReportBtn = within(audit).getByRole('button', { name: 'Скопировать отчёт' });
    expectElementIcon(copyReportBtn, 'copy', 'Аудит 7363ff4a Скопировать отчёт');
    expect(copyReportBtn.textContent).toBe('Скопировать отчёт');

    const copyJsonBtn = within(audit).getByRole('button', { name: 'Скопировать JSON' });
    expectElementIcon(copyJsonBtn, 'json', 'Аудит 7363ff4a Скопировать JSON');
    expect(copyJsonBtn.textContent).toBe('Скопировать JSON');

    // 8.7: плюс по одному значку на каждую отметку ✔/✘/? в строках (span.audit-mark)
    expect(audit.querySelectorAll('.aoi-icon')).toHaveLength(
      3 + audit.querySelectorAll('.audit-row > .audit-mark').length,
    );
    assertAllDocumentIconsValid('Аудит 7363ff4a');
  });

  it('99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки', async () => {
    const pane = await ensureSessionLoaded('99115745');

    fireEvent.click(within(pane).getByRole('button', { name: 'Сабы' }));
    await within(pane).findByText(
      'Сабов 4 · нужно посмотреть 3 · ошибок чтения 0',
      undefined,
      WAIT_OPTS,
    );

    const cards = [...pane.querySelectorAll<HTMLDetailsElement>('details.subagent-card')];
    expect(cards).toHaveLength(4);

    const expectedCards: Array<{ attention: 'true' | 'false'; icon: IconName; title: string }> = [
      { attention: 'false', icon: 'pass', title: 'aa276cad · S1 · заявления подтверждены' },
      { attention: 'true', icon: 'warning', title: '1113c47e · S2 · есть опровергнутые заявления' },
      { attention: 'true', icon: 'warning', title: '2e63b300 · S3 · есть опровергнутые заявления' },
      {
        attention: 'true',
        icon: 'warning',
        title: '91d11989 · S4 · отчёт не принят · нет блока aoi-report',
      },
    ];

    for (let i = 0; i < expectedCards.length; i++) {
      const card = cards[i];
      const exp = expectedCards[i];
      expect(card.getAttribute('data-attention'), `карточка ${i} data-attention`).toBe(
        exp.attention,
      );
      const summary = card.querySelector(':scope > summary');
      expect(summary, `карточка ${i} summary`).not.toBeNull();
      expectElementIcon(summary!, exp.icon, `карточка ${i} значок`);
      expect(summary!.textContent, `карточка ${i} заголовок`).toBe(exp.title);
      expect(summary!.childNodes, `карточка ${i} ровно 2 дочерних узла`).toHaveLength(2);
    }

    const subPanel = pane.querySelector('.subagents-panel');
    expect(subPanel).not.toBeNull();
    // 8.7: плюс по одному значку на каждую отметку ✔/✘/? в заявлениях (span.audit-mark)
    expect(subPanel!.querySelectorAll('.aoi-icon')).toHaveLength(
      4 + subPanel!.querySelectorAll('.audit-row > .audit-mark').length,
    );
    assertAllDocumentIconsValid('99115745 Сабы');
  });
});
