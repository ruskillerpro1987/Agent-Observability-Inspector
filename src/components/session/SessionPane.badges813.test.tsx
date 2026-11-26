// @vitest-environment jsdom
import '../../../tests/_guard.mjs';
// Тесты верификатора шага 8.13: метки на вкладках «Аудит» и «Сабы» в центральной панели (ТЗ docs/tasks/step_8.13_tz.md §3).
// Данные — демо-стенд целиком (tests/fixtures/demo/aoi_demo.json через createDemoBackend и mockIPC): записанные ответы
// настоящего Rust, в том числе read_project_rules и load_subagent_sessions. Ожидания «Аудита» — ответы aoi_audit
// на копиях настоящих баз (tests/fixtures/audit812_cli.json), ожидания «Сабов» — сводка на демо-стенде (замер 8.13).
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { clearMocks, mockIPC } from '@tauri-apps/api/mocks';
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createDemoBackend, type DemoData } from '../../demo/demoBackend';
import { useSessionStore } from '../../store/useSessionStore';
import type { SessionDetails } from '../../types/sessions';
import { SessionPane } from './SessionPane';

vi.mock('../stream/StepStream', () => ({
  StepStream: () => <div role="list" aria-label="Лента шагов" data-testid="stream" />,
}));
vi.mock('../diff/FilesPanel', () => ({
  FilesPanel: () => <div data-testid="files-panel" />,
}));

interface CliCase {
  verdict: 'clean' | 'warnings' | 'violations';
  errors: number;
  warnings: number;
}

const read = (rel: string) => JSON.parse(readFileSync(resolve(process.cwd(), rel), 'utf8'));
const RAW_DEMO = readFileSync(resolve(process.cwd(), 'tests/fixtures/demo/aoi_demo.json'), 'utf8');
const DEMO: DemoData & { sessions: Record<string, SessionDetails> } = JSON.parse(RAW_DEMO);
const CLI: { sessions: Record<string, CliCase> } = read('tests/fixtures/audit812_cli.json');
const IDS = Object.keys(CLI.sessions);
const full = (prefix: string) => {
  const found = IDS.find((k) => k.startsWith(prefix));
  if (found === undefined) {
    throw new Error(`нет сессии ${prefix}`);
  }
  return found;
};
const LABEL = { clean: 'Чисто', warnings: 'Предупреждения', violations: 'Нарушения' } as const;
const ICON = { clean: 'pass', warnings: 'warning', violations: 'error' } as const;
const TONE = { clean: 'ok', warnings: 'warning', violations: 'error' } as const;

// Сводка вкладки «Сабы» на демо-стенде (замер верификатора 8.13, work/s8_13/shots/m_ref.json): всего / нужно посмотреть.
const SUBS: Record<string, [number, number]> = {
  '16d2fec1': [2, 1],
  '7363ff4a': [5, 5],
  '99115745': [4, 3],
  a782b9e9: [1, 1],
  a8eb3a39: [1, 1],
};
const summaryText = (total: number, attention: number) =>
  `Сабов ${total} · нужно посмотреть ${attention} · ошибок чтения 0`;

type Hook = (cmd: string, payload: unknown, next: () => unknown) => unknown;
let calls: Array<{ cmd: string; payload: unknown }> = [];
let hook: Hook | null = null;

beforeEach(() => {
  calls = [];
  hook = null;
  const backend = createDemoBackend(JSON.parse(RAW_DEMO));
  mockIPC((cmd, payload) => {
    calls.push({ cmd, payload });
    const next = () => backend(cmd, payload);
    return hook === null ? next() : hook(cmd, payload, next);
  });
  useSessionStore.setState(useSessionStore.getInitialState(), true);
});

afterEach(() => {
  cleanup();
  clearMocks();
});

const details = (prefix: string): SessionDetails => structuredClone(DEMO.sessions[full(prefix)]);
const seed = (d: SessionDetails) =>
  useSessionStore.setState({ detailsStatus: 'success', details: d, openView: 'stream' } as never);
const tab = (name: string) => within(screen.getByRole('group', { name: 'Вид сессии' })).getByRole('button', { name });
const badgeOf = (name: string) => tab(name).querySelector('.view-badge');
const subsCalls = () => calls.filter((c) => c.cmd === 'load_subagent_sessions');

function deferred() {
  let resolveFn!: () => void;
  const promise = new Promise<void>((res) => {
    resolveFn = res;
  });
  return { promise, resolve: resolveFn };
}

