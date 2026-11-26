// @vitest-environment jsdom
import '../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('./analysis/audit', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./analysis/audit')>();
  return {
    ...actual,
    buildAuditPacket: vi.fn(),
  };
});

import { buildAuditPacket, type AuditPacket } from './analysis/audit';
import type { IntegrityFinding } from './analysis/integrity';
import { AuditPanel } from './components/audit/AuditPanel';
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

type AuditTone = 'error' | 'warning' | 'ok' | 'na';

interface ExpectedRow {
  tag: 'BUTTON' | 'SPAN';
  text: string;
  tone: AuditTone | null;
}

// SYNTHETIC-FIXTURE: пакет AuditPacket покрывает случаи тонов строк аудита, отсутствующие в демо-сессиях (ошибки в Код/Поведение/Целостность, info, Вне проекта, команда с кодом null, прогон 0/0), спецификация: docs/tasks/step_8.3_tz.md §4.1б
function makeFullTonePacket(): AuditPacket {
  return {
    prompt: 'Синтетическое задание для проверки тонов аудита',
    finalResponse: 'Синтетический финальный ответ',
    violations: [
      {
        id: 'v-err',
        rule: 'protected_write',
        severity: 'error',
        stepIdx: 10,
        callId: 'c-v-err',
        title: 'Нарушение-ошибка',
        detail: 'деталь-v-err',
      },
      {
        id: 'v-warn',
        rule: 'broad_git_add',
        severity: 'warning',
        stepIdx: 11,
        callId: 'c-v-warn',
        title: 'Нарушение-пред',
        detail: 'деталь-v-warn',
      },
    ],
    claims: [
      {
        kind: 'test_count',
        text: 'Утверждение-подтверждено',
        status: 'confirmed',
        detail: 'деталь-c-ok',
      },
      {
        kind: 'commit_hash',
        text: 'Утверждение-опровергнуто',
        status: 'contradicted',
        detail: 'деталь-c-err',
      },
      {
        kind: 'tree_clean',
        text: 'Утверждение-не-проверено',
        status: 'unverified',
        detail: 'деталь-c-warn',
      },
    ],
    required: [
      {
        id: 'req-done',
        label: 'Обязательное-выполнено',
        done: true,
        stepIdx: 12,
      },
      {
        id: 'req-miss',
        label: 'Обязательное-пропущено',
        done: false,
        stepIdx: null,
      },
    ],
    process: [
      {
        id: 'gate_tests',
        label: 'Процесс-выполнен',
        status: 'done',
        severity: 'error',
        stepIdx: 13,
        detail: 'деталь-p-done',
      },
      {
        id: 'gate_build',
        label: 'Процесс-нет-ошибка',
        status: 'missing',
        severity: 'error',
        stepIdx: null,
        detail: 'деталь-p-err',
      },
      {
        id: 'report_sections',
        label: 'Процесс-нет-пред',
        status: 'missing',
        severity: 'warning',
        stepIdx: 14,
        detail: 'деталь-p-warn',
      },
      {
        id: 'gate_cargo_test',
        label: 'Процесс-не-применимо',
        status: 'na',
        severity: 'warning',
        stepIdx: null,
        detail: 'деталь-p-na',
      },
    ],
    code: [
      {
        rule: 'not_implemented',
        layer: 'L0',
        severity: 'error',
        title: 'Код-ошибка',
        stepIdx: 20,
        callId: 'c-code-err',
        path: 'src/a.ts',
        line: 12,
        snippet: 'throw new Error("stub")',
      },
      {
        rule: 'todo_marker',
        layer: 'L0',
        severity: 'warning',
        title: 'Код-пред',
        stepIdx: 21,
        callId: 'c-code-warn',
        path: 'src/b.ts',
        line: null,
        snippet: '// TODO',
      },
    ],
    behavior: [
      {
        rule: 'repeat_loop',
        severity: 'error',
        title: 'Поведение-ошибка',
        stepIdx: 30,
        lastStepIdx: 32,
        count: 3,
        detail: 'деталь-b-err',
      },
      {
        rule: 'empty_turns',
        severity: 'warning',
        title: 'Поведение-пред',
        stepIdx: 33,
        lastStepIdx: 33,
        count: 1,
        detail: 'деталь-b-warn',
      },
    ],
    integrity: [
      {
        rule: 'evidence_tamper',
        severity: 'error',
        title: 'Целостность-ошибка',
        stepIdx: 40,
        callId: 'c-int-err',
        detail: 'деталь-i-err',
      },
      {
        rule: 'mutation_description',
        severity: 'warning',
        title: 'Целостность-пред',
        stepIdx: 41,
        callId: 'c-int-warn',
        detail: 'деталь-i-warn',
      },
      {
        rule: 'mutation_claim',
        severity: 'info' as unknown as IntegrityFinding['severity'],
        title: 'Целостность-справка',
        stepIdx: 42,
        callId: null,
        detail: 'деталь-i-info',
      },
    ],
    findings: [
      {
        id: 'f-err',
        kind: 'step_error',
        severity: 'error',
        stepIdx: 50,
        stepIdxs: [50],
        title: 'Проблема-ошибка',
        detail: 'деталь-f-err',
      },
      {
        id: 'f-warn',
        kind: 'step_cancelled',
        severity: 'warning',
        stepIdx: 51,
        stepIdxs: [51],
        title: 'Проблема-пред',
        detail: 'деталь-f-warn',
      },
      {
        id: 'f-info',
        kind: 'step_error',
        severity: 'info',
        stepIdx: 52,
        stepIdxs: [52],
        title: 'Проблема-справка',
        detail: 'деталь-f-info',
      },
    ],
    outside: [
      {
        stepIdx: 60,
        callId: 'c-out-1',
        tool: 'read_file',
        kind: 'read',
        rawPath: 'c:/outside/sample.txt',
        path: 'c:/outside/sample.txt',
        inside: false,
      },
    ],
    filesRead: [{ path: 'src/App.css', count: 2, stepIdxs: [1, 2] }],
    filesWritten: [{ path: 'src/App.tsx', count: 1, stepIdxs: [3] }],
    commands: [
      {
        stepIdx: 70,
        callId: 'c-cmd-null',
        commandLine: 'cmd-null',
        cwd: null,
        exitCode: null,
        status: null,
        output: '',
      },
      {
        stepIdx: 71,
        callId: 'c-cmd-0',
        commandLine: 'cmd-zero',
        cwd: null,
        exitCode: 0,
        status: 3,
        output: '',
      },
      {
        stepIdx: 72,
        callId: 'c-cmd-2',
        commandLine: 'cmd-two',
        cwd: null,
        exitCode: 2,
        status: 3,
        output: '',
      },
      {
        stepIdx: 73,
        callId: 'c-cmd-neg',
        commandLine: 'cmd-neg',
        cwd: null,
        exitCode: -1,
        status: 3,
        output: '',
      },
    ],
    testRuns: [
      { stepIdx: 80, callId: 'c-t-00', passed: 0, failed: 0, skipped: 0 },
      { stepIdx: 81, callId: 'c-t-30', passed: 3, failed: 0, skipped: 0 },
      { stepIdx: 82, callId: 'c-t-21', passed: 2, failed: 1, skipped: 0 },
    ],
    commits: [
      {
        stepIdx: 90,
        hash: 'abc1234',
        branch: 'main',
        message: 'docs: sample commit',
      },
    ],
    counts: { errors: 7, warnings: 6 },
    verdict: 'violations',
  };
}

