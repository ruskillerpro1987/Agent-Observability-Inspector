// @vitest-environment jsdom
import '../../../tests/_guard.mjs';
// Тесты верификатора шага 8.13: метки на вкладках вида — auditBadge, subagentsBadge, ViewBadgeMark
// (ТЗ docs/tasks/step_8.13_tz.md §1, §3). Сводки сабов — настоящие (tests/fixtures/orchestrator101_real.json, cases[].expect).
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import type { AuditPacket } from '../../analysis/audit';
import type { OrchestratorReview } from '../../analysis/orchestratorReview';
import { summaryLine } from '../subagents/subagentsView';
import { ViewBadgeMark, auditBadge, subagentsBadge, type ViewBadge } from './viewBadges';

const CASES: Array<{ parent: string; expect: OrchestratorReview }> = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/orchestrator101_real.json'), 'utf8'),
).cases;
const review = (prefix: string): OrchestratorReview => {
  const found = CASES.find((c) => c.parent.startsWith(prefix));
  if (found === undefined) {
    throw new Error(`нет случая ${prefix}`);
  }
  return structuredClone(found.expect);
};

// SYNTHETIC-FIXTURE: пакет аудита только с вердиктом и счётом — метка читает лишь их, спецификация: step_8.13_tz.md §1 Б
const packet = (verdict: AuditPacket['verdict'], errors: number, warnings: number): AuditPacket =>
  ({ verdict, counts: { errors, warnings } }) as unknown as AuditPacket;

afterEach(() => {
  cleanup();
});

describe('8.13: auditBadge', () => {
  it('A1 проверки ещё нет (null) — метки нет', () => {
    expect(auditBadge(null)).toBeNull();
  });

  it('A2 значок и тон по вердикту, число = ошибки + предупреждения, при нуле числа нет; подсказка с вердиктом и счётом', () => {
    const rows: Array<[AuditPacket['verdict'], number, number, ViewBadge]> = [
      ['clean', 0, 0, { icon: 'pass', tone: 'ok', count: null, title: 'Вердикт: Чисто · ошибок 0 · предупреждений 0' }],
      ['warnings', 0, 3, { icon: 'warning', tone: 'warning', count: 3, title: 'Вердикт: Предупреждения · ошибок 0 · предупреждений 3' }],
      ['warnings', 0, 1, { icon: 'warning', tone: 'warning', count: 1, title: 'Вердикт: Предупреждения · ошибок 0 · предупреждений 1' }],
      ['violations', 1, 13, { icon: 'error', tone: 'error', count: 14, title: 'Вердикт: Нарушения · ошибок 1 · предупреждений 13' }],
      ['violations', 2, 0, { icon: 'error', tone: 'error', count: 2, title: 'Вердикт: Нарушения · ошибок 2 · предупреждений 0' }],
    ];
    for (const [verdict, errors, warnings, want] of rows) {
      expect(auditBadge(packet(verdict, errors, warnings)), `${verdict} ${errors}/${warnings}`).toEqual(want);
    }
  });
});

describe('8.13: subagentsBadge', () => {
  it('S1 сводки ещё нет (idle, loading, error) — метки нет', () => {
    expect(subagentsBadge({ status: 'idle' })).toBeNull();
    expect(subagentsBadge({ status: 'loading' })).toBeNull();
    expect(subagentsBadge({ status: 'error', message: 'диск недоступен' })).toBeNull();
  });

  it('S2 настоящие сводки: warning и число «нужно посмотреть»; подсказка — строка сводки', () => {
    const rows: Array<[string, number]> = [
      ['99115745', 3],
      ['27ab49d8', 4],
      ['fbb4319e', 1],
      ['7363ff4a', 1],
    ];
    for (const [prefix, attention] of rows) {
      const r = review(prefix);
      expect(r.summary.needs_attention, prefix).toBe(attention);
      expect(subagentsBadge({ status: 'success', review: r }), prefix).toEqual({
        icon: 'warning',
        tone: 'warning',
        count: attention,
        title: summaryLine(r.summary),
      });
    }
    expect(subagentsBadge({ status: 'success', review: review('99115745') })!.title).toBe(
      'Сабов 4 · нужно посмотреть 3 · ошибок чтения 0',
    );
  });

  it('S3 никто не требует внимания — pass, ok, без числа; ошибки чтения видны только в подсказке', () => {
    const r = review('99115745');
    r.summary.needs_attention = 0;
    expect(subagentsBadge({ status: 'success', review: r })).toEqual({
      icon: 'pass',
      tone: 'ok',
      count: null,
      title: 'Сабов 4 · нужно посмотреть 0 · ошибок чтения 0',
    });
    r.summary.errors = 2;
    r.summary.needs_attention = 2;
    expect(subagentsBadge({ status: 'success', review: r })).toEqual({
      icon: 'warning',
      tone: 'warning',
      count: 2,
      title: 'Сабов 4 · нужно посмотреть 2 · ошибок чтения 2',
    });
  });
});

describe('8.13: ViewBadgeMark', () => {
  it('M1 без метки — ничего', () => {
    const { container } = render(<ViewBadgeMark badge={null} />);
    expect(container.innerHTML).toBe('');
  });

  it('M2 разметка: span.view-badge с тоном и aria-hidden, внутри значок и число', () => {
    const { container } = render(
      <ViewBadgeMark badge={{ icon: 'error', tone: 'error', count: 14, title: 'не выводится' }} />,
    );
    expect(container.innerHTML).toBe(
      '<span class="view-badge" data-tone="error" aria-hidden="true">' +
        '<span class="codicon codicon-error aoi-icon" aria-hidden="true"></span>14</span>',
    );
  });

  it('M3 без числа — только значок; число 0 выводится как есть (null и 0 различаются)', () => {
    const one = render(<ViewBadgeMark badge={{ icon: 'pass', tone: 'ok', count: null, title: 't' }} />);
    expect(one.container.innerHTML).toBe(
      '<span class="view-badge" data-tone="ok" aria-hidden="true">' +
        '<span class="codicon codicon-pass aoi-icon" aria-hidden="true"></span></span>',
    );
    one.unmount();
    const zero = render(<ViewBadgeMark badge={{ icon: 'warning', tone: 'warning', count: 0, title: 't' }} />);
    expect(zero.container.innerHTML).toBe(
      '<span class="view-badge" data-tone="warning" aria-hidden="true">' +
        '<span class="codicon codicon-warning aoi-icon" aria-hidden="true"></span>0</span>',
    );
  });
});