/** Метка вкладки: тон, имя значка, текст; разметка — span.view-badge[aria-hidden] последним в кнопке, первым в нём значок. */
function readBadge(name: string): { tone: string; icon: string; text: string } | null {
  const badge = badgeOf(name);
  if (badge === null) {
    return null;
  }
  const button = tab(name);
  expect(badge.tagName).toBe('SPAN');
  expect(badge.getAttribute('aria-hidden')).toBe('true');
  expect(button.lastElementChild).toBe(badge);
  expect(button.querySelectorAll('.view-badge')).toHaveLength(1);
  const icon = badge.firstChild as HTMLElement;
  expect(icon.tagName).toBe('SPAN');
  const m = /^codicon codicon-([a-z-]+) aoi-icon$/.exec(icon.getAttribute('class') ?? '');
  expect(m).not.toBeNull();
  expect(badge.querySelectorAll('.aoi-icon')).toHaveLength(1);
  return { tone: badge.getAttribute('data-tone') ?? '', icon: m![1], text: badge.textContent ?? '' };
}

const auditTitle = (c: CliCase) =>
  `Вердикт: ${LABEL[c.verdict]} · ошибок ${c.errors} · предупреждений ${c.warnings}`;

describe('8.13: метка «Аудита»', () => {
  it('B1 у всех 12 демо-сессий метка на «Ленте» = вердикт и счёт aoi_audit; вкладку «Аудит» открывать не нужно', async () => {
    for (const id of IDS) {
      const c = CLI.sessions[id];
      seed(structuredClone(DEMO.sessions[id]));
      const view = render(<SessionPane />);
      await waitFor(() => expect(badgeOf('Аудит'), id).not.toBeNull());
      expect(tab('Лента').getAttribute('aria-pressed'), id).toBe('true');
      const total = c.errors + c.warnings;
      expect(readBadge('Аудит'), id).toEqual({
        tone: TONE[c.verdict],
        icon: ICON[c.verdict],
        text: total > 0 ? String(total) : '',
      });
      expect(tab('Аудит').getAttribute('title'), id).toBe(auditTitle(c));
      view.unmount();
    }
  });

  it('B2 метка = вердикт на самой вкладке «Аудит» (7363ff4a, 99115745, 75424907); после перехода метка та же', async () => {
    for (const prefix of ['7363ff4a', '99115745', '75424907']) {
      const c = CLI.sessions[full(prefix)];
      seed(details(prefix));
      const view = render(<SessionPane />);
      await waitFor(() => expect(badgeOf('Аудит')).not.toBeNull());
      const before = readBadge('Аудит');
      fireEvent.click(tab('Аудит'));
      await waitFor(() => expect(document.querySelector('.audit-verdict')).not.toBeNull());
      expect(document.querySelector('.audit-verdict')!.textContent).toBe(`Вердикт: ${LABEL[c.verdict]}`);
      expect(document.querySelector('.audit-verdict + p')!.textContent).toBe(
        `Ошибок: ${c.errors} · Предупреждений: ${c.warnings}`,
      );
      expect(readBadge('Аудит'), prefix).toEqual(before);
      expect(tab('Аудит').getAttribute('title')).toBe(auditTitle(c));
      view.unmount();
    }
  });

  it('B3 пока файлы правил проекта читаются — метки нет, подсказка «Аудит»; после ответа — метка', async () => {
    const gate = deferred();
    hook = (cmd, _payload, next) => (cmd === 'read_project_rules' ? gate.promise.then(next) : next());
    seed(details('75424907'));
    render(<SessionPane />);
    await waitFor(() => expect(calls.some((c) => c.cmd === 'read_project_rules')).toBe(true));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 20));
    });
    expect(badgeOf('Аудит')).toBeNull();
    expect(tab('Аудит').getAttribute('title')).toBe('Аудит');
    await act(async () => {
      gate.resolve();
    });
    await waitFor(() => expect(badgeOf('Аудит')).not.toBeNull());
    expect(readBadge('Аудит')).toEqual({ tone: 'warning', icon: 'warning', text: '3' });
    expect(tab('Аудит').getAttribute('title')).toBe(auditTitle(CLI.sessions[full('75424907')]));
  });

  it('B4 метка следует за настройками «Аудита» (одно состояние на сессию): 7363ff4a без проверки процесса', async () => {
    seed(details('7363ff4a'));
    render(<SessionPane />);
    fireEvent.click(tab('Аудит'));
    await waitFor(() => expect(document.querySelector('.audit-verdict')).not.toBeNull());
    expect(readBadge('Аудит')).toEqual({ tone: 'error', icon: 'error', text: '14' });
    fireEvent.click(screen.getByText('Настройки проверки'));
    fireEvent.click(screen.getByLabelText('Процесс по правилам проекта'));
    await waitFor(() =>
      expect(document.querySelector('.audit-verdict + p')!.textContent).not.toBe('Ошибок: 1 · Предупреждений: 13'),
    );
    const counts = /^Ошибок: (\d+) · Предупреждений: (\d+)$/.exec(
      document.querySelector('.audit-verdict + p')!.textContent ?? '',
    );
    expect(counts).not.toBeNull();
    const [errors, warnings] = [Number(counts![1]), Number(counts![2])];
    const verdictText = document.querySelector('.audit-verdict')!.textContent;
    const verdict = (Object.keys(LABEL) as Array<keyof typeof LABEL>).find(
      (k) => verdictText === `Вердикт: ${LABEL[k]}`,
    )!;
    expect(verdict).toBeDefined();
    expect(readBadge('Аудит')).toEqual({
      tone: TONE[verdict],
      icon: ICON[verdict],
      text: errors + warnings > 0 ? String(errors + warnings) : '',
    });
    expect(tab('Аудит').getAttribute('title')).toBe(auditTitle({ verdict, errors, warnings }));
    // На «Ленте» метка та же
    fireEvent.click(tab('Лента'));
    expect(readBadge('Аудит')?.text).toBe(errors + warnings > 0 ? String(errors + warnings) : '');
  });
});

