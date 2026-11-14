// @vitest-environment jsdom
// Вкладки инспектора шага (шаг 2.4-B2a). Написаны верификатором; агент не имеет права их менять.
import '../../../tests/_guard.mjs';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { makeSteps, realStep, REAL_STEPS } from '../../../tests/_stream_helpers';
import { useSessionStore } from '../../store/useSessionStore';
import type { DecodedStep } from '../../types/domain';
import type { SessionDetails } from '../../types/sessions';
import { formatArgument } from '../stream/stepFormat';
import { stripAnsi } from './ansi';
import { RESULT_VIEW_LIMIT, StepInspector } from './StepInspector';

const ESC = '\u001b';
const NAMES = ['Обзор', 'Размышления', 'Вызовы', 'Результат'];
const details = (steps: DecodedStep[]): SessionDetails => ({
  cascade_id: 'c1',
  trajectory: { trajectory_id: 't', cascade_id: 'c1', trajectory_type: 4, source: 1 },
  parent_cascade_id: null,
  parent_missing: false,
  step_count: steps.length,
  steps,
});
const open = (steps: DecodedStep[], idx: number) => {
  useSessionStore.setState({ details: details(steps), detailsStatus: 'success', selectedId: 'c1' } as never);
  useSessionStore.getState().selectStep(idx);
};
const tab = (name: string) => screen.getByRole('tab', { name });
const panel = () => screen.getByRole('tabpanel');
const synth = (over: Partial<DecodedStep>): DecodedStep => ({ ...makeSteps(1)[0], final_response: null, idx: 0, ...over });
const result = (over: Record<string, unknown> = {}) => ({ call_id: 'c9', tool_name: 'run_command', status: 3, text: 'вывод', exit_code: null, file_range: null, ...over });

beforeEach(() => useSessionStore.setState(useSessionStore.getInitialState(), true));
afterEach(cleanup);

describe('вкладки: структура', () => {
  it('G1: без выбранного шага вкладок нет — только подсказка', () => {
    const { container } = render(<StepInspector />);
    expect(screen.queryByRole('tablist')).toBeNull();
    expect(container.textContent).toBe('Подробности шага появятся здесь');
  });
  it('G2: при выбранном шаге — tablist «Разделы шага» из четырёх вкладок в порядке: Обзор, Размышления, Вызовы, Результат', () => {
    open(REAL_STEPS, 1);
    render(<StepInspector />);
    expect(screen.getByRole('tablist', { name: 'Разделы шага' })).toBeTruthy();
    expect(screen.getAllByRole('tab').map((t) => t.textContent)).toEqual(NAMES);
  });
  it('G3: по умолчанию выбрана «Обзор», остальные aria-selected="false"; ровно одна панель', () => {
    open(REAL_STEPS, 1);
    render(<StepInspector />);
    expect(tab('Обзор').getAttribute('aria-selected')).toBe('true');
    NAMES.slice(1).forEach((n) => expect(tab(n).getAttribute('aria-selected')).toBe('false'));
    expect(screen.getAllByRole('tabpanel')).toHaveLength(1);
  });
  it('G4: связи aria: панель подписана активной вкладкой (aria-labelledby), вкладка указывает на панель (aria-controls)', () => {
    open(REAL_STEPS, 1);
    render(<StepInspector />);
    for (const n of NAMES) {
      fireEvent.click(tab(n));
      const t = tab(n);
      expect(panel().getAttribute('aria-labelledby')).toBe(t.id);
      expect(t.getAttribute('aria-controls')).toBe(panel().id);
      expect(panel().id).not.toBe('');
    }
  });
  it('G5: роль вкладок «roving tabindex»: у выбранной 0, у остальных -1; это кнопки type=button', () => {
    open(REAL_STEPS, 1);
    render(<StepInspector />);
    fireEvent.click(tab('Вызовы'));
    expect(tab('Вызовы').tabIndex).toBe(0);
    ['Обзор', 'Размышления', 'Результат'].forEach((n) => expect(tab(n).tabIndex).toBe(-1));
    screen.getAllByRole('tab').forEach((t) => {
      expect(t.tagName).toBe('BUTTON');
      expect(t.getAttribute('type')).toBe('button');
    });
  });
  it('G6: классы для оформления: inspector-tabs, inspector-tab, inspector-panel', () => {
    open(REAL_STEPS, 1);
    render(<StepInspector />);
    expect(screen.getByRole('tablist').classList.contains('inspector-tabs')).toBe(true);
    screen.getAllByRole('tab').forEach((t) => expect(t.classList.contains('inspector-tab')).toBe(true));
    expect(panel().classList.contains('inspector-panel')).toBe(true);
  });
});

