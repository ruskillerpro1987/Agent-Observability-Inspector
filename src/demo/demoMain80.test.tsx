// @vitest-environment jsdom
import '../../tests/_guard.mjs';
import { fireEvent, screen, waitFor, within } from '@testing-library/react';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { useSessionStore } from '../store/useSessionStore';

const EXPECTED_TITLE = 'AOI — демо (записанные сессии)';
const DEMO_DIR = 'C:\\AOI-demo\\conversations';
const ID_9911 = '99115745-f794-48b4-9b29-899dd25cfab2';
const ID_1113 = '1113c47e-fc8f-43b0-aece-699d1fd533b7';

const WAIT_OPTS = { timeout: 2500 };

let demoMainExports: Record<string, unknown> = {};

function getPane(): HTMLElement {
  return screen.getByRole('region', { name: 'Выбранная сессия' });
}

beforeAll(async () => {
  document.title = '';
  document.body.innerHTML = '<div id="root"></div>';
  demoMainExports = (await import('./demoMain')) as Record<string, unknown>;
});

afterAll(() => {
  useSessionStore.setState(useSessionStore.getInitialState(), true);
  document.body.innerHTML = '';
  delete (window as { __TAURI_INTERNALS__?: unknown }).__TAURI_INTERNALS__;
  delete (window as { __TAURI_EVENT_PLUGIN_INTERNALS__?: unknown })
    .__TAURI_EVENT_PLUGIN_INTERNALS__;
});