describe('8.13: метка «Сабов»', () => {
  it('S1 у 5 оркестраторов сводка грузится сразу при открытии (один раз; у посредников — вторым вызовом их сабы), метка = «нужно посмотреть», подсказка = строка сводки', async () => {
    for (const [prefix, [total, attention]] of Object.entries(SUBS)) {
      calls = [];
      const d = details(prefix);
      seed(d);
      const view = render(<SessionPane />);
      expect(tab('Лента').getAttribute('aria-pressed')).toBe('true');
      expect(subsCalls().length, prefix).toBeGreaterThan(0);
      await waitFor(() => expect(badgeOf('Сабы'), prefix).not.toBeNull());
      const loaded = subsCalls().length;
      expect(loaded, prefix).toBe(prefix === '16d2fec1' ? 2 : 1);
      expect((subsCalls()[0].payload as { ids: string[] }).ids, prefix).toEqual([
        ...new Set(d.subagents!.subagents.map((s) => s.conversation_id)),
      ]);
      expect(readBadge('Сабы'), prefix).toEqual({ tone: 'warning', icon: 'warning', text: String(attention) });
      expect(tab('Сабы').getAttribute('title'), prefix).toBe(summaryText(total, attention));
      // Вкладка «Сабы» показывает ту же сводку, повторной загрузки нет
      fireEvent.click(tab('Сабы'));
      await waitFor(() => expect(screen.getByText(summaryText(total, attention))).toBeTruthy());
      fireEvent.click(tab('Аудит'));
      fireEvent.click(tab('Лента'));
      expect(subsCalls(), prefix).toHaveLength(loaded);
      expect(readBadge('Сабы')?.text, prefix).toBe(String(attention));
      view.unmount();
    }
  });

  it('S2 никто не требует внимания — значок pass, тон ok, без числа (99115745 только с подтверждённым сабом)', async () => {
    const d = details('99115745');
    const attentionIds = new Set(['1113c47e', '2e63b300', '91d11989']);
    d.subagents = {
      ...d.subagents!,
      subagents: d.subagents!.subagents.filter((s) => !attentionIds.has(s.conversation_id.slice(0, 8))),
    };
    expect(d.subagents.subagents).toHaveLength(1);
    seed(d);
    render(<SessionPane />);
    await waitFor(() => expect(badgeOf('Сабы')).not.toBeNull());
    expect(readBadge('Сабы')).toEqual({ tone: 'ok', icon: 'pass', text: '' });
    expect(tab('Сабы').getAttribute('title')).toBe(summaryText(1, 0));
  });

  it('S3 пока сводка грузится и при ошибке загрузки — метки нет, подсказка «Сабы»; вкладка «Аудит» со своей меткой', async () => {
    const gate = deferred();
    hook = (cmd, _payload, next) =>
      cmd === 'load_subagent_sessions'
        ? gate.promise.then(() => {
            throw { code: 'io', message: 'диск недоступен' };
          })
        : next();
    seed(details('99115745'));
    render(<SessionPane />);
    await waitFor(() => expect(badgeOf('Аудит')).not.toBeNull());
    expect(subsCalls()).toHaveLength(1);
    expect(badgeOf('Сабы')).toBeNull();
    expect(tab('Сабы').getAttribute('title')).toBe('Сабы');
    await act(async () => {
      gate.resolve();
      await new Promise((r) => setTimeout(r, 20));
    });
    fireEvent.click(tab('Сабы'));
    await waitFor(() => expect(screen.getByText(/диск недоступен/)).toBeTruthy());
    expect(badgeOf('Сабы')).toBeNull();
    expect(tab('Сабы').getAttribute('title')).toBe('Сабы');
  });

  it('S4 у сессий без сабов нет ни вкладки «Сабы», ни загрузки сводки (7 демо-сессий)', async () => {
    const plain = IDS.filter((id) => !(id.slice(0, 8) in SUBS));
    expect(plain).toHaveLength(7);
    for (const id of plain) {
      calls = [];
      seed(structuredClone(DEMO.sessions[id]));
      const view = render(<SessionPane />);
      await waitFor(() => expect(badgeOf('Аудит'), id).not.toBeNull());
      expect(within(screen.getByRole('group', { name: 'Вид сессии' })).queryByRole('button', { name: 'Сабы' })).toBeNull();
      expect(subsCalls(), id).toEqual([]);
      view.unmount();
    }
  });

  it('S5 другая сессия — сразу новая загрузка и своя метка', async () => {
    seed(details('99115745'));
    render(<SessionPane />);
    await waitFor(() => expect(readBadge('Сабы')?.text).toBe('3'));
    expect(subsCalls()).toHaveLength(1);
    act(() => seed(details('16d2fec1')));
    expect(subsCalls()).toHaveLength(2);
    expect(tab('Лента').getAttribute('aria-pressed')).toBe('true');
    await waitFor(() => expect(tab('Сабы').getAttribute('title')).toBe(summaryText(2, 1)));
    expect(readBadge('Сабы')).toEqual({ tone: 'warning', icon: 'warning', text: '1' });
    expect(subsCalls()).toHaveLength(3); // второй вызов — сабы посредников 16d2fec1
  });
});

