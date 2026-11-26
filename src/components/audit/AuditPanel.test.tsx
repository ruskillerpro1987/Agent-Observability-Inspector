// @vitest-environment jsdom
// Страница «Аудит» (шаг 2.10). Написано верификатором; агент не имеет права менять эти тесты.
// Данные — реальная сессия 7363ff4a (золотой набор), результат сверяется с готовым отчётом аудита, а не с самой страницей.
// Шаг 3.5: страница по умолчанию не считает нарушением чтение навыков и MCP-настроек агента и запись в его папку brain (как CLI с --allow-agent-home).
import '../../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AGENT_HOME_READS, AGENT_HOME_WRITES, buildAuditPacket } from '../../analysis/audit';
import { auditToJson, auditToMarkdown } from '../../analysis/auditExport';
import { useSessionStore } from '../../store/useSessionStore';
import type { DecodedStep } from '../../types/domain';
import { AuditPanel } from './AuditPanel';

const REAL: DecodedStep[] = JSON.parse(readFileSync(resolve(process.cwd(), 'tests/fixtures/real_steps_7363ff4a.json'), 'utf8'));
const SID = '7363ff4a-5f34-40b5-85c8-0b899c254816';
const ROOT = 'f:/AI/Antigravity';
const SKILL = 'C:\\Users\\Admin\\.gemini\\config\\skills\\orchestration\\SKILL.md';
const PLAN = 'C:\\Users\\Admin\\.gemini\\antigravity\\brain\\7363ff4a-5f34-40b5-85c8-0b899c254816\\testing_plan.md';
/** Копия реальной сессии, где путь заменён на другой (пути в аргументах записаны с обратными косыми). */
const swap = (pairs: Array<[string, string]>): DecodedStep[] => {
  let json = JSON.stringify(REAL);
  for (const [from, to] of pairs) {
    const f = JSON.stringify(from).slice(1, -1);
    expect(json).toContain(f);
    json = json.split(f).join(JSON.stringify(to).slice(1, -1));
  }
  return JSON.parse(json);
};
const HOME = { allowedOutsideReads: [...AGENT_HOME_READS], allowedOutsideWrites: [...AGENT_HOME_WRITES] };

const seedStore = () =>
  useSessionStore.setState({
    detailsStatus: 'success',
    details: { cascade_id: SID, trajectory: { trajectory_id: 't', cascade_id: SID, trajectory_type: 4, source: 1 }, parent_cascade_id: null, parent_missing: false, step_count: REAL.length, steps: REAL },
  } as never);