describe('вкладка «Обзор»', () => {
  it('G7: полная карточка шага (как в B1): article «Шаг 12» с пятью вызовами', () => {
    open(REAL_STEPS, 12);
    render(<StepInspector />);
    const a = within(panel()).getByRole('article', { name: 'Шаг 12' });
    expect(within(a).getAllByRole('region', { name: 'Вызов инструмента' })).toHaveLength(5);
  });
  it('G8: на других вкладках карточки в DOM нет (показывается только активная панель)', () => {
    open(REAL_STEPS, 12);
    render(<StepInspector />);
    fireEvent.click(tab('Размышления'));
    expect(screen.queryAllByRole('article')).toHaveLength(0);
    expect(screen.queryAllByRole('region')).toHaveLength(0);
  });
});

describe('вкладка «Размышления»', () => {
  it('G9: реальный шаг 1: показан текст размышлений целиком, без изменений', () => {
    open(REAL_STEPS, 1);
    render(<StepInspector />);
    fireEvent.click(tab('Размышления'));
    const pre = within(panel()).getByLabelText('Размышления модели');
    expect(pre.tagName).toBe('PRE');
    expect(pre.textContent).toBe(realStep(1).thoughts);
    expect((realStep(1).thoughts ?? '').length).toBeGreaterThan(500);
  });
  it('G10: реальные шаги 12, 18, 47 тоже показывают свои размышления (а не чужие)', () => {
    open(REAL_STEPS, 12);
    render(<StepInspector />);
    fireEvent.click(tab('Размышления'));
    for (const idx of [12, 18, 47]) {
      act(() => useSessionStore.getState().selectStep(idx));
      expect(within(panel()).getByLabelText('Размышления модели').textContent).toBe(realStep(idx).thoughts);
    }
  });
  it('G11: нет размышлений (null, "" или только пробелы) — «Размышлений нет», блока pre нет', () => {
    for (const thoughts of [null, '', '  \n ']) {
      cleanup();
      const steps = [synth({ idx: 0, thoughts })];
      open(steps, 0);
      render(<StepInspector />);
      fireEvent.click(tab('Размышления'));
      expect(within(panel()).getByText('Размышлений нет')).toBeTruthy();
      expect(panel().querySelector('pre')).toBeNull();
    }
  });
  it('G12: многострочный текст не теряет переносов и пробелов', () => {
    const text = 'a\n  b\n\nc';
    open([synth({ thoughts: text })], 0);
    render(<StepInspector />);
    fireEvent.click(tab('Размышления'));
    expect(within(panel()).getByLabelText('Размышления модели').textContent).toBe(text);
  });
});

describe('вкладка «Вызовы»', () => {
  it('G13: реальный шаг 12: пять областей «Вызов инструмента» с именами в порядке вызовов', () => {
    open(REAL_STEPS, 12);
    render(<StepInspector />);
    fireEvent.click(tab('Вызовы'));
    const regions = within(panel()).getAllByRole('region', { name: 'Вызов инструмента' });
    expect(regions.map((r) => r.querySelector('h4')?.textContent)).toEqual(realStep(12).tool_calls.map((c) => c.tool_name));
  });
  it('G14: у каждого вызова виден идентификатор, имена аргументов (dt) и значения в pre — как их форматирует карточка', () => {
    open(REAL_STEPS, 12);
    render(<StepInspector />);
    fireEvent.click(tab('Вызовы'));
    const regions = within(panel()).getAllByRole('region', { name: 'Вызов инструмента' });
    realStep(12).tool_calls.forEach((call, i) => {
      expect(regions[i].textContent).toContain(call.call_id);
      const entries = Object.entries(call.arguments);
      if (entries.length === 0) return;
      expect(Array.from(regions[i].querySelectorAll('dt')).map((d) => d.textContent)).toEqual(entries.map(([k]) => k));
      expect(Array.from(regions[i].querySelectorAll('dd pre')).map((d) => d.textContent)).toEqual(entries.map(([, v]) => formatArgument(v)));
    });
  });
  it('G15: вызов без аргументов — «Без аргументов»', () => {
    open([synth({ tool_calls: [{ call_id: 'x1', tool_name: 'noop', arguments: {} }] })], 0);
    render(<StepInspector />);
    fireEvent.click(tab('Вызовы'));
    expect(within(panel()).getByText('Без аргументов')).toBeTruthy();
    expect(panel().querySelector('dl')).toBeNull();
  });
  it('G16: нет вызовов — «Вызовов нет»', () => {
    open(REAL_STEPS, 0);
    render(<StepInspector />);
    fireEvent.click(tab('Вызовы'));
    expect(within(panel()).getByText('Вызовов нет')).toBeTruthy();
    expect(within(panel()).queryAllByRole('region')).toHaveLength(0);
  });
  it('G17: два вызова одного инструмента с одним call_id не ломают список (оба показаны, React не жалуется на одинаковые ключи)', () => {
    const c = { call_id: 'same', tool_name: 'view_file', arguments: { Path: 'a' } };
    const err = vi.spyOn(console, 'error').mockImplementation(() => {});
    open([synth({ tool_calls: [c, { ...c, arguments: { Path: 'b' } }] })], 0);
    render(<StepInspector />);
    fireEvent.click(tab('Вызовы'));
    expect(within(panel()).getAllByRole('region', { name: 'Вызов инструмента' })).toHaveLength(2);
    expect(err).not.toHaveBeenCalled();
    err.mockRestore();
  });
});