describe('8.13: вкладки вида', () => {
  it('T1 подпись каждой вкладки — span.view-switch__label сразу после значка; имена кнопок прежние; подсказки «Лента» и «Файлы»', async () => {
    seed(details('99115745'));
    render(<SessionPane />);
    await waitFor(() => expect(badgeOf('Сабы')).not.toBeNull());
    const group = screen.getByRole('group', { name: 'Вид сессии' });
    const buttons = within(group).getAllByRole('button');
    expect(buttons.map((b) => b.querySelector('.view-switch__label')?.textContent)).toEqual([
      'Лента',
      'Аудит',
      'Файлы',
      'Сабы',
    ]);
    for (const b of buttons) {
      const label = b.querySelector('.view-switch__label')!;
      expect(label.tagName).toBe('SPAN');
      expect(label.parentElement).toBe(b);
      expect(b.firstElementChild?.classList.contains('aoi-icon')).toBe(true);
      expect(b.children[1]).toBe(label);
      expect(b.querySelectorAll('.view-switch__label')).toHaveLength(1);
    }
    expect(tab('Лента')).toBe(buttons[0]);
    expect(tab('Аудит')).toBe(buttons[1]);
    expect(tab('Файлы')).toBe(buttons[2]);
    expect(tab('Сабы')).toBe(buttons[3]);
    expect(buttons[0].getAttribute('title')).toBe('Лента');
    expect(buttons[2].getAttribute('title')).toBe('Файлы');
    expect(buttons[0].querySelector('.view-badge')).toBeNull();
    expect(buttons[2].querySelector('.view-badge')).toBeNull();
    expect(buttons[0].textContent).toBe('Лента');
    expect(buttons[2].textContent).toBe('Файлы');
    expect(buttons[1].textContent).toBe('Аудит');
    expect(buttons[3].textContent).toBe('Сабы3');
  });
});
