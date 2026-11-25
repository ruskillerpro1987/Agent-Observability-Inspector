// @vitest-environment jsdom
import '../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const realBuildAuditPacketRef = vi.hoisted(() => ({
  fn: null as null | typeof import('./analysis/audit').buildAuditPacket,
}));

vi.mock('./analysis/audit', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./analysis/audit')>();
  realBuildAuditPacketRef.fn = actual.buildAuditPacket;
  return {
    ...actual,
    buildAuditPacket: vi.fn(),
  };
});

import { buildAuditPacket, type AuditPacket } from './analysis/audit';
import { AuditPanel } from './components/audit/AuditPanel';
import type { IconName } from './components/shell/Icon';
import { useSessionStore } from './store/useSessionStore';
import type { SessionDetails } from './types/sessions';

const mockBuildAuditPacket = vi.mocked(buildAuditPacket);

interface DemoFixture {
  sessions: Record<string, SessionDetails>;
}

const DEMO: DemoFixture = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/demo/aoi_demo.json'), 'utf8'),
);

const SESSION_7363 = '7363ff4a-5f34-40b5-85c8-0b899c254816';
const STEPS_7363 = DEMO.sessions[SESSION_7363].steps;

function expectElementIcon(el: Element, expectedName: IconName, context = ''): void {
  const prefix = context ? `${context}: ` : '';
  const first = el.firstChild;
  expect(first, `${prefix}первый дочерний узел отсутствует`).not.toBeNull();
  expect(first!.nodeType, `${prefix}первый дочерний узел должен быть элементом <span>`).toBe(
    Node.ELEMENT_NODE,
  );

  const span = first as HTMLElement;
  expect(span.tagName).toBe('SPAN');
  expect(span.getAttribute('class')).toBe(`codicon codicon-${expectedName} aoi-icon`);
  expect(span.getAttribute('aria-hidden')).toBe('true');
  expect(span.attributes).toHaveLength(2);
  expect(span.childNodes).toHaveLength(0);
  expect(span.textContent).toBe('');
  expect(el.querySelectorAll('.aoi-icon')).toHaveLength(1);
}

// SYNTHETIC-FIXTURE: в демо-сессиях встречаются только вердикт «Нарушения» и отсутствие корня проекта, поэтому для проверки значков clean/warnings/violations подменяется поле verdict в настоящем пакете 7363ff4a; спецификация: docs/tasks/step_8.4_tz.md §5.6б
function mockVerdictOnReal7363(verdict: AuditPacket['verdict']): void {
  mockBuildAuditPacket.mockImplementation((steps, config) => {
    if (realBuildAuditPacketRef.fn === null) {
      throw new Error('Исходная buildAuditPacket не захвачена');
    }
    return {
      ...realBuildAuditPacketRef.fn(steps, config),
      verdict,
    };
  });
}

beforeEach(() => {
  useSessionStore.setState(useSessionStore.getInitialState(), true);
  mockBuildAuditPacket.mockReset();
});

afterEach(() => {
  cleanup();
  useSessionStore.setState(useSessionStore.getInitialState(), true);
});

describe('5.6б: значок вердикта AuditPanel на синтетическом пакете (7363ff4a с подменённым verdict)', () => {
  const cases: ReadonlyArray<{
    verdict: AuditPacket['verdict'];
    icon: IconName;
    text: string;
  }> = [
    { verdict: 'clean', icon: 'pass', text: 'Вердикт: Чисто' },
    { verdict: 'warnings', icon: 'warning', text: 'Вердикт: Предупреждения' },
    { verdict: 'violations', icon: 'error', text: 'Вердикт: Нарушения' },
  ];

  for (const c of cases) {
    it(`verdict="${c.verdict}" → значок ${c.icon}, текст «${c.text}» и ровно 2 дочерних узла`, () => {
      mockVerdictOnReal7363(c.verdict);
      render(<AuditPanel steps={STEPS_7363} sessionId={SESSION_7363} />);
      expect(mockBuildAuditPacket).toHaveBeenCalled();

      const panel = screen.getByRole('region', { name: 'Аудит сессии' });
      const verdictEl = panel.querySelector('.audit-verdict');
      expect(verdictEl).not.toBeNull();
      expect(verdictEl!.tagName).toBe('P');
      expect(verdictEl!.getAttribute('role')).toBe('status');
      expect(verdictEl!.getAttribute('data-verdict')).toBe(c.verdict);

      expectElementIcon(verdictEl!, c.icon, `verdict=${c.verdict}`);
      expect(verdictEl!.textContent).toBe(c.text);
      expect(verdictEl!.childNodes).toHaveLength(2);
      expect(verdictEl!.childNodes[1].nodeType).toBe(Node.TEXT_NODE);
      expect(verdictEl!.childNodes[1].textContent).toBe(c.text);

      expectElementIcon(
        within(panel).getByRole('button', { name: 'Скопировать отчёт' }),
        'copy',
        `${c.verdict}: Скопировать отчёт`,
      );
      expectElementIcon(
        within(panel).getByRole('button', { name: 'Скопировать JSON' }),
        'json',
        `${c.verdict}: Скопировать JSON`,
      );
      // 8.7: плюс по одному значку на каждую отметку ✔/✘/? в строках (span.audit-mark)
      expect(panel.querySelectorAll('.aoi-icon')).toHaveLength(
        3 + panel.querySelectorAll('.audit-row > .audit-mark').length,
      );
    });
  }
});