describe('вкладка «Результат»', () => {
  it('G18: реальный шаг 23 (run_command, код выхода 1): имя, статус, «Код выхода: 1» и вывод', () => {
    open(REAL_STEPS, 23);
    render(<StepInspector />);
    fireEvent.click(tab('Результат'));
    const r = within(panel()).getByRole('region', { name: 'Результат вызова' });
    expect(r.querySelector('h4')?.textContent).toBe('run_command');
    expect(r.textContent).toContain('Код выхода: 1');
    expect(r.textContent).toContain('Статус результата:');
    expect(within(r).getByLabelText('Вывод').textContent).toBe(stripAnsi(realStep(23).tool_result!.text));
  });
  it('G19: длинный реальный результат (шаг 2, 11 тыс. символов) показан целиком — без обрезки до 300, как в карточке', () => {
    open(REAL_STEPS, 2);
    render(<StepInspector />);
    fireEvent.click(tab('Результат'));
    expect(within(panel()).getByLabelText('Вывод').textContent).toBe(stripAnsi(realStep(2).tool_result!.text));
    expect(within(panel()).queryByText(/Показано/)).toBeNull();
  });
  it('G20: управляющие коды ANSI убираются: в тексте нет ESC, текст равен stripAnsi', () => {
    const text = `${ESC}[31mошибка${ESC}[0m\nok ${ESC}[1;32mдальше${ESC}[0m`;
    open([synth({ tool_result: result({ text }) as never })], 0);
    render(<StepInspector />);
    fireEvent.click(tab('Результат'));
    const out = within(panel()).getByLabelText('Вывод').textContent ?? '';
    expect(out).not.toContain(ESC);
    expect(out).toBe('ошибка\nok дальше');
  });
  it('G21: предел показа: ровно RESULT_VIEW_LIMIT символов — без пометки; на один больше — обрезка и «Показано N из M символов»', () => {
    expect(RESULT_VIEW_LIMIT).toBe(100000);
    open([synth({ tool_result: result({ text: 'x'.repeat(100000) }) as never })], 0);
    const { unmount } = render(<StepInspector />);
    fireEvent.click(tab('Результат'));
    expect(within(panel()).getByLabelText('Вывод').textContent).toHaveLength(100000);
    expect(within(panel()).queryByText(/Показано/)).toBeNull();
    unmount();
    cleanup();
    open([synth({ tool_result: result({ text: 'y'.repeat(150000) }) as never })], 0);
    render(<StepInspector />);
    fireEvent.click(tab('Результат'));
    expect(within(panel()).getByLabelText('Вывод').textContent).toBe('y'.repeat(100000));
    expect(within(panel()).getByText('Показано 100000 из 150000 символов')).toBeTruthy();
  });
  it('G22: предел считается по тексту без кодов ANSI (коды не «съедают» лимит)', () => {
    const text = `${ESC}[31m${'z'.repeat(100000)}${ESC}[0m`;
    open([synth({ tool_result: result({ text }) as never })], 0);
    render(<StepInspector />);
    fireEvent.click(tab('Результат'));
    expect(within(panel()).getByLabelText('Вывод').textContent).toHaveLength(100000);
    expect(within(panel()).queryByText(/Показано/)).toBeNull();
  });
  it('G23: диапазон прочитанных строк: «Прочитано строк: 1..24 из 24»', () => {
    open([synth({ tool_result: result({ file_range: { start_line: 1, end_line: 24, total_lines: 24 } }) as never })], 0);
    render(<StepInspector />);
    fireEvent.click(tab('Результат'));
    expect(within(panel()).getByText('Прочитано строк: 1..24 из 24')).toBeTruthy();
  });
  it('G24: без кода выхода и диапазона этих строк нет; пустой вывод — «Вывод пуст», блока pre нет', () => {
    open([synth({ tool_result: result({ text: '' }) as never })], 0);
    render(<StepInspector />);
    fireEvent.click(tab('Результат'));
    expect(within(panel()).queryByText(/Код выхода/)).toBeNull();
    expect(within(panel()).queryByText(/Прочитано строк/)).toBeNull();
    expect(within(panel()).getByText('Вывод пуст')).toBeTruthy();
    expect(panel().querySelector('pre')).toBeNull();
  });
  it('G25: нет результата — «Результата нет»', () => {
    open(REAL_STEPS, 0);
    render(<StepInspector />);
    fireEvent.click(tab('Результат'));
    expect(within(panel()).getByText('Результата нет')).toBeTruthy();
  });
  it('G26: код выхода 0 показывается (0 не считается «нет кода»)', () => {
    open([synth({ tool_result: result({ exit_code: 0 }) as never })], 0);
    render(<StepInspector />);
    fireEvent.click(tab('Результат'));
    expect(within(panel()).getByText('Код выхода: 0')).toBeTruthy();
  });
});