describe('8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts', () => {
  it('8.8: заголовок вкладки, listStatus === "success" и видны названия 4 корневых сессий', async () => {
    expect(demoMainExports['DEMO_TITLE']).toBe(EXPECTED_TITLE);
    expect(document.title).toBe(EXPECTED_TITLE);

    await waitFor(() => {
      expect(useSessionStore.getState().listStatus).toBe('success');
    }, WAIT_OPTS);

    const tree = await screen.findByRole('tree', { name: 'Дерево сессий' }, WAIT_OPTS);
    expect(within(tree).getAllByRole('treeitem')).toHaveLength(4);
    expect(within(tree).getByText('Orchestrator AOI Bench Test Execution')).toBeTruthy();
    expect(within(tree).getByText('AOI Benchmark Test Orchestration')).toBeTruthy();
    expect(within(tree).getByText('Implementation of Step 9.53')).toBeTruthy();
    expect(within(tree).getByText('Comprehensive System Capabilities Test')).toBeTruthy();
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('8.9: режим списка — 99115745 → «Сабы» → сводка, 4 заголовка карточек по порядку и 11 кнопок .session-jump', async () => {
    const tree = await screen.findByRole('tree', { name: 'Дерево сессий' }, WAIT_OPTS);
    fireEvent.click(within(tree).getByRole('button', { name: /99115745/ }));

    const pane = getPane();
    await within(pane).findByRole('heading', { level: 2, name: 'Сессия 99115745' }, WAIT_OPTS);

    fireEvent.click(within(pane).getByRole('button', { name: 'Сабы' }));

    const expectedSummary = 'Сабов 4 · нужно посмотреть 3 · ошибок чтения 0';
    await within(pane).findByText(expectedSummary, undefined, WAIT_OPTS);
    expect(pane.querySelector('.subagents-summary')?.textContent).toBe(expectedSummary);

    const cards = Array.from(pane.querySelectorAll<HTMLDetailsElement>('details.subagent-card'));
    const cardTitles = cards.map((card) => card.querySelector(':scope > summary')?.textContent);
    expect(cardTitles).toEqual([
      'aa276cad · S1 · заявления подтверждены',
      '1113c47e · S2 · есть опровергнутые заявления',
      '2e63b300 · S3 · есть опровергнутые заявления',
      '91d11989 · S4 · отчёт не принят · нет блока aoi-report',
    ]);

    expect(pane.querySelectorAll('button.session-jump')).toHaveLength(11);
  });

  it('8.10: 16d2fec1 → «Сабы» → сводка и «Посредник: своих сабов 1» у обеих карточек', async () => {
    const tree = await screen.findByRole('tree', { name: 'Дерево сессий' }, WAIT_OPTS);
    fireEvent.click(within(tree).getByRole('button', { name: /16d2fec1/ }));

    const pane = getPane();
    await within(pane).findByRole('heading', { level: 2, name: 'Сессия 16d2fec1' }, WAIT_OPTS);

    fireEvent.click(within(pane).getByRole('button', { name: 'Сабы' }));

    const expectedSummary = 'Сабов 2 · нужно посмотреть 1 · ошибок чтения 0';
    await within(pane).findByText(expectedSummary, undefined, WAIT_OPTS);
    expect(pane.querySelector('.subagents-summary')?.textContent).toBe(expectedSummary);

    const cards = Array.from(pane.querySelectorAll<HTMLDetailsElement>('details.subagent-card'));
    expect(cards).toHaveLength(2);
    for (const card of cards) {
      card.open = true;
      expect(within(card).getByText('Посредник: своих сабов 1')).toBeTruthy();
    }
  });

  it('8.11: 7363ff4a → «Файлы» → видны «tests: шаг 40, код 0» и «typecheck: не запускался»', async () => {
    const tree = await screen.findByRole('tree', { name: 'Дерево сессий' }, WAIT_OPTS);
    fireEvent.click(within(tree).getByRole('button', { name: /7363ff4a/ }));

    const pane = getPane();
    await within(pane).findByRole('heading', { level: 2, name: 'Сессия 7363ff4a' }, WAIT_OPTS);

    fireEvent.click(within(pane).getByRole('button', { name: 'Файлы' }));

    const gatesList = await within(pane).findByRole('list', { name: 'Проверки' }, WAIT_OPTS);
    expect(within(gatesList).getByText('tests: шаг 40, код 0')).toBeTruthy();
    expect(within(gatesList).getByText('typecheck: не запускался')).toBeTruthy();
    expect(within(pane).queryByRole('alert')).toBeNull();
  });

  it('8.12: режим файла — «Открыть файл .db» → 99115745 → «Сабы» → у второй карточки «Открыть шаг саба 3» → 1113c47e', async () => {
    const openBtn = await screen.findByRole('button', { name: 'Открыть файл .db' }, WAIT_OPTS);
    fireEvent.click(openBtn);

    const pane = getPane();
    await within(pane).findByRole('heading', { level: 2, name: 'Сессия 99115745' }, WAIT_OPTS);
    await waitFor(() => {
      expect(useSessionStore.getState().openedFile).toEqual({
        path: `${DEMO_DIR}\\${ID_9911}.db`,
        cascadeId: ID_9911,
      });
    }, WAIT_OPTS);

    fireEvent.click(within(pane).getByRole('button', { name: 'Сабы' }));

    const expectedSummary = 'Сабов 4 · нужно посмотреть 3 · ошибок чтения 0';
    await within(pane).findByText(expectedSummary, undefined, WAIT_OPTS);
    expect(pane.querySelector('.subagents-summary')?.textContent).toBe(expectedSummary);

    const cards = Array.from(pane.querySelectorAll<HTMLDetailsElement>('details.subagent-card'));
    expect(cards).toHaveLength(4);
    const secondCard = cards[1];
    expect(secondCard.querySelector(':scope > summary')?.textContent).toBe(
      '1113c47e · S2 · есть опровергнутые заявления',
    );
    secondCard.open = true;

    fireEvent.click(within(secondCard).getByRole('button', { name: 'Открыть шаг саба 3' }));

    await within(pane).findByRole('heading', { level: 2, name: 'Сессия 1113c47e' }, WAIT_OPTS);
    await waitFor(() => {
      expect(useSessionStore.getState().openedFile).toEqual({
        path: `${DEMO_DIR}\\${ID_1113}.db`,
        cascadeId: ID_1113,
      });
      expect(useSessionStore.getState().selectedStepIdx).toBe(3);
    }, WAIT_OPTS);
  });
});