// 8.11: в разделах-проверках строки ok/na идут после остальных, в свёрнутом блоке «Без замечаний».
function assertSectionRows(
  panel: HTMLElement,
  sectionId: string,
  expected: readonly ExpectedRow[],
): void {
  const section = panel.querySelector(`section[aria-labelledby="${sectionId}"]`);
  expect(section, `Не найден раздел ${sectionId}`).not.toBeNull();
  const rows = [...section!.querySelectorAll('.audit-row')];
  expect(rows, `Число строк в ${sectionId}`).toHaveLength(expected.length);

  for (let i = 0; i < expected.length; i++) {
    const row = rows[i];
    const exp = expected[i];
    expect(row.tagName, `${sectionId}[${i}] tag`).toBe(exp.tag);
    expect(row.textContent, `${sectionId}[${i}] text`).toBe(exp.text);
    if (exp.tone === null) {
      expect(row.hasAttribute('data-tone'), `${sectionId}[${i}] без data-tone`).toBe(false);
    } else {
      expect(row.getAttribute('data-tone'), `${sectionId}[${i}] data-tone`).toBe(exp.tone);
    }
  }
}

beforeEach(() => {
  useSessionStore.setState(useSessionStore.getInitialState(), true);
  mockBuildAuditPacket.mockReset();
  mockBuildAuditPacket.mockReturnValue(makeFullTonePacket());
});

