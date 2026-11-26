// @vitest-environment jsdom
// Тесты верификатора шага 8.11: порядок разделов «Аудита», свёрнутые «Без замечаний», строка «Пусто» (ТЗ docs/tasks/step_8.11_tz.md §3).
// Данные — настоящие сессии демо-стенда (tests/fixtures/demo/aoi_demo.json: 7363ff4a и builder 75424907, те же, что на стенде)
// и выборка 7363ff4a (tests/fixtures/real_steps_7363ff4a.json) для обязательных действий; строки сверяются с Markdown-отчётом аудита.
import '../../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { buildAuditPacket } from '../../analysis/audit';
import { makeAuditConfig } from '../../analysis/auditConfig';
import { auditToMarkdown } from '../../analysis/auditExport';
import { useSessionStore } from '../../store/useSessionStore';
import type { DecodedStep } from '../../types/domain';
import { AuditPanel } from './AuditPanel';

const REAL: DecodedStep[] = JSON.parse(readFileSync(resolve(process.cwd(), 'tests/fixtures/real_steps_7363ff4a.json'), 'utf8'));
const SID = '7363ff4a-5f34-40b5-85c8-0b899c254816';
const B75 = '75424907-12ef-4f9d-b183-6f53a070d806';
const DEMO: { sessions: Record<string, { steps: DecodedStep[] }> } = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/demo/aoi_demo.json'), 'utf8'),
);
const D73 = DEMO.sessions[SID].steps;
const D75 = DEMO.sessions[B75].steps;
const ROOT = 'f:/AI/Antigravity';
const FOUND = 'Смотрел папку = Get-ChildItem';
const MISSING = 'Где тесты = npm (run )?test';

beforeEach(() => {
  useSessionStore.setState(useSessionStore.getInitialState(), true);
});
afterEach(cleanup);