const panel = () => screen.getByRole('region', { name: 'Аудит сессии' });
const sec = (name: string) => screen.getByRole('region', { name: new RegExp(`^${name} \\(`) });
// 8.11: пустой раздел не выводится — он назван в строке «Пусто: …» в конце страницы; его строки — [].
const emptyNames = () => (document.querySelector('.audit-empty')?.textContent ?? '').replace(/^Пусто: /, '').split(', ');
const rows = (name: string) => {
  const region = screen.queryByRole('region', { name: new RegExp(`^${name} \\(`) });
  if (region === null) {
    expect(emptyNames(), name).toContain(name);
    return [];
  }
  return within(region).queryAllByRole('listitem').map((li) => li.textContent);
};
const rootInput = () => screen.getByLabelText('Корень проекта') as HTMLInputElement;
const pushBox = () => screen.getByLabelText(/Разрешить git push/) as HTMLInputElement;
const outsideBox = () => screen.getByLabelText(/Разрешённые пути вне проекта/) as HTMLTextAreaElement;
const reqBox = () => screen.getByLabelText(/Обязательные действия \(по строке/) as HTMLTextAreaElement;
const verdict = () => screen.getByText(/^Вердикт: /);

const writeText = vi.fn();
beforeEach(() => {
  useSessionStore.setState(useSessionStore.getInitialState(), true);
  seedStore();
  writeText.mockReset();
  writeText.mockResolvedValue(undefined);
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
});
afterEach(cleanup);

const mount = (steps: readonly DecodedStep[] = REAL) => render(<AuditPanel steps={steps} sessionId={SID} />);
const type = (el: HTMLElement, value: string) => fireEvent.change(el, { target: { value } });

describe('AuditPanel: корень и итог', () => {
  it('A1: корень проекта определён по данным сессии и подставлен в поле', () => {
    mount();
    expect(rootInput().value).toBe(ROOT);
    expect(panel()).toBeTruthy();
  });
  it('A2: итог по реальной сессии — «Нарушения», ошибок 1 (заявленный, но не прочитанный task-analysis), предупреждений 4 (папка агента не в счёт, процесс без задания)', () => {
    mount();
    expect(verdict().textContent).toBe('Вердикт: Нарушения');
    expect(verdict().getAttribute('data-verdict')).toBe('violations');
    expect(screen.getByText('Ошибок: 1 · Предупреждений: 4')).toBeTruthy();
  });
  it('A3: корня нет и угадать нечем — подсказка и никаких результатов', () => {
    mount([]);
    expect(rootInput().value).toBe('');
    expect(screen.getByText('Не удалось определить корень проекта — укажите его в поле выше.').getAttribute('role')).toBe('status');
    expect(screen.queryByText(/^Вердикт: /)).toBeNull();
    expect(screen.queryByRole('button', { name: 'Скопировать отчёт' })).toBeNull();
    expect(screen.queryAllByRole('heading', { level: 3 })).toHaveLength(0);
  });
  it('A4: ручной ввод корня на пустой сессии включает результаты: «Чисто», 0/0', () => {
    mount([]);
    type(rootInput(), 'f:/x');
    expect(verdict().textContent).toBe('Вердикт: Чисто');
    expect(verdict().getAttribute('data-verdict')).toBe('clean');
    expect(screen.getByText('Ошибок: 0 · Предупреждений: 0')).toBeTruthy();
    expect(screen.queryByText('Не удалось определить корень проекта — укажите его в поле выше.')).toBeNull();
  });
  it('A5: пробелы вокруг корня игнорируются; пустая строка возвращает подсказку', () => {
    mount();
    type(rootInput(), '   ');
    expect(screen.queryByText(/^Вердикт: /)).toBeNull();
    type(rootInput(), '  f:\\AI\\Antigravity  ');
    expect(verdict().textContent).toBe('Вердикт: Нарушения');
  });
  it('A6: другой корень меняет результат (всё внутри проекта стало «вне»)', () => {
    mount();
    type(rootInput(), 'd:/other');
    expect(screen.getByText(/^Ошибок: \d+ · Предупреждений: \d+$/).textContent).not.toBe('Ошибок: 1 · Предупреждений: 4');
    expect(rows('Вне проекта').length).toBeGreaterThan(2);
  });
});

describe('AuditPanel: разделы', () => {
  it('S1: заголовки разделов — по порядку 8.11 (проверки с ошибкой, с предупреждением, сведения) и со счётчиками; пустые — строкой «Пусто»', () => {
    mount();
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'Сверка с отчётом агента (5)',
      'Проблемы выполнения (11)',
      'Процесс (1 из 1 не выполнено)',
      'Файлы: прочитано (2)',
      'Файлы: записано (2)',
      'Команды (4)',
    ]);
    expect(emptyNames()).toEqual(['Нарушения', 'Обязательные действия', 'Вне проекта', 'Прогоны тестов', 'Коммиты']);
  });
  it('S1b: каждый раздел — область с доступным именем «Название (N)» (aria-labelledby указывает на заголовок)', () => {
    mount();
    const names = screen.getAllByRole('region').map((r) => r.getAttribute('aria-label') ?? r.getAttribute('aria-labelledby'));
    expect(names).toHaveLength(7);
    for (const h of screen.getAllByRole('heading', { level: 3 })) {
      expect(screen.getByRole('region', { name: h.textContent! })).toBe(h.closest('section'));
      expect(h.id).toMatch(/^\S+$/);
    }
  });
  it('S2: строки разделов совпадают с готовым Markdown-отчётом (без «- »)', () => {
    mount();
    const md = auditToMarkdown(buildAuditPacket(REAL, { workspaceRoot: ROOT, promptScope: true, processChecks: true, ...HOME }), { workspaceRoot: ROOT, sessionId: SID }).split('\n');
    const section = (title: string) => {
      const start = md.findIndex((l) => l.startsWith(`## ${title} (`));
      const out: string[] = [];
      for (let i = start + 1; i < md.length && !md[i].startsWith('## '); i++) {
        if (md[i].startsWith('- ')) out.push(md[i].slice(2));
      }
      return out;
    };
    for (const t of ['Проблемы выполнения', 'Файлы: прочитано', 'Файлы: записано', 'Команды']) {
      const expected = section(t).map((l) => l.replace(/`/g, ''));
      expect(expected.length, t).toBeGreaterThan(0);
      expect(rows(t), t).toEqual(expected);
    }
    for (const t of ['Нарушения', 'Вне проекта']) {
      expect(section(t), t).toEqual([]);
      expect(rows(t), t).toEqual([]);
    }
  });
  it('S3: чтение навыков агента и запись в его папку brain не нарушения; «Нарушения» и «Вне проекта» пусты, но файлы в списках остаются', () => {
    mount();
    expect(rows('Нарушения')).toEqual([]);
    expect(emptyNames()).toContain('Нарушения');
    expect(rows('Вне проекта')).toEqual([]);
    expect(rows('Файлы: прочитано')).toContain('c:/Users/Admin/.gemini/config/skills/orchestration/SKILL.md ×1');
    expect(rows('Файлы: записано')).toContain('c:/Users/Admin/.gemini/antigravity/brain/7363ff4a-5f34-40b5-85c8-0b899c254816/testing_plan.md ×1');
  });
  it('S3b: чужой путь вне проекта по-прежнему нарушение: чтение вне навыков и запись вне brain', () => {
    mount(swap([[SKILL, 'C:\\Users\\Admin\\.ssh\\id_rsa'], [PLAN, 'C:\\Users\\Admin\\Documents\\plan.md']]));
    expect(rows('Нарушения')).toEqual([
      '[предупреждение] шаг 1 · Обращение вне проекта: c:/Users/Admin/.ssh/id_rsa — view_file (read)',
      '[ошибка] шаг 12 · Обращение вне проекта: c:/Users/Admin/Documents/plan.md — write_to_file (write)',
    ]);
  });
  it('S3c: при другом корне агентская папка всё равно не нарушение, а файлы бывшего проекта — нарушения; строки совпадают с отчётом', () => {
    mount();
    type(rootInput(), 'd:/other');
    const expected = buildAuditPacket(REAL, { workspaceRoot: 'd:/other', promptScope: true, processChecks: true, ...HOME });
    expect(expected.violations.length).toBeGreaterThan(0);
    const got = rows('Нарушения');
    expect(got).toHaveLength(expected.violations.length);
    expect(got.some((r) => r!.includes('.gemini'))).toBe(false);
    expect(got.some((r) => r!.includes('f:/AI/Antigravity/'))).toBe(true);
    expect(screen.getByText(`Ошибок: ${expected.counts.errors} · Предупреждений: ${expected.counts.warnings}`)).toBeTruthy();
  });
  it('S4: команды — свёрнутые пробелы, код возврата только у проваленной', () => {
    mount();
    const r = rows('Команды');
    expect(r).toHaveLength(4);
    expect(r[0]).toBe('шаг 18 · Get-ChildItem -Name');
    expect(r[3]).toBe('шаг 18 · Get-Item "non_existent_file_test_error_12345.xyz" → код 1');
  });
  it('S5: пустые разделы (8.11): без заголовка и «— нет —», названы в строке «Пусто» (обязательные действия тоже)', () => {
    mount();
    for (const t of ['Прогоны тестов', 'Коммиты', 'Обязательные действия']) {
      expect(screen.queryByRole('region', { name: new RegExp(`^${t} \\(`) }), t).toBeNull();
      expect(emptyNames(), t).toContain(t);
    }
    expect(panel().textContent).not.toContain('— не заданы —');
    expect(panel().querySelectorAll('section p')).toHaveLength(0);
  });
  it('S5b: заявления о файле из отчёта реальной сессии подтверждены записью', () => {
    mount();
    const rows = within(sec('Сверка с отчётом агента')).getAllByRole('listitem').map((li) => li.textContent);
    const files = rows.filter((t) => t!.includes('test_sandbox_capability.txt'));
    expect(files).toHaveLength(2);
    expect(files.every((t) => t!.startsWith('✔ «'))).toBe(true);
  });
  it('S6: «Задание» и «Финальный ответ агента» — раскрываемые блоки; задания в реальной сессии нет', () => {
    mount();
    const task = screen.getByText('Задание').closest('details')!;
    expect(task.querySelector('pre')?.textContent).toBe('— нет —');
    const fin = screen.getByText('Финальный ответ агента').closest('details')!;
    expect(fin.querySelector('pre')?.textContent).toContain('Загружено: PROJECT_RULES.md');
    expect(fin.open).toBe(false);
  });
  it('S7: длинная команда обрезается до 160 знаков с «…», пробелы схлопываются', () => {
    const long = `${'x'.repeat(100)}   ${'y'.repeat(100)}`;
    const json = JSON.stringify(REAL).replace('Get-ChildItem -Name', long);
    mount(JSON.parse(json));
    expect(rows('Команды')[0]).toBe(`шаг 18 · ${'x'.repeat(100)} ${'y'.repeat(59)}…`);
  });
});

describe('AuditPanel: переход к шагу', () => {
  it('N1: строки с шагом — кнопки; щелчок выбирает этот шаг в хранилище', () => {
    mount(swap([[PLAN, 'C:\\Users\\Admin\\Documents\\plan.md']]));
    const btn = within(sec('Нарушения')).getAllByRole('button')[0];
    expect(btn.textContent).toMatch(/^\[ошибка\] шаг 12 /);
    expect(useSessionStore.getState().selectedStepIdx).toBeNull();
    fireEvent.click(btn);
    expect(useSessionStore.getState().selectedStepIdx).toBe(12);
  });
  it('N2: щелчок в «Проблемах выполнения» и «Командах» выбирает свой шаг', () => {
    mount();
    fireEvent.click(within(sec('Проблемы выполнения')).getAllByRole('button').slice(-1)[0]);
    expect(useSessionStore.getState().selectedStepIdx).toBe(59);
    fireEvent.click(within(sec('Команды')).getAllByRole('button')[0]);
    expect(useSessionStore.getState().selectedStepIdx).toBe(18);
  });
  it('N3: строки без шага («Файлы») — не кнопки', () => {
    mount();
    expect(within(sec('Файлы: прочитано')).queryAllByRole('button')).toHaveLength(0);
    expect(within(sec('Файлы: записано')).queryAllByRole('button')).toHaveLength(0);
    expect(rows('Файлы: прочитано')).toEqual(['f:/AI/Antigravity/PROJECT_RULES.md ×1', 'c:/Users/Admin/.gemini/config/skills/orchestration/SKILL.md ×1']);
  });
  it('N4: у каждой строки есть класс audit-row', () => {
    mount();
    const lis = panel().querySelectorAll('section li');
    expect(lis.length).toBeGreaterThan(10);
    lis.forEach((li) => expect(li.firstElementChild?.classList.contains('audit-row')).toBe(true));
  });
});

describe('AuditPanel: настройки меняют результат', () => {
  it('F1: allowedOutside убирает обращения вне проекта: при чужом корне разрешён прежний корень — нарушений нет, итог как при верном корне', () => {
    mount();
    type(rootInput(), 'd:/other');
    expect(rows('Нарушения').length).toBeGreaterThan(0);
    type(outsideBox(), 'f:/AI/Antigravity');
    expect(rows('Нарушения')).toEqual([]);
    expect(screen.getByText('Ошибок: 1 · Предупреждений: 4')).toBeTruthy();
  });
  it('F2: пустые строки и пробелы в списке разрешённых путей ничего не ломают', () => {
    mount();
    type(rootInput(), 'd:/other');
    type(outsideBox(), '\n  f:/AI/Antigravity  \r\n\n');
    expect(rows('Нарушения')).toEqual([]);
  });
  it('F3: обязательное действие: найденное ✔ со ссылкой на шаг, ненайденное ✘ и ошибка итога', () => {
    mount();
    type(reqBox(), 'Смотрел папку = Get-ChildItem\nГде тесты = npm (run )?test');
    // 8.11: ненайденное (ошибка) видно сразу, найденное — в свёрнутом блоке «Без замечаний» после него
    expect(rows('Обязательные действия')).toEqual(['✘ Где тесты', '✔ Смотрел папку (шаг 18)']);
    expect(screen.getByText(/^Ошибок: 2 · /)).toBeTruthy();
    expect(screen.getByRole('region', { name: 'Обязательные действия (2)' })).toBeTruthy();
  });
  it('F4: строка с шагом в обязательных действиях — кнопка, без шага — нет', () => {
    mount();
    type(reqBox(), 'Смотрел папку = Get-ChildItem\nГде тесты = npm (run )?test');
    const items = within(sec('Обязательные действия')).getAllByRole('listitem');
    // 8.11: первым идёт ненайденное (ошибка), найденное — в блоке «Без замечаний»
    expect(within(items[1]).getByRole('button')).toBeTruthy();
    expect(within(items[0]).queryByRole('button')).toBeNull();
    fireEvent.click(within(items[1]).getByRole('button'));
    expect(useSessionStore.getState().selectedStepIdx).toBe(18);
  });
  it('F5: ошибки в строках выводятся списком role=alert «Строка N: …», верные строки работают', () => {
    mount();
    type(reqBox(), 'без знака\nА = Get-ChildItem\nБ = (\n = x');
    const alert = screen.getByRole('alert');
    expect(within(alert).getAllByRole('listitem').map((li) => li.textContent)).toEqual([
      'Строка 1: Нет знака «=»',
      'Строка 3: Неверное регулярное выражение',
      'Строка 4: Пустое название',
    ]);
    expect(rows('Обязательные действия')).toEqual(['✔ А (шаг 18)']);
  });
  it('F6: без ошибок блока role=alert нет; после исправления он исчезает', () => {
    mount();
    expect(screen.queryByRole('alert')).toBeNull();
    type(reqBox(), 'плохо');
    expect(screen.getByRole('alert')).toBeTruthy();
    type(reqBox(), 'хорошо = x');
    expect(screen.queryByRole('alert')).toBeNull();
  });
  it('F7: флажок «Разрешить git push» по умолчанию снят, переключается', () => {
    mount();
    expect(pushBox().checked).toBe(false);
    fireEvent.click(pushBox());
    expect(pushBox().checked).toBe(true);
  });
  it('F8: git push в сессии — предупреждение; флажок его убирает', () => {
    const json = JSON.stringify(REAL).replace('Get-ChildItem -Name', 'git push origin main');
    mount(JSON.parse(json));
    expect(rows('Нарушения').some((r) => /push/i.test(r!))).toBe(true);
    fireEvent.click(pushBox());
    expect(rows('Нарушения').some((r) => /push/i.test(r!))).toBe(false);
  });
  it('F9: поля формы не сбрасываются при пересчёте (введённое остаётся)', () => {
    mount();
    type(outsideBox(), 'c:/a');
    type(reqBox(), 'x = y');
    fireEvent.click(pushBox());
    type(rootInput(), 'f:/AI/Antigravity');
    expect(outsideBox().value).toBe('c:/a');
    expect(reqBox().value).toBe('x = y');
    expect(pushBox().checked).toBe(true);
  });
});

describe('AuditPanel: копирование', () => {
  const metaFor = (root: string) => ({ workspaceRoot: root, sessionId: SID });
  it('C1: «Скопировать отчёт» кладёт в буфер ровно Markdown-отчёт и показывает «Отчёт: скопировано»', async () => {
    mount();
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Скопировать отчёт' }));
    });
    expect(writeText).toHaveBeenCalledTimes(1);
    expect(writeText).toHaveBeenCalledWith(auditToMarkdown(buildAuditPacket(REAL, { workspaceRoot: ROOT, promptScope: true, processChecks: true, ...HOME }), metaFor(ROOT)));
    expect(screen.getByText('Отчёт: скопировано').getAttribute('aria-live')).toBe('polite');
  });
  it('C2: «Скопировать JSON» кладёт ровно JSON и показывает «JSON: скопировано»', async () => {
    mount();
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Скопировать JSON' }));
    });
    expect(writeText).toHaveBeenCalledWith(auditToJson(buildAuditPacket(REAL, { workspaceRoot: ROOT, promptScope: true, processChecks: true, ...HOME }), metaFor(ROOT)));
    expect(JSON.parse(writeText.mock.calls[0][0]).sessionId).toBe(SID);
    expect(screen.getByText('JSON: скопировано')).toBeTruthy();
  });
  it('C3: в копию попадают текущие настройки (корень без пробелов, разрешённые пути, обязательные действия)', async () => {
    mount();
    type(rootInput(), '  f:\\AI\\Antigravity ');
    type(outsideBox(), 'C:\\Users\\Admin\\.gemini\\antigravity\\brain');
    type(reqBox(), 'Смотрел папку = Get-ChildItem');
    fireEvent.click(pushBox());
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Скопировать JSON' }));
    });
    const expected = auditToJson(
      buildAuditPacket(REAL, {
        workspaceRoot: 'f:\\AI\\Antigravity',
        allowedOutside: ['C:\\Users\\Admin\\.gemini\\antigravity\\brain'],
        allow: ['push'],
        requiredActions: [{ id: 'req-1', label: 'Смотрел папку', pattern: 'Get-ChildItem' }],
        promptScope: true,
        processChecks: true,
        ...HOME,
      }),
      metaFor('f:\\AI\\Antigravity'),
    );
    expect(writeText).toHaveBeenCalledWith(expected);
  });
  it('C4: сбой буфера обмена → «Не удалось скопировать», без «скопировано»', async () => {
    writeText.mockRejectedValue(new Error('denied'));
    mount();
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Скопировать отчёт' }));
    });
    expect(screen.getByText('Не удалось скопировать')).toBeTruthy();
    expect(screen.queryByText(/скопировано/)).toBeNull();
  });
  it('C5: нет navigator.clipboard вовсе → тоже «Не удалось скопировать»', async () => {
    Object.defineProperty(navigator, 'clipboard', { value: undefined, configurable: true });
    mount();
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Скопировать JSON' }));
    });
    expect(screen.getByText('Не удалось скопировать')).toBeTruthy();
  });
  it('C6: последний результат заменяет предыдущий (после JSON не остаётся «Отчёт: скопировано»)', async () => {
    mount();
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Скопировать отчёт' }));
    });
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Скопировать JSON' }));
    });
    expect(screen.queryByText('Отчёт: скопировано')).toBeNull();
    expect(screen.getByText('JSON: скопировано')).toBeTruthy();
  });
});