describe('вкладки: поведение', () => {
  it('G27: клавиши: → и ← переключают вкладку и переводят на неё фокус; по кругу', () => {
    open(REAL_STEPS, 1);
    render(<StepInspector />);
    fireEvent.keyDown(tab('Обзор'), { key: 'ArrowRight' });
    expect(tab('Размышления').getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(tab('Размышления'));
    fireEvent.keyDown(tab('Размышления'), { key: 'ArrowLeft' });
    fireEvent.keyDown(tab('Обзор'), { key: 'ArrowLeft' });
    expect(tab('Результат').getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(tab('Результат'));
    fireEvent.keyDown(tab('Результат'), { key: 'ArrowRight' });
    expect(tab('Обзор').getAttribute('aria-selected')).toBe('true');
  });
  it('G28: Home — первая вкладка, End — последняя', () => {
    open(REAL_STEPS, 1);
    render(<StepInspector />);
    fireEvent.keyDown(tab('Обзор'), { key: 'End' });
    expect(tab('Результат').getAttribute('aria-selected')).toBe('true');
    fireEvent.keyDown(tab('Результат'), { key: 'Home' });
    expect(tab('Обзор').getAttribute('aria-selected')).toBe('true');
  });
  it('G29: стрелки и Home/End отменяют действие по умолчанию, прочие клавиши — нет и вкладку не меняют', () => {
    open(REAL_STEPS, 1);
    render(<StepInspector />);
    expect(fireEvent.keyDown(tab('Обзор'), { key: 'ArrowRight' })).toBe(false);
    expect(fireEvent.keyDown(tab('Размышления'), { key: 'Home' })).toBe(false);
    expect(fireEvent.keyDown(tab('Обзор'), { key: 'a' })).toBe(true);
    expect(fireEvent.keyDown(tab('Обзор'), { key: 'ArrowDown' })).toBe(true);
    expect(tab('Обзор').getAttribute('aria-selected')).toBe('true');
  });
  it('G30: выбранная вкладка сохраняется при переходе на другой шаг, содержимое — нового шага', () => {
    open(REAL_STEPS, 1);
    render(<StepInspector />);
    fireEvent.click(tab('Размышления'));
    act(() => useSessionStore.getState().selectStep(12));
    expect(tab('Размышления').getAttribute('aria-selected')).toBe('true');
    expect(within(panel()).getByLabelText('Размышления модели').textContent).toBe(realStep(12).thoughts);
  });
  it('G31: вкладка сохраняется и после снятия выбора и нового выбора', () => {
    open(REAL_STEPS, 1);
    render(<StepInspector />);
    fireEvent.click(tab('Вызовы'));
    act(() => useSessionStore.getState().selectStep(null));
    expect(screen.queryByRole('tablist')).toBeNull();
    act(() => useSessionStore.getState().selectStep(12));
    expect(tab('Вызовы').getAttribute('aria-selected')).toBe('true');
  });
  it('G32: повторный клик по активной вкладке ничего не ломает', () => {
    open(REAL_STEPS, 1);
    render(<StepInspector />);
    fireEvent.click(tab('Обзор'));
    fireEvent.click(tab('Обзор'));
    expect(tab('Обзор').getAttribute('aria-selected')).toBe('true');
    expect(screen.getAllByRole('tabpanel')).toHaveLength(1);
  });
  it('G33: вкладки не меняют стор', () => {
    open(REAL_STEPS, 1);
    render(<StepInspector />);
    const before = useSessionStore.getState();
    fireEvent.click(tab('Результат'));
    fireEvent.keyDown(tab('Результат'), { key: 'ArrowRight' });
    expect(useSessionStore.getState()).toBe(before);
  });
});