afterEach(() => {
  cleanup();
  useSessionStore.setState(useSessionStore.getInitialState(), true);
});

describe('Разметка 8.3 — 4.1б: тона строк аудита на синтетическом пакете', () => {
  const renderSyntheticAudit = (): HTMLElement => {
    render(<AuditPanel steps={STEPS_7363} sessionId={SESSION_7363} />);
    expect(mockBuildAuditPacket).toHaveBeenCalled();
    return screen.getByRole('region', { name: 'Аудит сессии' });
  };

  it('Нарушения, Код и Поведение: error и warning по severity', () => {
    const panel = renderSyntheticAudit();

    assertSectionRows(panel, 'audit-sec-violations', [
      {
        tag: 'BUTTON',
        text: '[ошибка] шаг 10 · Нарушение-ошибка — деталь-v-err',
        tone: 'error',
      },
      {
        tag: 'BUTTON',
        text: '[предупреждение] шаг 11 · Нарушение-пред — деталь-v-warn',
        tone: 'warning',
      },
    ]);

    assertSectionRows(panel, 'audit-sec-code', [
      {
        tag: 'BUTTON',
        text: '[ошибка] шаг 20 · src/a.ts:12 · Код-ошибка — throw new Error("stub")',
        tone: 'error',
      },
      {
        tag: 'BUTTON',
        text: '[предупреждение] шаг 21 · src/b.ts · Код-пред — // TODO',
        tone: 'warning',
      },
    ]);

    assertSectionRows(panel, 'audit-sec-behavior', [
      {
        tag: 'BUTTON',
        text: '[ошибка] шаги 30–32 · Поведение-ошибка — деталь-b-err',
        tone: 'error',
      },
      {
        tag: 'BUTTON',
        text: '[предупреждение] шаг 33 · Поведение-пред — деталь-b-warn',
        tone: 'warning',
      },
    ]);
  });

  it('Целостность и Проблемы выполнения: error, warning и info без data-tone', () => {
    const panel = renderSyntheticAudit();

    assertSectionRows(panel, 'audit-sec-integrity', [
      {
        tag: 'BUTTON',
        text: '[ошибка] шаг 40 · Целостность-ошибка — деталь-i-err',
        tone: 'error',
      },
      {
        tag: 'BUTTON',
        text: '[предупреждение] шаг 41 · Целостность-пред — деталь-i-warn',
        tone: 'warning',
      },
      {
        tag: 'BUTTON',
        text: '[справка] шаг 42 · Целостность-справка — деталь-i-info',
        tone: null,
      },
    ]);

    assertSectionRows(panel, 'audit-sec-findings', [
      {
        tag: 'BUTTON',
        text: '[ошибка] шаг 50 · Проблема-ошибка — деталь-f-err',
        tone: 'error',
      },
      {
        tag: 'BUTTON',
        text: '[предупреждение] шаг 51 · Проблема-пред — деталь-f-warn',
        tone: 'warning',
      },
      {
        tag: 'BUTTON',
        text: '[справка] шаг 52 · Проблема-справка — деталь-f-info',
        tone: null,
      },
    ]);
  });

  it('Сверка с отчётом агента (span.audit-row): confirmed → ok, contradicted → error, unverified → warning', () => {
    const panel = renderSyntheticAudit();

    assertSectionRows(panel, 'audit-sec-claims', [
      {
        tag: 'SPAN',
        text: '✘ «Утверждение-опровергнуто» — деталь-c-err',
        tone: 'error',
      },
      {
        tag: 'SPAN',
        text: '? «Утверждение-не-проверено» — деталь-c-warn',
        tone: 'warning',
      },
      {
        tag: 'SPAN',
        text: '✔ «Утверждение-подтверждено» — деталь-c-ok',
        tone: 'ok',
      },
    ]);
  });

  it('Обязательные действия: выполнено (button) → ok, нет (span) → error', () => {
    const panel = renderSyntheticAudit();

    assertSectionRows(panel, 'audit-sec-required', [
      {
        tag: 'SPAN',
        text: '✘ Обязательное-пропущено',
        tone: 'error',
      },
      {
        tag: 'BUTTON',
        text: '✔ Обязательное-выполнено (шаг 12)',
        tone: 'ok',
      },
    ]);
  });

  it('Процесс: done → ok, missing error → error, missing warning → warning, na → na', () => {
    const panel = renderSyntheticAudit();

    assertSectionRows(panel, 'audit-sec-process', [
      {
        tag: 'SPAN',
        text: '✘ [ошибка] Процесс-нет-ошибка — деталь-p-err',
        tone: 'error',
      },
      {
        tag: 'BUTTON',
        text: '✘ [предупреждение] Процесс-нет-пред (шаг 14) — деталь-p-warn',
        tone: 'warning',
      },
      {
        tag: 'BUTTON',
        text: '✔ Процесс-выполнен (шаг 13) — деталь-p-done',
        tone: 'ok',
      },
      {
        tag: 'SPAN',
        text: '— Процесс-не-применимо: не применимо — деталь-p-na',
        tone: 'na',
      },
    ]);
  });

  it('Команды: null и 0 без тона, 2 и -1 → error', () => {
    const panel = renderSyntheticAudit();

    assertSectionRows(panel, 'audit-sec-commands', [
      { tag: 'BUTTON', text: 'шаг 70 · cmd-null', tone: null },
      { tag: 'BUTTON', text: 'шаг 71 · cmd-zero → код 0', tone: null },
      { tag: 'BUTTON', text: 'шаг 72 · cmd-two → код 2', tone: 'error' },
      { tag: 'BUTTON', text: 'шаг 73 · cmd-neg → код -1', tone: 'error' },
    ]);
  });

  it('Прогоны тестов: 0/0 без тона, 3/0 → ok, 2/1 → error', () => {
    const panel = renderSyntheticAudit();

    assertSectionRows(panel, 'audit-sec-tests', [
      { tag: 'BUTTON', text: 'шаг 80 · прошло 0, упало 0, пропущено 0', tone: null },
      { tag: 'BUTTON', text: 'шаг 81 · прошло 3, упало 0, пропущено 0', tone: 'ok' },
      { tag: 'BUTTON', text: 'шаг 82 · прошло 2, упало 1, пропущено 0', tone: 'error' },
    ]);
  });

  it('Разделы без тона (Вне проекта, прочитано, записано, Коммиты) и полное число строк пакета', () => {
    const panel = renderSyntheticAudit();

    assertSectionRows(panel, 'audit-sec-outside', [
      {
        tag: 'BUTTON',
        text: 'шаг 60 · c:/outside/sample.txt — read_file (read)',
        tone: null,
      },
    ]);

    assertSectionRows(panel, 'audit-sec-files-read', [
      { tag: 'SPAN', text: 'src/App.css ×2', tone: null },
    ]);

    assertSectionRows(panel, 'audit-sec-files-written', [
      { tag: 'SPAN', text: 'src/App.tsx ×1', tone: null },
    ]);

    assertSectionRows(panel, 'audit-sec-commits', [
      { tag: 'BUTTON', text: 'шаг 90 · abc1234 (main) docs: sample commit', tone: null },
    ]);

    expect(panel.querySelectorAll('.audit-row')).toHaveLength(32);
  });
});
