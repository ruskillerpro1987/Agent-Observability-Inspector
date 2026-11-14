// @vitest-environment jsdom
// Компактная карточка шага в ленте (шаг 2.4-B1). Написаны верификатором; агент не имеет права их менять.
// Карточка одной фиксированной высоты: подробности шага показывает инспектор, а не лента.
import '../../../tests/_guard.mjs';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { makeSteps, realStep } from '../../../tests/_stream_helpers';
import type { DecodedStep } from '../../types/domain';
import { ROW_GAP, ROW_HEIGHT, ROW_STRIDE, StepRow, summaryOf } from './StepRow';

afterEach(cleanup);
const base = (over: Partial<DecodedStep> = {}): DecodedStep => ({ ...makeSteps(1)[0], final_response: null, ...over });
const call = (tool_name: string) => ({ call_id: 'c', tool_name, arguments: {} });
const row = (step: DecodedStep, selected = false, onSelect: (i: number) => void = () => {}) => {
  render(<StepRow step={step} selected={selected} onSelect={onSelect} />);
  return screen.getByRole('article', { name: `Шаг ${step.idx}` });
};

describe('StepRow: размеры', () => {
  it('R1: константы: высота 28, зазор 2, шаг ленты 30', () => {
    expect(ROW_HEIGHT).toBe(28);
    expect(ROW_GAP).toBe(2);
    expect(ROW_STRIDE).toBe(30);
  });
  it('R2: высота карточки задана жёстко (ROW_HEIGHT px), с учётом рамки, лишнее скрыто — высота не зависит от содержимого', () => {
    const a = row(base({ idx: 3, final_response: 'x\n'.repeat(500) }));
    expect(a.style.height).toBe(`${ROW_HEIGHT}px`);
    expect(a.style.boxSizing).toBe('border-box');
    expect(a.style.overflow).toBe('hidden');
  });
  it('R3: в карточке нет блоков <pre>, заголовков и областей (всё это — в инспекторе)', () => {
    const a = row(realStep(1));
    expect(a.querySelectorAll('pre, h1, h2, h3, h4, dl, [role="region"]').length).toBe(0);
  });
});

describe('StepRow: содержимое', () => {
  it('R4: строка показывает idx шага и сокращённый тип без «Статус:»', () => {
    const a = row(base({ idx: 102, step_type: 'UserPrompt', status: 3 }));
    expect(a.querySelector('.step-row__idx')?.textContent).toBe('102');
    expect(a.querySelector('.step-row__type')?.textContent).toBe('Задание');
    expect(a.textContent).not.toContain('Статус:');
  });
  it('R5: у карточки роль article и имя «Шаг N»', () => {
    expect(row(base({ idx: 7 })).getAttribute('aria-label')).toBe('Шаг 7');
  });
  it('R6: краткая строка есть отдельным элементом с классом step-row__summary', () => {
    const a = row(base({ final_response: 'ответ' }));
    expect(a.querySelector('.step-row__summary')?.textContent).toBe('ответ');
  });
});