/** Хранилище с этой сессией: выбор шага по щелчку проверяется по нему. */
const mount = (steps: readonly DecodedStep[]) => {
  useSessionStore.setState({
    detailsStatus: 'success',
    details: { cascade_id: SID, trajectory: { trajectory_id: 't', cascade_id: SID, trajectory_type: 4, source: 1 }, parent_cascade_id: null, parent_missing: false, step_count: steps.length, steps },
  } as never);
  return render(<AuditPanel steps={steps} sessionId={SID} />);
};
const type = (el: HTMLElement, value: string) => fireEvent.change(el, { target: { value } });
const panel = () => screen.getByRole('region', { name: 'Аудит сессии' });
const headings = () => screen.queryAllByRole('heading', { level: 3 }).map((h) => h.textContent);
const sec = (name: string) => screen.getByRole('region', { name: new RegExp(`^${name.replace(/[().:]/g, '\\$&')} \\(`) });
/** Строки раздела, видимые сразу (прямой список раздела). */
const shown = (el: HTMLElement) => Array.from(el.querySelectorAll<HTMLElement>(':scope > ul > li > .audit-row'));
/** Свёрнутый блок «Без замечаний» раздела. */
const quiet = (el: HTMLElement) => el.querySelector<HTMLDetailsElement>(':scope > details.audit-quiet');
const quietRows = (el: HTMLElement) => Array.from(el.querySelectorAll<HTMLElement>(':scope > details.audit-quiet > ul > li > .audit-row'));
const tones = (rows: HTMLElement[]) => rows.map((r) => r.getAttribute('data-tone'));
const emptyLine = () => panel().querySelector<HTMLElement>('p.audit-empty');
const reqBox = () => screen.getByLabelText(/Обязательные действия \(по строке/) as HTMLTextAreaElement;

/** Первые строки пунктов раздела в Markdown-отчёте (тот же пакет, что строит страница при настройках по умолчанию), без обратных кавычек. */
function mdRows(steps: readonly DecodedStep[], title: string): string[] {
  const { config } = makeAuditConfig({
    workspaceRoot: ROOT, allowPush: false, allowedOutsideText: '', requiredText: '', agentHome: true, promptScope: true,
    processChecks: true, codeChecks: false, behaviorChecks: false, integrityChecks: false, taskText: '',
  });
  const md = auditToMarkdown(buildAuditPacket(steps, config), { workspaceRoot: ROOT, sessionId: SID });
  const lines = md.split('\n');
  const start = lines.findIndex((l) => l.startsWith(`## ${title} (`));
  expect(start, title).toBeGreaterThanOrEqual(0);
  const out: string[] = [];
  for (let i = start + 1; i < lines.length && !lines[i].startsWith('## '); i++) {
    if (lines[i].startsWith('- ')) out.push(lines[i].slice(2).replace(/`/g, ''));
  }
  return out;
}

describe('«Аудит» 8.11 — порядок разделов', () => {
  it('O1 7363ff4a: проверки с ошибкой → с предупреждением → сведения; внутри группы прежний порядок; пустых разделов нет', () => {
    mount(D73);
    expect(headings()).toEqual([
      'Сверка с отчётом агента (6)',
      'Проблемы выполнения (10)',
      'Нарушения (2)',
      'Процесс (1 из 1 не выполнено)',
      'Файлы: прочитано (10)',
      'Файлы: записано (3)',
      'Команды (14)',
      'Прогоны тестов (1)',
    ]);
  });

  it('O2 builder 75424907: «Процесс» с ошибкой выше «Сверки» с предупреждениями; сведения в прежнем порядке', () => {
    mount(D75);
    expect(headings()).toEqual([
      'Процесс (1 из 8 не выполнено)',
      'Сверка с отчётом агента (17)',
      'Проблемы выполнения (3)',
      'Файлы: прочитано (21)',
      'Файлы: записано (3)',
      'Команды (19)',
      'Прогоны тестов (8)',
      'Коммиты (3)',
    ]);
  });

  it('O3 сведения не поднимаются: у «Команд» и «Прогонов тестов» 75424907 есть строки-ошибки, а они после всех проверок', () => {
    mount(D75);
    expect(tones(shown(sec('Команды')))).toContain('error');
    expect(tones(shown(sec('Прогоны тестов')))).toContain('error');
    const h = headings();
    expect(h.indexOf('Команды (19)')).toBeGreaterThan(h.indexOf('Проблемы выполнения (3)'));
    expect(h.indexOf('Прогоны тестов (8)')).toBe(h.indexOf('Команды (19)') + 1);
  });

  it('O4 невыполненное обязательное действие (ошибка) поднимает раздел в группу ошибок на его прежнее место', () => {
    mount(REAL);
    type(reqBox(), MISSING);
    expect(headings().slice(0, 5)).toEqual([
      'Сверка с отчётом агента (5)',
      'Обязательные действия (1)',
      'Проблемы выполнения (11)',
      'Процесс (1 из 1 не выполнено)',
      'Файлы: прочитано (2)',
    ]);
  });

  it('O5 раздел-проверка без ошибок и предупреждений — после предупреждений, но до сведений', () => {
    mount(REAL);
    type(reqBox(), FOUND);
    expect(headings()).toEqual([
      'Сверка с отчётом агента (5)',
      'Проблемы выполнения (11)',
      'Процесс (1 из 1 не выполнено)',
      'Обязательные действия (1)',
      'Файлы: прочитано (2)',
      'Файлы: записано (2)',
      'Команды (4)',
    ]);
  });

  it('O6 при пересчёте порядок меняется: действие стало найденным — раздел уходит из группы ошибок', () => {
    mount(REAL);
    type(reqBox(), MISSING);
    expect(headings()[1]).toBe('Обязательные действия (1)');
    type(reqBox(), FOUND);
    expect(headings()[1]).toBe('Проблемы выполнения (11)');
    expect(headings()[3]).toBe('Обязательные действия (1)');
  });
});

describe('«Аудит» 8.11 — «Без замечаний»', () => {
  it('Q1 «Сверка» 7363ff4a: ошибка видна сразу, 5 подтверждённых — в свёрнутом блоке «Без замечаний (5)»', () => {
    mount(D73);
    const s = sec('Сверка с отчётом агента');
    expect(tones(shown(s))).toEqual(['error']);
    const d = quiet(s)!;
    expect(d).not.toBeNull();
    expect(d.open).toBe(false);
    expect(d.querySelector(':scope > summary')!.textContent).toBe('Без замечаний (5)');
    expect(tones(quietRows(s))).toEqual(['ok', 'ok', 'ok', 'ok', 'ok']);
  });

  it('Q2 «Процесс» 7363ff4a: предупреждение видно, 11 «не применимо» свёрнуты; раздел — заголовок, список, блок', () => {
    mount(D73);
    const s = sec('Процесс');
    expect(tones(shown(s))).toEqual(['warning']);
    expect(quiet(s)!.querySelector(':scope > summary')!.textContent).toBe('Без замечаний (11)');
    expect(tones(quietRows(s))).toEqual(Array(11).fill('na'));
    expect(Array.from(s.children).map((c) => c.tagName)).toEqual(['H3', 'UL', 'DETAILS']);
  });

  it('Q3 «Процесс» 75424907: ok и na вместе в одном блоке «Без замечаний (11)»; строки с шагом в блоке — кнопки, щелчок выбирает шаг', () => {
    mount(D75);
    const s = sec('Процесс');
    expect(tones(shown(s))).toEqual(['error']);
    expect(quiet(s)!.querySelector(':scope > summary')!.textContent).toBe('Без замечаний (11)');
    const q = quietRows(s);
    expect(tones(q)).toEqual(['ok', 'ok', 'ok', 'na', 'na', 'na', 'ok', 'ok', 'ok', 'na', 'ok']);
    const btns = q.filter((r) => r.tagName === 'BUTTON');
    expect(btns).toHaveLength(6);
    const m = /\(шаг (\d+)\)/.exec(btns[0].textContent!);
    expect(m).not.toBeNull();
    fireEvent.click(btns[0]);
    expect(useSessionStore.getState().selectedStepIdx).toBe(Number(m![1]));
  });

  it('Q4 строки те же, что в отчёте: видимые и свёрнутые вместе — все строки раздела, порядок внутри каждой части прежний', () => {
    const cases: Array<[DecodedStep[], string[]]> = [
      [D73, ['Сверка с отчётом агента', 'Процесс', 'Проблемы выполнения', 'Нарушения']],
      [D75, ['Сверка с отчётом агента', 'Процесс', 'Проблемы выполнения']],
    ];
    for (const [steps, titles] of cases) {
      mount(steps);
      for (const title of titles) {
        const s = sec(title);
        const md = mdRows(steps, title);
        const first = (r: HTMLElement) => r.textContent!.split('\n')[0];
        const vis = shown(s).map(first);
        const qui = quietRows(s).map(first);
        expect([...vis, ...qui].sort(), title).toEqual([...md].sort());
        expect(vis, title).toEqual(md.filter((t) => vis.includes(t)));
        expect(qui, title).toEqual(md.filter((t) => qui.includes(t)));
      }
      cleanup();
    }
  });

  it('Q5 строки без тона в разделе-проверке не сворачиваются: «Проблемы выполнения» выборки — 8 справок, 2 предупреждения, 1 ошибка, все видны', () => {
    mount(REAL);
    const s = sec('Проблемы выполнения');
    expect(tones(shown(s))).toEqual([null, null, null, null, null, null, null, null, 'warning', 'warning', 'error']);
    expect(quiet(s)).toBeNull();
  });

  it('Q6 сведения не сворачиваются: у «Прогонов тестов» 75424907 строки ok видны сразу; у сведений блока нет', () => {
    mount(D75);
    expect(tones(shown(sec('Прогоны тестов')))).toEqual(['error', 'error', 'ok', 'error', 'ok', 'ok', 'ok', 'error']);
    for (const t of ['Прогоны тестов', 'Файлы: прочитано', 'Файлы: записано', 'Команды', 'Коммиты']) {
      expect(quiet(sec(t)), t).toBeNull();
    }
    expect(shown(sec('Команды'))).toHaveLength(19);
  });

  it('Q7 раздел только из строк без замечаний: заголовок и свёрнутый блок, прямого списка нет; строка — кнопка шага 18', () => {
    mount(REAL);
    type(reqBox(), FOUND);
    const s = sec('Обязательные действия');
    expect(Array.from(s.children).map((c) => c.tagName)).toEqual(['H3', 'DETAILS']);
    const rows = quietRows(s);
    expect(rows.map((r) => [r.tagName, r.getAttribute('data-tone'), r.textContent])).toEqual([
      ['BUTTON', 'ok', '✔ Смотрел папку (шаг 18)'],
    ]);
    fireEvent.click(rows[0]);
    expect(useSessionStore.getState().selectedStepIdx).toBe(18);
  });

  it('Q8 невыполненное обязательное действие видно сразу (ошибка), блока нет', () => {
    mount(REAL);
    type(reqBox(), MISSING);
    const s = sec('Обязательные действия');
    expect(tones(shown(s))).toEqual(['error']);
    expect(quiet(s)).toBeNull();
  });
});

describe('«Аудит» 8.11 — строка «Пусто»', () => {
  it('E1 пустые разделы — одной строкой по прежнему порядку; заголовков, «— нет —» и «— не заданы —» у них нет', () => {
    mount(D73);
    expect(emptyLine()!.textContent).toBe('Пусто: Обязательные действия, Вне проекта, Коммиты');
    expect(headings().some((h) => /^(Обязательные действия|Вне проекта|Коммиты) /.test(h!))).toBe(false);
    expect(Array.from(panel().querySelectorAll('section p')).map((p) => p.textContent)).toEqual([]);
    expect(panel().textContent).not.toContain('— не заданы —');
    cleanup();
    mount(D75);
    expect(emptyLine()!.textContent).toBe('Пусто: Нарушения, Обязательные действия, Вне проекта');
  });

  it('E2 место строки «Пусто»: после последнего раздела, перед «Финальным ответом агента»', () => {
    mount(D73);
    const p = emptyLine()!;
    const sections = panel().querySelectorAll(':scope > section');
    expect(sections).toHaveLength(8);
    expect(p.parentElement).toBe(panel());
    expect(p.previousElementSibling).toBe(sections[sections.length - 1]);
    const next = p.nextElementSibling!;
    expect(next.tagName).toBe('DETAILS');
    expect(next.querySelector('summary')!.textContent).toBe('Финальный ответ агента');
  });

  it('E3 включённые проверки кода, поведения и целостности: пустые — в «Пусто» на своих местах', () => {
    mount(REAL);
    fireEvent.click(screen.getByLabelText(/Код: заглушки и фиктивные тесты/));
    fireEvent.click(screen.getByLabelText(/Поведение: зацикливание и застревание/));
    fireEvent.click(screen.getByLabelText(/Целостность свидетельств/));
    expect(emptyLine()!.textContent).toBe(
      'Пусто: Нарушения, Обязательные действия, Код, Поведение, Целостность свидетельств, Вне проекта, Прогоны тестов, Коммиты',
    );
  });

  it('E4 пустая сессия с корнем: все разделы, кроме «Процесса», в строке «Пусто»; «Процесс» — заголовок и свёрнутый блок', () => {
    mount([]);
    type(screen.getByLabelText('Корень проекта'), ROOT);
    expect(emptyLine()!.textContent).toBe(
      'Пусто: Нарушения, Сверка с отчётом агента, Обязательные действия, Проблемы выполнения, Вне проекта, ' +
        'Файлы: прочитано, Файлы: записано, Команды, Прогоны тестов, Коммиты',
    );
    expect(headings()).toHaveLength(1);
    expect(headings()[0]).toMatch(/^Процесс \(/);
    expect(Array.from(sec('Процесс').children).map((c) => c.tagName)).toEqual(['H3', 'DETAILS']);
  });

  it('E6 пустых разделов нет — строки «Пусто» нет: 75424907 с чужим корнем (всё вне проекта) и обязательным действием', () => {
    mount(D75);
    type(screen.getByLabelText('Корень проекта'), 'd:/other');
    type(reqBox(), 'Статус = git status');
    expect(headings()).toHaveLength(11);
    expect(emptyLine()).toBeNull();
    expect(panel().textContent).not.toContain('Пусто');
  });

  it('E5 без корня проекта строки «Пусто» нет (как и разделов)', () => {
    mount([]);
    expect(within(document.body).queryByText(/^Пусто: /)).toBeNull();
    expect(headings()).toEqual([]);
  });
});
