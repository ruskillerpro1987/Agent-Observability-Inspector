// @vitest-environment jsdom
// Тесты верификатора шага 8.11: тон строк заявлений во вкладке «Сабы» (ТЗ docs/tasks/step_8.11_tz.md §3).
// Данные — настоящие сводки оркестраторов из tests/fixtures/orchestrator101_real.json (99115745: ✔ и ✘; fbb4319e: ✔ и ?).
import '../../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { OrchestratorReview } from '../../analysis/orchestratorReview';
import { SubagentsPanel } from './SubagentsPanel';

interface FixtureCase { parent: string; expect: OrchestratorReview }
const FIXTURE: { cases: FixtureCase[] } = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/orchestrator101_real.json'), 'utf8'),
);
const review = (prefix: string): OrchestratorReview => {
  const found = FIXTURE.cases.find((c) => c.parent.startsWith(prefix));
  if (!found) throw new Error(`нет случая ${prefix}`);
  return found.expect;
};

afterEach(cleanup);

const mount = (prefix: string) =>
  render(<SubagentsPanel state={{ status: 'success', review: review(prefix) }} onRetry={vi.fn()} onSelectStep={vi.fn()} />);

/** Строки заявлений: последний список отчёта, его прямые пункты. */
const claimRows = (): HTMLElement[] =>
  Array.from(document.querySelectorAll<HTMLElement>('.subagent-report > ul > li > .audit-row'));
const headingRows = (): HTMLElement[] =>
  Array.from(document.querySelectorAll<HTMLElement>('.subagent-report > ul > li > button.audit-row'));
const marks = (els: HTMLElement[]) => els.map((el) => [el.textContent!.slice(0, 2), el.getAttribute('data-tone')]);

describe('«Сабы» 8.11 — тон строк заявлений', () => {
  it('T1 99115745: ✔ — ok, ✘ — error (3 и 3), по порядку карточек и отчётов', () => {
    mount('99115745');
    const rows = claimRows().filter((el) => el.tagName === 'SPAN');
    expect(marks(rows)).toEqual([
      ['✔ ', 'ok'], ['✔ ', 'ok'], ['✔ ', 'ok'],
      ['✘ ', 'error'], ['✘ ', 'error'],
      ['✘ ', 'error'],
    ]);
  });

  it('T2 fbb4319e: ? — warning, ✔ — ok; у каждого заявления тон есть', () => {
    mount('fbb4319e');
    const rows = claimRows().filter((el) => el.tagName === 'SPAN');
    expect(rows).toHaveLength(18);
    const tones = new Map(marks(rows).map(([m, t]) => [m, t]));
    expect(Object.fromEntries(tones)).toEqual({ '✔ ': 'ok', '? ': 'warning' });
    expect(rows.filter((el) => el.getAttribute('data-tone') === 'warning')).toHaveLength(2);
    expect(rows.every((el) => el.hasAttribute('data-tone'))).toBe(true);
  });

  it('T3 заголовок отчёта («Отчёт N: получен на шаге …») — без тона', () => {
    mount('99115745');
    const heads = headingRows();
    expect(heads.length).toBeGreaterThan(0);
    for (const el of heads) {
      expect(el.textContent).toMatch(/^Отчёт \d+: получен на шаге \d+/);
      expect(el.hasAttribute('data-tone')).toBe(false);
    }
  });

  it('T4 значок отметки прежний: у ✘ — error, у ✔ — pass, у ? — question; символ отметки скрыт в .audit-mark', () => {
    mount('99115745');
    const rows = claimRows().filter((el) => el.tagName === 'SPAN');
    const err = rows.find((el) => el.textContent!.startsWith('✘ '))!;
    const ok = rows.find((el) => el.textContent!.startsWith('✔ '))!;
    expect(err.querySelector(':scope > .codicon-error')).not.toBeNull();
    expect(ok.querySelector(':scope > .codicon-pass')).not.toBeNull();
    expect(err.querySelector(':scope > .audit-mark')!.textContent).toBe('✘ ');
    cleanup();
    mount('fbb4319e');
    const q = claimRows().find((el) => el.textContent!.startsWith('? '))!;
    expect(q.querySelector(':scope > .codicon-question')).not.toBeNull();
  });

  it('T5 строки «Что нашёл AOI», «Саб» и списки файлов тона не получают', () => {
    mount('99115745');
    const all = Array.from(document.querySelectorAll<HTMLElement>('.subagents-panel .audit-row'));
    const claims = new Set(claimRows().filter((el) => el.tagName === 'SPAN'));
    const others = all.filter((el) => !claims.has(el));
    expect(others.length).toBeGreaterThan(10);
    expect(others.filter((el) => el.hasAttribute('data-tone'))).toEqual([]);
    expect(screen.getByRole('region', { name: 'Проверка оркестратора' })).toBeTruthy();
  });
});