describe('summaryOf: краткая строка', () => {
  it('R7: промпт пользователя — его первая непустая строка без пробелов по краям', () => {
    expect(summaryOf(base({ user_prompt: '\n  \n  привет  \nвторая' }))).toBe('привет');
  });
  it('R8: ответ модели — первая непустая строка', () => {
    expect(summaryOf(base({ final_response: 'a\nb' }))).toBe('a');
    expect(summaryOf(base({ final_response: '\r\nстрока\r\nдругая' }))).toBe('строка');
  });
  it('R9: вызовы инструментов — имена через запятую с пробелом, в порядке вызовов', () => {
    expect(summaryOf(base({ tool_calls: [call('view_file'), call('run_command'), call('view_file')] }))).toBe(
      'view_file, run_command, view_file',
    );
  });
  it('R10: результат инструмента — имя инструмента', () => {
    expect(summaryOf(base({ tool_result: { call_id: 'c', tool_name: 'list_dir', status: 3, text: 'много', exit_code: null, file_range: null } }))).toBe('list_dir');
  });
  it('R11: приоритет: промпт, затем ответ, затем вызовы, затем результат', () => {
    const r = { call_id: 'c', tool_name: 'RES', status: 3, text: '', exit_code: null, file_range: null };
    const s = base({ user_prompt: 'P', final_response: 'F', tool_calls: [call('T')], tool_result: r });
    expect(summaryOf(s)).toBe('P');
    expect(summaryOf({ ...s, user_prompt: null })).toBe('F');
    expect(summaryOf({ ...s, user_prompt: null, final_response: null })).toBe('T');
    expect(summaryOf({ ...s, user_prompt: null, final_response: null, tool_calls: [] })).toBe('RES');
  });
  it('R12: пустой шаг — пустая строка; пустые и пробельные строки пропускаются, а не показываются как «null»', () => {
    expect(summaryOf(base())).toBe('');
    expect(summaryOf(base({ user_prompt: '' }))).toBe('');
    expect(summaryOf(base({ user_prompt: '   \n  ' }))).toBe('');
  });
  it('R12b: в реальных данных промпт и ответ — пустые строки "", а не null: тогда берётся следующий непустой источник', () => {
    expect(summaryOf(base({ user_prompt: '', final_response: 'F' }))).toBe('F');
    expect(summaryOf(base({ user_prompt: '', final_response: '', tool_calls: [call('T')] }))).toBe('T');
    expect(summaryOf(base({ user_prompt: ' \n', final_response: '\n\n', tool_calls: [], tool_result: { call_id: 'c', tool_name: 'RES', status: 3, text: '', exit_code: null, file_range: null } }))).toBe('RES');
  });
  it('R13: длинная строка обрезается: 200 символов остаются как есть, 201 → 200 символов и «…»', () => {
    expect(summaryOf(base({ final_response: 'x'.repeat(200) }))).toBe('x'.repeat(200));
    expect(summaryOf(base({ final_response: 'x'.repeat(201) }))).toBe(`${'x'.repeat(200)}…`);
    expect(summaryOf(base({ final_response: 'x'.repeat(5000) })).length).toBe(201);
  });
  it('R14: реальные шаги 7363ff4a: вызовы видны с целями, ответ — по первой строке, результат без индекса — по имени инструмента', () => {
    expect(summaryOf(realStep(1))).toBe('view_file Antigravity/PROJECT_RULES.md, view_file orchestration/SKILL.md');
    expect(summaryOf(realStep(12))).toBe(
      'write_to_file 7363ff4a-5f34-40b5-85c8-0b899c254816/testing_plan.md, write_to_file Antigravity/test_sandbox_capability.txt, read_url_content https://example.com, search_web Google DeepMind Antigravity …',
    );
    expect(summaryOf(realStep(2))).toBe('view_file');
    expect(summaryOf(realStep(47)).startsWith('Загружено: PROJECT_RULES.md')).toBe(true);
  });
  it('R15: summaryOf не меняет шаг', () => {
    const s = Object.freeze(base({ final_response: 'a\nb', tool_calls: Object.freeze([call('t')]) as never })) as DecodedStep;
    expect(() => summaryOf(s)).not.toThrow();
  });
});

describe('StepRow: выбор', () => {
  it('R16: клик вызывает onSelect один раз с idx шага (не с позицией)', () => {
    const onSelect = vi.fn();
    fireEvent.click(row(base({ idx: 42 }), false, onSelect));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith(42);
  });
  it('R17: Enter и пробел выбирают шаг, прочие клавиши — нет', () => {
    const onSelect = vi.fn();
    const a = row(base({ idx: 5 }), false, onSelect);
    fireEvent.keyDown(a, { key: 'Enter' });
    fireEvent.keyDown(a, { key: ' ' });
    expect(onSelect).toHaveBeenCalledTimes(2);
    fireEvent.keyDown(a, { key: 'a' });
    fireEvent.keyDown(a, { key: 'Tab' });
    fireEvent.keyDown(a, { key: 'Escape' });
    expect(onSelect).toHaveBeenCalledTimes(2);
  });
  it('R18: пробел не прокручивает ленту (действие по умолчанию отменено)', () => {
    const a = row(base());
    expect(fireEvent.keyDown(a, { key: ' ' })).toBe(false);
    expect(fireEvent.keyDown(a, { key: 'Enter' })).toBe(false);
    expect(fireEvent.keyDown(a, { key: 'x' })).toBe(true);
  });
  it('R19: карточка доступна с клавиатуры (tabIndex 0)', () => {
    expect(row(base()).tabIndex).toBe(0);
  });
  it('R20: выбранная карточка: aria-current="true" и класс step-row--selected; невыбранная — без них', () => {
    cleanup();
    const sel = row(base({ idx: 1 }), true);
    expect(sel.getAttribute('aria-current')).toBe('true');
    expect(sel.classList.contains('step-row--selected')).toBe(true);
    cleanup();
    const not = row(base({ idx: 1 }), false);
    expect(not.hasAttribute('aria-current')).toBe(false);
    expect(not.classList.contains('step-row--selected')).toBe(false);
    expect(not.classList.contains('step-row')).toBe(true);
  });
  it('R21: внутри карточки нет вложенных интерактивных элементов (кнопок, ссылок)', () => {
    const a = row(realStep(1));
    expect(within(a).queryAllByRole('button')).toHaveLength(0);
    expect(within(a).queryAllByRole('link')).toHaveLength(0);
  });
});
