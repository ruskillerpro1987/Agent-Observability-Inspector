// @vitest-environment jsdom
// Блок кнопок копирования на странице «Аудит»: должен иметь класс audit-actions (отступы и зазор заданы в App.css). Написано верификатором.
import '../../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import type { DecodedStep } from '../../types/domain';
import { AuditPanel } from './AuditPanel';

const REAL: DecodedStep[] = JSON.parse(readFileSync(resolve(process.cwd(), 'tests/fixtures/real_steps_7363ff4a.json'), 'utf8'));
afterEach(cleanup);

describe('AuditPanel: блок кнопок копирования', () => {
  const box = () => {
    render(<AuditPanel steps={REAL} sessionId="s" />);
    return screen.getByRole('button', { name: 'Скопировать отчёт' }).parentElement as HTMLElement;
  };
  it('B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions', () => {
    const b = box();
    expect(b.classList.contains('audit-actions')).toBe(true);
    expect(screen.getByRole('button', { name: 'Скопировать JSON' }).parentElement).toBe(b);
    expect(b.querySelector('[aria-live="polite"]')?.parentElement).toBe(b);
    expect([...b.children].map((c) => c.tagName)).toEqual(['BUTTON', 'BUTTON', 'SPAN']);
  });
  it('B2: блок — прямой ребёнок страницы: после строки счётчиков и до «Задание»', () => {
    const b = box();
    const panel = screen.getByRole('region', { name: 'Аудит сессии' });
    expect(b.parentElement).toBe(panel);
    const kids = [...panel.children];
    expect(kids[kids.indexOf(b) - 1].textContent).toMatch(/^Ошибок: \d+ · Предупреждений: \d+$/);
    expect(kids[kids.indexOf(b) + 1].tagName).toBe('DETAILS');
  });
  it('B3: класс audit-actions есть ровно у одного элемента страницы', () => {
    box();
    expect(document.querySelectorAll('.audit-actions')).toHaveLength(1);
  });
});
