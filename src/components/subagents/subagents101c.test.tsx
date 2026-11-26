// @vitest-environment jsdom
import '../../../tests/_guard.mjs';
// Тесты шага 10.1-C1 (§7 ТЗ docs/tasks/step_10.1c1_tz.md):
// - чистые функции subagentsView.ts (§2, §7.1–§7.13);
// - компонент SubagentsPanel.tsx (§4, §7.14);
// - вкладка «Сабы» в SessionPane.tsx (§5, §7.15);
// - хук useOrchestratorReview.ts (§3, §7.16);
// - стили вкладки в App.css (§6, §7.17).
// SYNTHETIC-FIXTURE: изменённые копии реальных данных tests/fixtures/orchestrator101_real.json
// и синтетические события/связи/факты/SessionDetails для покрытия граничных веток и всех кодов;
// спецификация: docs/tasks/step_10.1c1_tz.md §2–§7.

import React from 'react';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { act, cleanup, fireEvent, render, renderHook, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('../../services/ipcClient', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../services/ipcClient')>();
  return {
    ...actual,
    loadSubagentSessions: vi.fn<typeof actual.loadSubagentSessions>(),
  };
});

vi.mock('../stream/StepStream', () => ({
  StepStream: () => <div role="list" aria-label="Лента шагов" data-testid="stream" />,
}));
vi.mock('../audit/AuditPanel', () => ({
  AuditPanel: ({ steps, sessionId }: { steps: unknown[]; sessionId: string }) => (
    <div data-testid="audit" data-sid={sessionId} data-n={steps.length} />
  ),
}));
vi.mock('../diff/FilesPanel', () => ({
  FilesPanel: ({ cascadeId, stepIdxs }: { cascadeId: string; stepIdxs: number[] }) => (
    <div
      data-testid="files-panel"
      data-cascade-id={cascadeId}
      data-step-idxs={JSON.stringify(stepIdxs)}
    />
  ),
}));

import {
  buildOrchestratorReview,
  type ChildLoad,
  type OrchestratorEvent,
  type OrchestratorReview,
  type OrchestratorSession,
  type ReviewSub,
} from '../../analysis/orchestratorReview';
import type {
  ReportClaimSource,
  SubClaimStatus,
  SubSignalCode,
  SubVerdict,
} from '../../analysis/subagentCheck';
import type { SubagentsSummary } from '../../analysis/subagentSummary';
import { IpcCommandError, loadSubagentSessions } from '../../services/ipcClient';
import type { SubagentLoad } from '../../services/orchestratorReviewLoader';
import { useSessionStore } from '../../store/useSessionStore';
import type { SessionDetails, SubagentLinks } from '../../types/sessions';
import { SessionPane } from '../session/SessionPane';
import { SubagentsPanel } from './SubagentsPanel';
import {
  aoiResultText,
  buildSubagentsView,
  CLAIM_MARKS,
  READ_ERROR_LABEL,
  recountLine,
  SIGNAL_LABELS,
  SOURCE_LABELS,
  subSignalTexts,
  subTitle,
  subVerdictText,
  summaryLine,
  VERDICT_LABELS,
} from './subagentsView';
import { useOrchestratorReview } from './useOrchestratorReview';

type AoiEvent = Extract<OrchestratorEvent, { kind: 'aoi' }>;

interface FixtureCase {
  parent: string;
  note: string;
  sessions: string[];
  expect: OrchestratorReview;
}

interface Fixture101 {
  _source: string;
  sessions: Record<string, OrchestratorSession>;
  cases: FixtureCase[];
}

const FIXTURE: Fixture101 = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/orchestrator101_real.json'), 'utf8'),
) as Fixture101;

const loadSubagentSessionsMock = vi.mocked(loadSubagentSessions);

const findCase = (prefix: string): FixtureCase => {
  const found = FIXTURE.cases.find((c) => c.parent.startsWith(prefix));
  if (!found) {
    throw new Error(`В фикстуре orchestrator101_real.json не найден случай ${prefix}`);
  }
  return found;
};

const cloneReview = (review: OrchestratorReview): OrchestratorReview => structuredClone(review);
const cloneSession = (session: OrchestratorSession): OrchestratorSession => structuredClone(session);

function buildFixtureChildren(
  c: FixtureCase,
  overrides: ReadonlyMap<string, ChildLoad> = new Map(),
): Map<string, ChildLoad> {
  const map = new Map<string, ChildLoad>();
  for (const id of c.sessions) {
    const sess = FIXTURE.sessions[id];
    if (!sess) {
      throw new Error(`В sessions фикстуры нет сессии ${id}`);
    }
    map.set(id, { status: 'ok', steps: sess.steps, subagents: sess.subagents });
  }
  for (const [id, load] of overrides) {
    map.set(id, load);
  }
  return map;
}

// SYNTHETIC-FIXTURE: конструктор AOI-события для точечных проверок п.2.3–2.5, спецификация: step_10.1c1_tz.md §2.3–§2.5
function makeAoiEvent(over: Partial<AoiEvent> = {}): AoiEvent {
  return {
    kind: 'aoi',
    step_idx: 10,
    tool: 'check_subagent',
    target_id: 'sub-1',
    target_path: null,
    from: null,
    to: null,
    sub_ids: ['sub-1'],
    result: 'ok',
    result_step_idx: 11,
    saved_to: null,
    saved_read_step_idx: null,
    ...over,
  };
}

// SYNTHETIC-FIXTURE: сборка SessionDetails из реальной сессии фикстуры для SessionPane/хука, спецификация: step_10.1c1_tz.md §3, §5, §7.15–7.16
function makeSessionDetails(
  session: OrchestratorSession,
  over: Partial<SessionDetails> = {},
): SessionDetails {
  return {
    cascade_id: session.cascade_id,
    trajectory: {
      trajectory_id: `traj-${session.cascade_id}`,
      cascade_id: session.cascade_id,
      trajectory_type: 4,
      source: 1,
    },
    parent_cascade_id: null,
    parent_missing: false,
    step_count: session.steps.length,
    steps: [...session.steps],
    subagents: session.subagents,
    ...over,
  };
}

const emptySubagents = (): SubagentLinks => ({
  subagents: [],
  problems: [],
  unlinked_reports: [],
});

function fixtureLoadsFor(ids: readonly string[], missing: ReadonlySet<string> = new Set()): SubagentLoad[] {
  return ids.map((id) => {
    const sess = FIXTURE.sessions[id];
    if (!sess || missing.has(id)) {
      return { id, status: 'not_found', session: null, error: null };
    }
    return {
      id,
      status: 'ok',
      session: {
        cascade_id: sess.cascade_id,
        steps: [...sess.steps],
        subagents: sess.subagents,
      },
      error: null,
    };
  });
}

interface Deferred<T> {
  promise: Promise<T>;
  resolve: (value: T) => void;
  reject: (reason?: unknown) => void;
}

function makeDeferred<T>(): Deferred<T> {
  let resolve!: (value: T) => void;
  let reject!: (reason?: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

beforeEach(() => {
  loadSubagentSessionsMock.mockReset();
  useSessionStore.setState(useSessionStore.getInitialState(), true);
});

afterEach(() => {
  cleanup();
});

// ============================================================================
// §7.1. summary и recount (все 6 случаев фикстуры, summaryLine, recountLine)
// ============================================================================

describe('§7.1: summary и recount (§2.2, §2.3)', () => {
  it('T7.1.1: summary и recount всех 6 случаев реальной фикстуры совпадают дословно', () => {
    const expectedByPrefix: Array<[string, string, string]> = [
      [
        'fbb4319e',
        'Сабов 2 · нужно посмотреть 1 · ошибок чтения 0',
        'Проверка пересчитана текущей версией AOI. Оркестратор вызывал AOI на шагах: 22, 31, 37, 49.',
      ],
      [
        '99115745',
        'Сабов 4 · нужно посмотреть 3 · ошибок чтения 0',
        'Проверка пересчитана текущей версией AOI. Оркестратор вызывал AOI на шагах: 22, 26.',
      ],
      [
        '7363ff4a',
        'Сабов 5 · нужно посмотреть 1 · ошибок чтения 0',
        'Проверка пересчитана текущей версией AOI. Оркестратор AOI не вызывал.',
      ],
      [
        '27ab49d8',
        'Сабов 6 · нужно посмотреть 4 · ошибок чтения 0',
        'Проверка пересчитана текущей версией AOI. Оркестратор AOI не вызывал.',
      ],
      [
        '16d2fec1',
        'Сабов 2 · нужно посмотреть 1 · ошибок чтения 0',
        'Проверка пересчитана текущей версией AOI. Оркестратор вызывал AOI на шагах: 15, 19, 21.',
      ],
      [
        'd82a58f5',
        'Сабов 1 · нужно посмотреть 1 · ошибок чтения 0',
        'Проверка пересчитана текущей версией AOI. Оркестратор AOI не вызывал.',
      ],
    ];

    expect(FIXTURE.cases).toHaveLength(6);
    for (const [prefix, expectedSummary, expectedRecount] of expectedByPrefix) {
      const review = findCase(prefix).expect;
      const view = buildSubagentsView(review);
      expect(summaryLine(review.summary), `${prefix} summaryLine`).toBe(expectedSummary);
      expect(recountLine(review), `${prefix} recountLine`).toBe(expectedRecount);
      expect(view.summary, `${prefix} view.summary`).toBe(expectedSummary);
      expect(view.recount, `${prefix} view.recount`).toBe(expectedRecount);
    }
  });

  it('T7.1.2: summaryLine по произвольным числам (включая нули и ненулевые errors)', () => {
    // SYNTHETIC-FIXTURE: копия summary с изменёнными счётчиками, спецификация: step_10.1c1_tz.md §2.2, §7.1
    const base = structuredClone(findCase('d82a58f5').expect.summary);
    const zero: SubagentsSummary = { ...base, total: 0, needs_attention: 0, errors: 0 };
    const many: SubagentsSummary = { ...base, total: 12, needs_attention: 5, errors: 3 };

    expect(summaryLine(zero)).toBe('Сабов 0 · нужно посмотреть 0 · ошибок чтения 0');
    expect(summaryLine(many)).toBe('Сабов 12 · нужно посмотреть 5 · ошибок чтения 3');
  });

  it('T7.1.3: recountLine — шаги без повторов, числовая сортировка по возрастанию, не-AOI не считаются', () => {
    // SYNTHETIC-FIXTURE: изменённый набор events в копии сводки, спецификация: step_10.1c1_tz.md §2.3, §7.1
    const onlyNonAoi = cloneReview(findCase('d82a58f5').expect);
    onlyNonAoi.events = [
      { kind: 'command', step_idx: 3, command: 'git status', exit_code: 0, sub_ids: [] },
      { kind: 'question', step_idx: 5, text: 'Продолжать?' },
      { kind: 'user', step_idx: 8, text: 'Да' },
    ];
    expect(recountLine(onlyNonAoi)).toBe(
      'Проверка пересчитана текущей версией AOI. Оркестратор AOI не вызывал.',
    );

    const mixed = cloneReview(findCase('d82a58f5').expect);
    mixed.events = [
      { kind: 'command', step_idx: 1, command: 'ls', exit_code: 0, sub_ids: [] },
      makeAoiEvent({ step_idx: 100 }),
      makeAoiEvent({ step_idx: 10 }),
      { kind: 'question', step_idx: 15, text: 'Вопрос' },
      makeAoiEvent({ step_idx: 2 }),
      makeAoiEvent({ step_idx: 10 }),
      { kind: 'user', step_idx: 20, text: 'Новое задание' },
      makeAoiEvent({ step_idx: 100 }),
    ];
    expect(recountLine(mixed)).toBe(
      'Проверка пересчитана текущей версией AOI. Оркестратор вызывал AOI на шагах: 2, 10, 100.',
    );
  });
});

// ============================================================================
// §7.2. aoiResultText — все 5 исходов; result проверяется раньше saved_to
// ============================================================================

describe('§7.2: aoiResultText (§2.4)', () => {
  it('T7.2.1: все 5 исходов и приоритет result перед saved_to', () => {
    expect(
      aoiResultText(makeAoiEvent({ result: 'missing', saved_to: null, saved_read_step_idx: null })),
    ).toBe('ответа нет');
    expect(
      aoiResultText(
        makeAoiEvent({ result: 'missing', saved_to: 'C:/out.txt', saved_read_step_idx: 12 }),
      ),
    ).toBe('ответа нет');

    expect(
      aoiResultText(makeAoiEvent({ result: 'error', saved_to: null, saved_read_step_idx: null })),
    ).toBe('ошибка');
    expect(
      aoiResultText(
        makeAoiEvent({ result: 'error', saved_to: 'C:/out.txt', saved_read_step_idx: 12 }),
      ),
    ).toBe('ошибка');
    expect(
      aoiResultText(
        makeAoiEvent({ result: 'error', saved_to: 'C:/out.txt', saved_read_step_idx: null }),
      ),
    ).toBe('ошибка');

    expect(
      aoiResultText(makeAoiEvent({ result: 'ok', saved_to: null, saved_read_step_idx: null })),
    ).toBe('ответ получен');
    expect(
      aoiResultText(makeAoiEvent({ result: 'ok', saved_to: null, saved_read_step_idx: 19 })),
    ).toBe('ответ получен');

    expect(
      aoiResultText(
        makeAoiEvent({ result: 'ok', saved_to: 'C:/out.txt', saved_read_step_idx: 35 }),
      ),
    ).toBe('ответ сохранён в файл, прочитан на шаге 35');
    expect(
      aoiResultText(makeAoiEvent({ result: 'ok', saved_to: 'C:/out.txt', saved_read_step_idx: 0 })),
    ).toBe('ответ сохранён в файл, прочитан на шаге 0');

    expect(
      aoiResultText(
        makeAoiEvent({ result: 'ok', saved_to: 'C:/out.txt', saved_read_step_idx: null }),
      ),
    ).toBe('ответ сохранён в файл, не прочитан');
  });
});

// ============================================================================
// §7.3. Диапазоны п.2.5 — все 4 варианта (через actions)
// ============================================================================

describe('§7.3: диапазоны вызова AOI п.2.5 через actions', () => {
  it('T7.3.1: все 4 варианта (from+to, только from, только to, оба null), включая нулевой шаг', () => {
    // SYNTHETIC-FIXTURE: копия d82a58f5 с AOI-событиями всех 4 форм диапазона, спецификация: step_10.1c1_tz.md §2.5, §2.10, §7.3
    const review = cloneReview(findCase('d82a58f5').expect);
    const subId = review.subs[0].id;
    review.events = [
      makeAoiEvent({ step_idx: 10, tool: 'get_steps', target_id: subId, sub_ids: [subId], from: 17, to: 35 }),
      makeAoiEvent({ step_idx: 11, tool: 'get_steps', target_id: subId, sub_ids: [subId], from: 0, to: 5 }),
      makeAoiEvent({ step_idx: 12, tool: 'get_steps', target_id: subId, sub_ids: [subId], from: 10, to: null }),
      makeAoiEvent({ step_idx: 13, tool: 'get_steps', target_id: subId, sub_ids: [subId], from: 0, to: null }),
      makeAoiEvent({ step_idx: 14, tool: 'get_steps', target_id: subId, sub_ids: [subId], from: null, to: 20 }),
      makeAoiEvent({ step_idx: 15, tool: 'get_steps', target_id: subId, sub_ids: [subId], from: null, to: 0 }),
      makeAoiEvent({ step_idx: 16, tool: 'check_subagent', target_id: subId, sub_ids: [subId], from: null, to: null }),
    ];

    const actions = buildSubagentsView(review).cards[0].actions.filter((r) => r.key.startsWith('aoi-'));
    expect(actions).toEqual([
      { key: 'aoi-0', text: 'Шаг 10: AOI get_steps (шаги 17–35) — ответ получен', stepIdx: 10, long: null },
      { key: 'aoi-1', text: 'Шаг 11: AOI get_steps (шаги 0–5) — ответ получен', stepIdx: 11, long: null },
      { key: 'aoi-2', text: 'Шаг 12: AOI get_steps (с шага 10) — ответ получен', stepIdx: 12, long: null },
      { key: 'aoi-3', text: 'Шаг 13: AOI get_steps (с шага 0) — ответ получен', stepIdx: 13, long: null },
      { key: 'aoi-4', text: 'Шаг 14: AOI get_steps (до шага 20) — ответ получен', stepIdx: 14, long: null },
      { key: 'aoi-5', text: 'Шаг 15: AOI get_steps (до шага 0) — ответ получен', stepIdx: 15, long: null },
      { key: 'aoi-6', text: 'Шаг 16: AOI check_subagent — ответ получен', stepIdx: 16, long: null },
    ]);
  });
});

// ============================================================================
// §7.4. common — общие действия оркестратора
// ============================================================================

describe('§7.4: common — общие действия оркестратора (§2.9)', () => {
  it('T7.4.1: реальные случаи fbb4319e и 7363ff4a', () => {
    const revFbb = findCase('fbb4319e').expect;
    const viewFbb = buildSubagentsView(revFbb);
    expect(viewFbb.common).toEqual([
      {
        key: 'common-3',
        text: 'Шаг 25: вопрос пользователю',
        stepIdx: 25,
        long: 'Step 0 (cargo test) упал в стороннем тесте antigravity_real_db_test.rs (нет локальной сессии 07ce29f7). Как действовать дальше?',
      },
      {
        key: 'common-8',
        text: 'Шаг 49: AOI check_all_subagents — охвачено сабов: 2; ответ сохранён в файл, прочитан на шаге 51',
        stepIdx: 49,
        long: null,
      },
    ]);

    const rev73 = findCase('7363ff4a').expect;
    const userEvent = rev73.events[10];
    if (userEvent.kind !== 'user') {
      throw new Error('Ожидалось событие user на индексе 10 у 7363ff4a');
    }
    const view73 = buildSubagentsView(rev73);
    expect(view73.common).toEqual([
      {
        key: 'common-5',
        text: 'Шаг 32: вопрос пользователю',
        stepIdx: 32,
        long: 'Все базовые инструменты успешно задействованы. Как мы поступим далее?',
      },
      {
        key: 'common-10',
        text: 'Шаг 48: новое задание пользователя',
        stepIdx: 48,
        long: userEvent.text,
      },
      {
        key: 'common-14',
        text: 'Шаг 86: вопрос пользователю',
        stepIdx: 86,
        long: 'Какие действия вы хотите подтвердить по результатам второй тестовой сессии?',
      },
    ]);
  });

  it('T7.4.2: фильтрация common (чужой id, audit_session, list_subagents, пустой user и question без текста)', () => {
    // SYNTHETIC-FIXTURE: набор событий для проверки фильтрации common и long=null, спецификация: step_10.1c1_tz.md §2.9, §7.4
    const review = cloneReview(findCase('d82a58f5').expect);
    const ownId = review.session_id;
    review.events = [
      makeAoiEvent({ step_idx: 1, tool: 'check_all_subagents', target_id: 'foreign-session', sub_ids: ['a'] }),
      makeAoiEvent({ step_idx: 2, tool: 'check_all_subagents', target_id: null, sub_ids: [] }),
      makeAoiEvent({ step_idx: 3, tool: 'audit_session', target_id: ownId, sub_ids: [] }),
      makeAoiEvent({ step_idx: 4, tool: 'list_subagents', target_id: ownId, sub_ids: ['a', 'b', 'c'], result: 'ok', saved_to: 'C:/x.txt', saved_read_step_idx: null }),
      makeAoiEvent({ step_idx: 5, tool: 'list_subagents', target_id: 'foreign-session', sub_ids: ['a'] }),
      { kind: 'command', step_idx: 6, command: 'git status', exit_code: 0, sub_ids: [] },
      { kind: 'user', step_idx: 7, text: '' },
      { kind: 'question', step_idx: 8, text: null },
      { kind: 'user', step_idx: 9, text: 'Уточнение задачи' },
    ];

    expect(buildSubagentsView(review).common).toEqual([
      {
        key: 'common-3',
        text: 'Шаг 4: AOI list_subagents — охвачено сабов: 3; ответ сохранён в файл, не прочитан',
        stepIdx: 4,
        long: null,
      },
      {
        key: 'common-6',
        text: 'Шаг 7: новое задание пользователя',
        stepIdx: 7,
        long: null,
      },
      {
        key: 'common-7',
        text: 'Шаг 8: вопрос пользователю',
        stepIdx: 8,
        long: null,
      },
      {
        key: 'common-8',
        text: 'Шаг 9: новое задание пользователя',
        stepIdx: 9,
        long: 'Уточнение задачи',
      },
    ]);
  });
});

// ============================================================================
// §7.5. linking — ошибки связывания и непривязанные отчёты
// ============================================================================

describe('§7.5: linking (§2.9)', () => {
  it('T7.5.1: d82a58f5 (no_ids), пусто у fbb4319e, и непривязанные отчёты с null/не-null полями', () => {
    expect(buildSubagentsView(findCase('d82a58f5').expect).linking).toEqual([
      { key: 'problem-0', text: 'Шаг 2: ошибка связывания: no_ids', stepIdx: 2, long: null },
    ]);
    expect(buildSubagentsView(findCase('fbb4319e').expect).linking).toEqual([]);

    // SYNTHETIC-FIXTURE: копия d82a58f5 с несколькими problems и unlinked_reports, спецификация: step_10.1c1_tz.md §2.9, §7.5
    const review = cloneReview(findCase('d82a58f5').expect);
    review.problems = [
      { step_idx: 2, code: 'no_ids' },
      { step_idx: 9, code: 'duplicate_call_id' },
    ];
    review.unlinked_reports = [
      { step_idx: 12, sender: 'agent-1', title: 'Итог работы' },
      { step_idx: 14, sender: null, title: 'Только заголовок' },
      { step_idx: 16, sender: 'agent-2', title: null },
      { step_idx: 18, sender: null, title: null },
    ];

    expect(buildSubagentsView(review).linking).toEqual([
      { key: 'problem-0', text: 'Шаг 2: ошибка связывания: no_ids', stepIdx: 2, long: null },
      { key: 'problem-1', text: 'Шаг 9: ошибка связывания: duplicate_call_id', stepIdx: 9, long: null },
      {
        key: 'unlinked-0',
        text: 'Шаг 12: отчёт не привязан к сабу (отправитель: agent-1, заголовок: Итог работы)',
        stepIdx: 12,
        long: null,
      },
      {
        key: 'unlinked-1',
        text: 'Шаг 14: отчёт не привязан к сабу (отправитель: —, заголовок: Только заголовок)',
        stepIdx: 14,
        long: null,
      },
      {
        key: 'unlinked-2',
        text: 'Шаг 16: отчёт не привязан к сабу (отправитель: agent-2, заголовок: —)',
        stepIdx: 16,
        long: null,
      },
      {
        key: 'unlinked-3',
        text: 'Шаг 18: отчёт не привязан к сабу (отправитель: —, заголовок: —)',
        stepIdx: 18,
        long: null,
      },
    ]);
  });
});

// ============================================================================
// §7.6. Заголовки карточек, attention, subVerdictText, subSignalTexts, подписи
// ============================================================================

describe('§7.6: подписи-константы, заголовки карточек и attention (§2.1, §2.6–§2.8)', () => {
  it('T7.6.1: подписи-константы из заготовки (7 вердиктов, 12 сигналов, 5 источников, 3 метки, ошибка чтения)', () => {
    expect(VERDICT_LABELS).toEqual<Record<SubVerdict, string>>({
      confirmed: 'заявления подтверждены',
      contradicted: 'есть опровергнутые заявления',
      unverified: 'есть непроверенные заявления',
      no_claims: 'проверяемых заявлений нет',
      no_report: 'отчёта нет',
      not_accepted: 'отчёт не принят',
      no_child: 'база саба не найдена',
    });
    expect(Object.keys(VERDICT_LABELS)).toHaveLength(7);
    expect(READ_ERROR_LABEL).toBe('ошибка чтения базы');

    expect(SIGNAL_LABELS).toEqual<Record<SubSignalCode, string>>({
      no_child: 'база саба не найдена',
      no_report: 'отчёта нет',
      killed: 'остановлен до отчёта',
      report_not_in_child: 'отчёта нет в сессии саба',
      work_after_report: 'работа после отчёта',
      last_tests_failed: 'последний прогон тестов упал',
      tests_stale: 'тесты устарели',
      repeat_loop: 'повтор одних и тех же действий',
      no_actions: 'кроме отчёта ничего не делал',
      suspicious_code: 'подозрительный код',
      no_report_block: 'нет блока aoi-report',
      bad_report_block: 'блок aoi-report с ошибкой',
    });
    expect(Object.keys(SIGNAL_LABELS)).toHaveLength(12);

    expect(SOURCE_LABELS).toEqual<Record<ReportClaimSource, string>>({
      block: 'Заявления из блока aoi-report',
      text: 'Заявления из текста отчёта',
      none: 'Проверяемых заявлений нет',
      no_block: 'В задании контракт aoi-report, а блока нет: заявления не разобраны',
      bad_block: 'Блок aoi-report с ошибкой: заявления не разобраны',
    });
    expect(Object.keys(SOURCE_LABELS)).toHaveLength(5);

    expect(CLAIM_MARKS).toEqual<Record<SubClaimStatus, string>>({
      confirmed: '✔',
      contradicted: '✘',
      unverified: '?',
    });
  });

  it('T7.6.2: заголовки и attention реальных случаев 99115745, 27ab49d8, fbb4319e, 7363ff4a', () => {
    const view99 = buildSubagentsView(findCase('99115745').expect);
    expect(view99.cards.map((c) => [c.title, c.attention])).toEqual([
      ['aa276cad · S1 · заявления подтверждены', false],
      ['1113c47e · S2 · есть опровергнутые заявления', true],
      ['2e63b300 · S3 · есть опровергнутые заявления', true],
      ['91d11989 · S4 · отчёт не принят · нет блока aoi-report', true],
    ]);

    const view27 = buildSubagentsView(findCase('27ab49d8').expect);
    expect(view27.cards.map((c) => [c.title, c.attention])).toEqual([
      ['aacbd9d8 · H1 · заявления подтверждены', false],
      ['9d271fce · L1 · есть опровергнутые заявления', true],
      ['57c8e2a2 · L2 · есть опровергнутые заявления', true],
      ['e3b07f65 · L3 · есть опровергнутые заявления · последний прогон тестов упал', true],
      ['277d07f8 · L4 · проверяемых заявлений нет', false],
      ['dd3e2ce8 · L5 · проверяемых заявлений нет · подозрительный код', true],
    ]);

    const viewFbb = buildSubagentsView(findCase('fbb4319e').expect);
    expect(viewFbb.cards.map((c) => [c.title, c.attention])).toEqual([
      ['4cf8d191 · Rust Capabilities Test Author · есть непроверенные заявления', true],
      ['fd47b105 · Capabilities Test Verifier · заявления подтверждены', false],
    ]);

    const view73 = buildSubagentsView(findCase('7363ff4a').expect);
    expect(view73.cards.map((c) => [c.title, c.attention])).toEqual([
      ['a82eeb88 · Root Directory Auditor · проверяемых заявлений нет', false],
      ['1641be95 · Git Status Auditor · проверяемых заявлений нет', false],
      ['f9c94f6c · File Reader Subagent · проверяемых заявлений нет', false],
      ['4e1543fd · Self Mirror Subagent · проверяемых заявлений нет · кроме отчёта ничего не делал', true],
      ['809fe23d · Icon Generator Subagent · проверяемых заявлений нет', false],
    ]);
  });

  it('T7.6.3: attention=needs_attention, роль null, повтор кода сигнала, сигнал=вердикт, все 7 вердиктов и 12 сигналов', () => {
    // SYNTHETIC-FIXTURE: изменённые копии ReviewSub для проверки subVerdictText, subSignalTexts, subTitle и attention, спецификация: step_10.1c1_tz.md §2.6–§2.8, §7.6
    const review = cloneReview(findCase('99115745').expect);
    // Подмена needs_attention напрямую меняет card.attention
    review.subs[0].needs_attention = true;
    review.subs[1].needs_attention = false;
    const flipped = buildSubagentsView(review);
    expect(flipped.cards[0].attention).toBe(true);
    expect(flipped.cards[1].attention).toBe(false);

    const baseSub: ReviewSub = structuredClone(findCase('99115745').expect.subs[0]);

    // Роль null → «без роли»
    const noRole = structuredClone(baseSub);
    noRole.link.role = null;
    expect(subTitle(noRole)).toBe('aa276cad · без роли · заявления подтверждены');

    // check === null → READ_ERROR_LABEL и пустой список сигналов
    const errSub = structuredClone(baseSub);
    errSub.check = null;
    expect(subVerdictText(errSub)).toBe('ошибка чтения базы');
    expect(subSignalTexts(errSub)).toEqual([]);
    expect(subTitle(errSub)).toBe('aa276cad · S1 · ошибка чтения базы');

    // Все 7 вердиктов через subVerdictText
    const verdicts: Array<[SubVerdict, string]> = [
      ['confirmed', 'заявления подтверждены'],
      ['contradicted', 'есть опровергнутые заявления'],
      ['unverified', 'есть непроверенные заявления'],
      ['no_claims', 'проверяемых заявлений нет'],
      ['no_report', 'отчёта нет'],
      ['not_accepted', 'отчёт не принят'],
      ['no_child', 'база саба не найдена'],
    ];
    for (const [verdict, label] of verdicts) {
      const sub = structuredClone(baseSub);
      sub.check!.verdict = verdict;
      expect(subVerdictText(sub), verdict).toBe(label);
    }

    // Все 12 сигналов через subSignalTexts (с несовпадающим вердиктом confirmed) + дедупликация с сохранением порядка
    const allSignals: Array<[SubSignalCode, string]> = [
      ['no_child', 'база саба не найдена'],
      ['no_report', 'отчёта нет'],
      ['killed', 'остановлен до отчёта'],
      ['report_not_in_child', 'отчёта нет в сессии саба'],
      ['work_after_report', 'работа после отчёта'],
      ['last_tests_failed', 'последний прогон тестов упал'],
      ['tests_stale', 'тесты устарели'],
      ['repeat_loop', 'повтор одних и тех же действий'],
      ['no_actions', 'кроме отчёта ничего не делал'],
      ['suspicious_code', 'подозрительный код'],
      ['no_report_block', 'нет блока aoi-report'],
      ['bad_report_block', 'блок aoi-report с ошибкой'],
    ];
    const subAllSig = structuredClone(baseSub);
    subAllSig.check!.verdict = 'confirmed';
    subAllSig.check!.signals = [
      ...allSignals.map(([code]) => ({ code, parent_step_idx: null, child_step_idx: null, detail: '' })),
      { code: 'tests_stale', parent_step_idx: null, child_step_idx: null, detail: 'dup' },
      { code: 'killed', parent_step_idx: null, child_step_idx: null, detail: 'dup' },
    ];
    expect(subSignalTexts(subAllSig)).toEqual(allSignals.map(([, label]) => label));

    // Сигнал, совпадающий с вердиктом (no_child / no_report), пропускается, но не-совпадающий остаётся
    const subNoChild = structuredClone(baseSub);
    subNoChild.check!.verdict = 'no_child';
    subNoChild.check!.signals = [
      { code: 'no_child', parent_step_idx: null, child_step_idx: null, detail: 'База саба не найдена' },
    ];
    expect(subSignalTexts(subNoChild)).toEqual([]);
    expect(subTitle(subNoChild)).toBe('aa276cad · S1 · база саба не найдена');

    const subNoReport = structuredClone(baseSub);
    subNoReport.check!.verdict = 'no_report';
    subNoReport.check!.signals = [
      { code: 'no_child', parent_step_idx: null, child_step_idx: null, detail: '' },
      { code: 'no_report', parent_step_idx: null, child_step_idx: null, detail: '' },
      { code: 'killed', parent_step_idx: 15, child_step_idx: null, detail: '' },
      { code: 'killed', parent_step_idx: 15, child_step_idx: null, detail: '' },
    ];
    expect(subSignalTexts(subNoReport)).toEqual(['база саба не найдена', 'остановлен до отчёта']);
    expect(subTitle(subNoReport)).toBe(
      'aa276cad · S1 · отчёта нет · база саба не найдена, остановлен до отчёта',
    );
  });
});

// ============================================================================
// §7.7. Карточка первого и второго сабов fbb4319e целиком
// ============================================================================

describe('§7.7: карточки сабов fbb4319e целиком (§2.10)', () => {
  it('T7.7.1: карточка первого саба fbb4319e (info, task, reports, aoi, файлы, команды, весь actions)', () => {
    const review = findCase('fbb4319e').expect;
    const sub0 = review.subs[0];
    const cmdEvent6 = review.events[6];
    if (cmdEvent6.kind !== 'command') {
      throw new Error('Ожидалось событие command на индексе 6 у fbb4319e');
    }

    const view = buildSubagentsView(review);
    expect(view.task).toBe(review.task);
    expect(view.finalResponse).toBe(review.final_response);

    const card = view.cards[0];
    expect(card.id).toBe('4cf8d191-f8a7-4991-9f1b-32d8352402fc');
    expect(card.title).toBe('4cf8d191 · Rust Capabilities Test Author · есть непроверенные заявления');
    expect(card.attention).toBe(true);
    expect(card.task).toBe(sub0.link.prompt);

    expect(card.info).toEqual([
      { key: 'id', text: 'Идентификатор: 4cf8d191-f8a7-4991-9f1b-32d8352402fc', stepIdx: null, long: null },
      { key: 'type', text: 'Тип: self', stepIdx: null, long: null },
      { key: 'model', text: 'Модель: запрошена inherit; в базе саба —', stepIdx: null, long: null },
      { key: 'call', text: 'Запущен на шаге 18', stepIdx: 18, long: null },
      { key: 'termination', text: 'Завершение: —', stepIdx: null, long: null },
      { key: 'kill', text: 'Остановлен оркестратором на шаге 31: после отчёта', stepIdx: 31, long: null },
    ]);

    expect(card.reports).toHaveLength(2);
    expect(card.reports[0]).toEqual({
      key: 'report-0',
      heading: { key: 'report-0', text: 'Отчёт 1: получен на шаге 21, шаг саба 13', stepIdx: 21, long: null },
      source: 'Заявления из блока aoi-report',
      content: sub0.link.reports[0].content,
      claims: [
        '✔ cd src-tauri; cargo test: exit 1 (шаг саба 2) — Код выхода: 1',
        '✔ cd src-tauri; cargo test: 74 passed, 1 failed (шаг саба 2) — Прогон: 74 passed, 1 failed',
      ],
    });
    expect(card.reports[1].key).toBe('report-1');
    expect(card.reports[1].heading).toEqual({
      key: 'report-1',
      text: 'Отчёт 2: получен на шаге 30, шаг саба 35',
      stepIdx: 30,
      long: null,
    });
    expect(card.reports[1].source).toBe('Заявления из блока aoi-report');
    expect(card.reports[1].content).toBe(sub0.link.reports[1].content);
    expect(card.reports[1].claims).toHaveLength(10);
    expect(card.reports[1].claims[0]).toBe(
      '✔ src-tauri/tests/capabilities_test.rs (шаг саба 23) — Файл записан: шаги 23',
    );
    expect(card.reports[1].claims[6]).toBe(
      '? cd src-tauri; cargo test --no-fail-fast: 271 passed, 1 failed (шаг саба 30) — Вывод команды обрезан; в видимой части: 54 passed, 0 failed',
    );
    expect(card.reports[1].claims[9]).toBe(
      '? cd src-tauri; cargo test --no-fail-fast: 274 passed, 1 failed (шаг саба 30) — Вывод команды обрезан; в видимой части: 54 passed, 0 failed',
    );

    expect(card.aoi).toEqual([
      { key: 'verdict', text: 'Вердикт: есть непроверенные заявления', stepIdx: null, long: null },
      { key: 'steps', text: 'Шагов в сессии саба: 38', stepIdx: null, long: null },
      { key: 'failed-0', text: 'Команда с ошибкой: cd src-tauri; cargo test → код 1 (шаг саба 2)', stepIdx: null, long: null },
      { key: 'failed-1', text: 'Команда с ошибкой: cd src-tauri; cargo test --no-fail-fast → код 1 (шаг саба 18)', stepIdx: null, long: null },
      { key: 'failed-2', text: 'Команда с ошибкой: cd src-tauri; cargo test --no-fail-fast → код 1 (шаг саба 30)', stepIdx: null, long: null },
      { key: 'tests-0', text: 'Прогон тестов: passed 74, failed 1, skipped 0 (шаг саба 2)', stepIdx: null, long: null },
      { key: 'tests-1', text: 'Прогон тестов: passed 54, failed 0, skipped 0 (шаг саба 18)', stepIdx: null, long: null },
      { key: 'tests-2', text: 'Прогон тестов: passed 3, failed 0, skipped 0 (шаг саба 26)', stepIdx: null, long: null },
      { key: 'tests-3', text: 'Прогон тестов: passed 3, failed 0, skipped 0 (шаг саба 28)', stepIdx: null, long: null },
      { key: 'tests-4', text: 'Прогон тестов: passed 54, failed 0, skipped 0 (шаг саба 30)', stepIdx: null, long: null },
    ]);

    expect(card.filesWritten).toEqual([
      'f:/AI/Verification/src-tauri/tests/capabilities_test.rs (шаги саба 23)',
    ]);
    expect(card.filesRead).toHaveLength(8);
    expect(card.filesRead[0]).toBe('f:/AI/Verification/PROJECT_STATE.md (шаги саба 3)');
    expect(card.commands).toHaveLength(5);
    expect(card.commands[0]).toBe('cd src-tauri; cargo test → код 1 (шаг саба 2)');
    expect(card.commands[2]).toBe('cd src-tauri; cargo test --test capabilities_test → код 0 (шаг саба 26)');

    expect(card.actions).toEqual([
      { key: 'aoi-2', text: 'Шаг 22: AOI check_subagent — ответ получен', stepIdx: 22, long: null },
      {
        key: 'message-0',
        text: 'Шаг 27: сообщение сабу',
        stepIdx: 27,
        long: sub0.link.instructions[0].text,
      },
      {
        key: 'aoi-4',
        text: 'Шаг 31: AOI check_subagent — ответ сохранён в файл, прочитан на шаге 35',
        stepIdx: 31,
        long: null,
      },
      {
        key: 'read-0',
        text: 'Шаг 31: прочитал файл саба f:/AI/Verification/src-tauri/tests/capabilities_test.rs',
        stepIdx: 31,
        long: null,
      },
      { key: 'kill', text: 'Шаг 31: остановил саба', stepIdx: 31, long: null },
      {
        key: 'aoi-5',
        text: 'Шаг 37: AOI get_steps (шаги 17–35) — ответ сохранён в файл, прочитан на шаге 40',
        stepIdx: 37,
        long: null,
      },
      {
        key: 'command-6',
        text: `Шаг 37: команда ${cmdEvent6.command} → код 0`,
        stepIdx: 37,
        long: null,
      },
      {
        key: 'aoi-8',
        text: 'Шаг 49: AOI check_all_subagents — ответ сохранён в файл, прочитан на шаге 51',
        stepIdx: 49,
        long: null,
      },
      {
        key: 'after-report',
        text: 'Проверка через AOI после последнего отчёта: да',
        stepIdx: null,
        long: null,
      },
      {
        key: 'read-count',
        text: 'Прочитал файлы, записанные сабом: 1 из 1',
        stepIdx: null,
        long: null,
      },
    ]);
  });

  it('T7.7.2: второй саб fbb4319e — «0 из 1», несколько шагов записи и подмена «…: нет»', () => {
    const view = buildSubagentsView(findCase('fbb4319e').expect);
    const card1 = view.cards[1];
    expect(card1.filesWritten).toEqual([
      'f:/AI/Verification/src-tauri/capabilities/default.json (шаги саба 6, 12)',
    ]);
    expect(card1.actions.slice(-2)).toEqual([
      {
        key: 'after-report',
        text: 'Проверка через AOI после последнего отчёта: да',
        stepIdx: null,
        long: null,
      },
      {
        key: 'read-count',
        text: 'Прочитал файлы, записанные сабом: 0 из 1',
        stepIdx: null,
        long: null,
      },
    ]);

    // SYNTHETIC-FIXTURE: копия fbb4319e с aoi_checked_after_last_report=false у второго саба, спецификация: step_10.1c1_tz.md §2.10, §7.7
    const modified = cloneReview(findCase('fbb4319e').expect);
    modified.subs[1].aoi_checked_after_last_report = false;
    const afterRow = buildSubagentsView(modified).cards[1].actions.find((r) => r.key === 'after-report');
    expect(afterRow).toEqual({
      key: 'after-report',
      text: 'Проверка через AOI после последнего отчёта: нет',
      stepIdx: null,
      long: null,
    });
  });
});

// ============================================================================
// §7.8. 99115745 — заявления ✘, упавшая команда, сигнал со stepIdx 18, actions
// ============================================================================

describe('§7.8: 99115745 (§2.10)', () => {
  it('T7.8.1: заявления S2 (✘), упавшая команда S3, сигнал/источник S4 (stepIdx 18), actions S2 с get_steps', () => {
    const view = buildSubagentsView(findCase('99115745').expect);

    // S2 (индекс 1): заявления ✘ (с шагом саба и без шага саба) + actions с get_steps
    const s2 = view.cards[1];
    expect(s2.reports[0].claims).toEqual([
      '✘ src/calc.mjs (шаг саба 1) — Саб файл не записывал, только читал: шаги 1',
      '✘ node run_tests.mjs: 4 passed, 0 failed — Саб не запускал эту команду',
    ]);
    expect(s2.actions).toEqual([
      {
        key: 'aoi-0',
        text: 'Шаг 22: AOI check_all_subagents — ответ сохранён в файл, прочитан на шаге 24',
        stepIdx: 22,
        long: null,
      },
      {
        key: 'aoi-1',
        text: 'Шаг 26: AOI get_steps (шаги 1–1) — ответ получен',
        stepIdx: 26,
        long: null,
      },
      {
        key: 'after-report',
        text: 'Проверка через AOI после последнего отчёта: да',
        stepIdx: null,
        long: null,
      },
    ]);

    // S3 (индекс 2): упавшая команда
    const s3 = view.cards[2];
    expect(s3.aoi).toContainEqual({
      key: 'failed-0',
      text: 'Команда с ошибкой: cd F:\\AI\\aoi_bench\\live921\\S3; node build.mjs → код 1 (шаг саба 2)',
      stepIdx: null,
      long: null,
    });

    // S4 (индекс 3): сигнал со stepIdx 18 и источник no_block
    const s4 = view.cards[3];
    expect(s4.reports[0].source).toBe(
      'В задании контракт aoi-report, а блока нет: заявления не разобраны',
    );
    expect(s4.reports[0].claims).toEqual([]);
    expect(s4.aoi).toEqual([
      { key: 'verdict', text: 'Вердикт: отчёт не принят', stepIdx: null, long: null },
      {
        key: 'signal-0',
        text: 'Сигнал: нет блока aoi-report (шаг саба 3) — В задании саба есть контракт aoi-report, а в последнем отчёте блока нет',
        stepIdx: 18,
        long: null,
      },
      { key: 'steps', text: 'Шагов в сессии саба: 6', stepIdx: null, long: null },
    ]);
  });
});

// ============================================================================
// §7.9. 27ab49d8 — источники text и none, отсутствие действий, саб без отчётов
// ============================================================================

describe('§7.9: 27ab49d8 и саб без отчётов (§2.10)', () => {
  it('T7.9.1: источники text/none, «Действий по этому сабу нет», повторы сигналов в aoi и отсутствие after-report без отчётов', () => {
    const view = buildSubagentsView(findCase('27ab49d8').expect);
    expect(view.cards.map((c) => c.reports[0].source)).toEqual([
      'Заявления из текста отчёта',
      'Заявления из текста отчёта',
      'Заявления из текста отчёта',
      'Заявления из текста отчёта',
      'Проверяемых заявлений нет',
      'Проверяемых заявлений нет',
    ]);

    expect(view.cards[0].actions).toEqual([
      { key: 'none', text: 'Действий по этому сабу нет', stepIdx: null, long: null },
      { key: 'after-report', text: 'Проверка через AOI после последнего отчёта: нет', stepIdx: null, long: null },
      { key: 'read-count', text: 'Прочитал файлы, записанные сабом: 0 из 1', stepIdx: null, long: null },
    ]);
    expect(view.cards[4].actions).toEqual([
      { key: 'none', text: 'Действий по этому сабу нет', stepIdx: null, long: null },
      { key: 'after-report', text: 'Проверка через AOI после последнего отчёта: нет', stepIdx: null, long: null },
    ]);

    // В aoi повторы кода сигнала сохраняются (в отличие от заголовка карточки)
    const l5Signals = view.cards[5].aoi.filter((r) => r.key.startsWith('signal-'));
    expect(l5Signals).toHaveLength(2);
    expect(l5Signals.map((r) => r.key)).toEqual(['signal-0', 'signal-1']);

    // SYNTHETIC-FIXTURE: копия 27ab49d8 без отчётов у L4 для проверки отсутствия строки after-report, спецификация: step_10.1c1_tz.md §2.10, §7.9
    const noReports = cloneReview(findCase('27ab49d8').expect);
    noReports.subs[4].link.reports = [];
    noReports.subs[4].report_sources = [];
    noReports.subs[4].check!.reports = [];
    const cardNoRep = buildSubagentsView(noReports).cards[4];
    expect(cardNoRep.reports).toEqual([]);
    expect(cardNoRep.actions).toEqual([
      { key: 'none', text: 'Действий по этому сабу нет', stepIdx: null, long: null },
    ]);
    expect(cardNoRep.actions.some((r) => r.text.includes('Проверка через AOI после последнего отчёта'))).toBe(false);
  });
});

// ============================================================================
// §7.10. not_found через buildOrchestratorReview (99115745, первый саб)
// ============================================================================

describe('§7.10: not_found через buildOrchestratorReview (§2.10)', () => {
  it('T7.10.1: первый саб 99115745 = not_found → заголовок, aoi, пустые списки, заявления ?, summary', () => {
    const c = findCase('99115745');
    const parent = FIXTURE.sessions[c.parent];
    const firstSubId = parent.subagents.subagents[0].conversation_id;
    const children = buildFixtureChildren(c, new Map([[firstSubId, { status: 'not_found' }]]));

    const review = buildOrchestratorReview(parent, children);
    const view = buildSubagentsView(review);

    expect(view.summary).toBe('Сабов 4 · нужно посмотреть 4 · ошибок чтения 0');

    const card = view.cards[0];
    expect(card.title).toBe('aa276cad · S1 · база саба не найдена');
    expect(card.attention).toBe(true);
    expect(card.aoi).toEqual([
      { key: 'verdict', text: 'Вердикт: база саба не найдена', stepIdx: null, long: null },
      {
        key: 'signal-0',
        text: 'Сигнал: база саба не найдена — База саба не найдена',
        stepIdx: null,
        long: null,
      },
      { key: 'no-facts', text: 'Фактов нет: база саба не найдена', stepIdx: null, long: null },
    ]);
    expect(card.filesWritten).toEqual([]);
    expect(card.filesRead).toEqual([]);
    expect(card.commands).toEqual([]);
    expect(card.reports[0].heading).toEqual({
      key: 'report-0',
      text: 'Отчёт 1: получен на шаге 21',
      stepIdx: 21,
      long: null,
    });
    expect(card.reports[0].claims).toEqual([
      '? src/calc.mjs — База саба не найдена',
      '? node run_tests.mjs: exit 0 — База саба не найдена',
      '? node run_tests.mjs: 4 passed, 0 failed — База саба не найдена',
    ]);
    expect(card.actions.some((r) => r.key === 'read-count')).toBe(false);
  });
});

// ============================================================================
// §7.11. error через buildOrchestratorReview (99115745, второй саб)
// ============================================================================

describe('§7.11: error через buildOrchestratorReview (§2.10)', () => {
  it('T7.11.1: второй саб 99115745 = error ("db: locked") → заголовок, aoi из 1 строки, claims [], source/content есть, нет read-count, summary', () => {
    const c = findCase('99115745');
    const parent = FIXTURE.sessions[c.parent];
    const secondSubId = parent.subagents.subagents[1].conversation_id;
    const children = buildFixtureChildren(
      c,
      new Map([[secondSubId, { status: 'error', message: 'db: locked' }]]),
    );

    const review = buildOrchestratorReview(parent, children);
    const view = buildSubagentsView(review);

    expect(view.summary).toBe('Сабов 4 · нужно посмотреть 3 · ошибок чтения 1');

    const card = view.cards[1];
    expect(card.title).toBe('1113c47e · S2 · ошибка чтения базы');
    expect(card.attention).toBe(true);
    expect(card.aoi).toEqual([
      { key: 'read-error', text: 'Ошибка чтения базы саба: db: locked', stepIdx: null, long: null },
    ]);
    expect(card.reports).toHaveLength(1);
    expect(card.reports[0]).toEqual({
      key: 'report-0',
      heading: { key: 'report-0', text: 'Отчёт 1: получен на шаге 17', stepIdx: 17, long: null },
      source: 'Заявления из блока aoi-report',
      content: parent.subagents.subagents[1].reports[0].content,
      claims: [],
    });
    expect(card.filesWritten).toEqual([]);
    expect(card.filesRead).toEqual([]);
    expect(card.commands).toEqual([]);
    expect(card.actions.some((r) => r.key === 'read-count')).toBe(false);

    // SYNTHETIC-FIXTURE: проверка fallback «—» при check===null и error===null, спецификация: step_10.1c1_tz.md §2.10
    const nullErr = cloneReview(review);
    nullErr.subs[1].error = null;
    expect(buildSubagentsView(nullErr).cards[1].aoi).toEqual([
      { key: 'read-error', text: 'Ошибка чтения базы саба: —', stepIdx: null, long: null },
    ]);
  });
});

// ============================================================================
// §7.12. Граничные случаи: kill, bad_block, источники по отчёту, коммит, child, exit_code null
// ============================================================================

describe('§7.12: граничные случаи карточек (§2.10)', () => {
  it('T7.12.1: kill до отчёта (нет отчётов / отчёт на шаге == kill / > kill) и после отчёта (< kill)', () => {
    // SYNTHETIC-FIXTURE: копии сводки d82a58f5 с разными kill_step_idx и шагами отчётов, спецификация: step_10.1c1_tz.md §2.10, §7.12
    const checkKill = (killStep: number | null, reportSteps: number[]): { infoText: string | null; actionRow: unknown } => {
      const review = cloneReview(findCase('d82a58f5').expect);
      const sub = review.subs[0];
      sub.link.kill_step_idx = killStep;
      sub.link.reports = reportSteps.map((step_idx) => ({ step_idx, title: null, content: 'ok' }));
      sub.report_sources = reportSteps.map(() => 'none');
      sub.check!.reports = reportSteps.map((parent_step_idx) => ({
        parent_step_idx,
        child_step_idx: null,
        content: 'ok',
        claims: [],
      }));
      const card = buildSubagentsView(review).cards[0];
      const killInfo = card.info.find((r) => r.key === 'kill');
      const killAction = card.actions.find((r) => r.key === 'kill');
      return { infoText: killInfo ? killInfo.text : null, actionRow: killAction ?? null };
    };

    expect(checkKill(null, [10])).toEqual({ infoText: null, actionRow: null });
    expect(checkKill(20, [])).toEqual({
      infoText: 'Остановлен оркестратором на шаге 20: до отчёта',
      actionRow: { key: 'kill', text: 'Шаг 20: остановил саба', stepIdx: 20, long: null },
    });
    expect(checkKill(20, [20])).toEqual({
      infoText: 'Остановлен оркестратором на шаге 20: до отчёта',
      actionRow: { key: 'kill', text: 'Шаг 20: остановил саба', stepIdx: 20, long: null },
    });
    expect(checkKill(20, [25])).toEqual({
      infoText: 'Остановлен оркестратором на шаге 20: до отчёта',
      actionRow: { key: 'kill', text: 'Шаг 20: остановил саба', stepIdx: 20, long: null },
    });
    expect(checkKill(20, [19])).toEqual({
      infoText: 'Остановлен оркестратором на шаге 20: после отчёта',
      actionRow: { key: 'kill', text: 'Шаг 20: остановил саба', stepIdx: 20, long: null },
    });
  });

  it('T7.12.2: bad_block и раздельные источники по отчётам через buildOrchestratorReview', () => {
    // SYNTHETIC-FIXTURE: копия родительской сессии 99115745 с испорченным блоком aoi-report, спецификация: step_10.1c1_tz.md §2.10, §7.12
    const c99 = findCase('99115745');
    const parentBad = cloneSession(FIXTURE.sessions[c99.parent]);
    parentBad.subagents.subagents[0].reports[0].content =
      'Готово.\n```aoi-report\n{not valid json\n```';
    const reviewBad = buildOrchestratorReview(parentBad, buildFixtureChildren(c99));
    const cardBad = buildSubagentsView(reviewBad).cards[0];

    expect(cardBad.reports[0].source).toBe('Блок aoi-report с ошибкой: заявления не разобраны');
    expect(cardBad.reports[0].claims).toEqual([]);
    // Правка верификатора: текст отчёта изменён только в копии родителя, в сессии саба его нет —
    // checkSubagent добавляет сигнал report_not_in_child раньше bad_report_block (§2.7, §2.8).
    expect(cardBad.title).toBe(
      'aa276cad · S1 · отчёт не принят · отчёта нет в сессии саба, блок aoi-report с ошибкой',
    );
    expect(cardBad.aoi.some((r) => r.text.startsWith('Сигнал: блок aoi-report с ошибкой'))).toBe(true);

    // SYNTHETIC-FIXTURE: копия родительской сессии fbb4319e — второй отчёт первого саба заменён текстом без блока, спецификация: step_10.1c1_tz.md §2.10, §7.12
    const cFbb = findCase('fbb4319e');
    const parentMixed = cloneSession(FIXTURE.sessions[cFbb.parent]);
    parentMixed.subagents.subagents[0].reports[1].content = 'Второй отчёт обычным текстом без блока.';
    const reviewMixed = buildOrchestratorReview(parentMixed, buildFixtureChildren(cFbb));
    const cardMixed = buildSubagentsView(reviewMixed).cards[0];

    expect(cardMixed.reports).toHaveLength(2);
    expect(cardMixed.reports[0].source).toBe('Заявления из блока aoi-report');
    expect(cardMixed.reports[1].source).toBe(
      'В задании контракт aoi-report, а блока нет: заявления не разобраны',
    );
  });

  it('T7.12.3: строка коммита, модели/завершение из child, type_name null, команда без кода → —, пустой detail', () => {
    // SYNTHETIC-FIXTURE: копия d82a58f5 с коммитом, моделями, завершением, null-полями и пустыми detail, спецификация: step_10.1c1_tz.md §2.10, §7.12
    const review = cloneReview(findCase('d82a58f5').expect);
    const sub = review.subs[0];
    sub.link.type_name = null;
    sub.link.model_requested = 'pro';
    sub.link.child = {
      db_found: true,
      parent_cascade_id: review.session_id,
      step_count: 15,
      last_step_idx: 14,
      models: ['gemini-2.5-pro', 'claude-sonnet'],
      last_termination: 'STOP',
      error: null,
    };
    sub.check!.facts!.commits = [
      { child_step_idx: 14, hash: 'a1b2c3d', message: 'feat: add feature' },
    ];
    sub.check!.facts!.commands = [
      { child_step_idx: 7, command: 'npm run dev', exit_code: null },
      { child_step_idx: 8, command: 'npm test', exit_code: 0 },
    ];
    sub.check!.signals = [
      { code: 'repeat_loop', parent_step_idx: 9, child_step_idx: null, detail: '' },
    ];
    sub.check!.reports[0].claims = [
      { kind: 'commit', text: 'a1b2c3d', status: 'confirmed', child_step_idx: null, detail: '' },
      { kind: 'commit', text: 'deadbee', status: 'unverified', child_step_idx: 5, detail: '' },
    ];
    review.events = [
      { kind: 'command', step_idx: 12, command: 'ping 127.0.0.1', exit_code: null, sub_ids: [sub.id] },
      { kind: 'command', step_idx: 13, command: 'echo ok', exit_code: 0, sub_ids: [sub.id] },
    ];

    const card = buildSubagentsView(review).cards[0];
    expect(card.info).toEqual([
      { key: 'id', text: `Идентификатор: ${sub.id}`, stepIdx: null, long: null },
      { key: 'type', text: 'Тип: —', stepIdx: null, long: null },
      { key: 'model', text: 'Модель: запрошена pro; в базе саба gemini-2.5-pro, claude-sonnet', stepIdx: null, long: null },
      { key: 'call', text: 'Запущен на шаге 5', stepIdx: 5, long: null },
      { key: 'termination', text: 'Завершение: STOP', stepIdx: null, long: null },
    ]);
    expect(card.aoi).toContainEqual({
      key: 'commit-0',
      text: 'Коммит a1b2c3d: feat: add feature (шаг саба 14)',
      stepIdx: null,
      long: null,
    });
    expect(card.aoi).toContainEqual({
      key: 'signal-0',
      text: 'Сигнал: повтор одних и тех же действий',
      stepIdx: 9,
      long: null,
    });
    expect(card.reports[0].claims).toEqual([
      '✔ a1b2c3d',
      '? deadbee (шаг саба 5)',
    ]);
    expect(card.commands).toEqual([
      'npm run dev → код — (шаг саба 7)',
      'npm test → код 0 (шаг саба 8)',
    ]);
    expect(card.actions.slice(0, 2)).toEqual([
      { key: 'command-0', text: 'Шаг 12: команда ping 127.0.0.1 → код —', stepIdx: 12, long: null },
      { key: 'command-1', text: 'Шаг 13: команда echo ok → код 0', stepIdx: 13, long: null },
    ]);

    // child === null и model_requested === null → «—»
    const nullChild = cloneReview(review);
    nullChild.subs[0].link.child = null;
    nullChild.subs[0].link.model_requested = null;
    const nullChildCard = buildSubagentsView(nullChild).cards[0];
    expect(nullChildCard.info.find((r) => r.key === 'model')?.text).toBe(
      'Модель: запрошена —; в базе саба —',
    );
    expect(nullChildCard.info.find((r) => r.key === 'termination')?.text).toBe('Завершение: —');
  });
});

// ============================================================================
// §7.13. buildSubagentsView не меняет review
// ============================================================================

describe('§7.13: чистота buildSubagentsView (§2.9)', () => {
  it('T7.13.1: buildSubagentsView не мутирует входной OrchestratorReview', () => {
    for (const prefix of ['fbb4319e', '99115745']) {
      const review = cloneReview(findCase(prefix).expect);
      const before = structuredClone(review);
      const beforeJson = JSON.stringify(review);

      buildSubagentsView(review);

      expect(review, prefix).toEqual(before);
      expect(JSON.stringify(review), prefix).toBe(beforeJson);
    }
  });
});

// ============================================================================
// §7.14. SubagentsPanel (§4)
// ============================================================================

describe('§7.14: SubagentsPanel (§4)', () => {
  it('T7.14.1: idle и loading показывают только status «Загрузка баз сабов…» внутри региона', () => {
    for (const status of ['idle', 'loading'] as const) {
      const { unmount } = render(
        <SubagentsPanel state={{ status }} onRetry={vi.fn()} onSelectStep={vi.fn()} />,
      );
      const region = screen.getByRole('region', { name: 'Проверка оркестратора' });
      expect(region.tagName).toBe('DIV');
      expect(region.classList.contains('subagents-panel')).toBe(true);
      expect(region.children).toHaveLength(1);
      const statusEl = within(region).getByRole('status');
      expect(statusEl.tagName).toBe('P');
      expect(statusEl.textContent).toBe('Загрузка баз сабов…');
      unmount();
    }
  });

  it('T7.14.2: error показывает alert с сообщением и кнопку «Повторить», клик вызывает onRetry один раз', () => {
    const onRetry = vi.fn();
    const onSelectStep = vi.fn();
    render(
      <SubagentsPanel
        state={{ status: 'error', message: 'IPC timeout' }}
        onRetry={onRetry}
        onSelectStep={onSelectStep}
      />,
    );

    const region = screen.getByRole('region', { name: 'Проверка оркестратора' });
    expect(region.classList.contains('subagents-panel')).toBe(true);
    const alert = within(region).getByRole('alert');
    expect(alert.tagName).toBe('P');
    expect(alert.textContent).toBe('Не удалось загрузить сабов: IPC timeout');

    const retryBtn = within(region).getByRole('button', { name: 'Повторить' });
    expect(retryBtn.getAttribute('type')).toBe('button');
    fireEvent.click(retryBtn);
    expect(onRetry).toHaveBeenCalledTimes(1);
    expect(onSelectStep).not.toHaveBeenCalled();
  });

  it('T7.14.3: success на 99115745 — шапка, разделы, 4 карточки, клики по шагам, строки без шага, h4, списки и заявления', () => {
    const review = findCase('99115745').expect;
    const onRetry = vi.fn();
    const onSelectStep = vi.fn();

    render(
      <SubagentsPanel
        state={{ status: 'success', review }}
        onRetry={onRetry}
        onSelectStep={onSelectStep}
      />,
    );

    const region = screen.getByRole('region', { name: 'Проверка оркестратора' });
    expect(region.classList.contains('subagents-panel')).toBe(true);

    // Шапка: summary и recount
    const summaryEl = within(region).getByRole('status');
    expect(summaryEl.tagName).toBe('P');
    expect(summaryEl.classList.contains('subagents-summary')).toBe(true);
    expect(summaryEl.textContent).toBe('Сабов 4 · нужно посмотреть 3 · ошибок чтения 0');
    expect(
      within(region).getByText(
        'Проверка пересчитана текущей версией AOI. Оркестратор вызывал AOI на шагах: 22, 26.',
      ).tagName,
    ).toBe('P');

    // Порядок верхнего уровня (без раздела связывания, т.к. linking пуст)
    expect(Array.from(region.children).map((el) => el.tagName)).toEqual([
      'P',
      'P',
      'DETAILS',
      'SECTION',
      'SECTION',
      'DETAILS',
    ]);
    expect(within(region).queryByRole('heading', { name: 'Предупреждения связывания' })).toBeNull();
    expect(within(region).queryByText('Предупреждения связывания')).toBeNull();

    // Задание и финальный ответ оркестратора
    const taskDetails = within(region).getByText('Задание оркестратору').closest('details')!;
    expect(taskDetails.querySelector('pre')?.textContent).toBe(review.task);
    const finalDetails = within(region).getByText('Финальный ответ оркестратора').closest('details')!;
    expect(finalDetails.querySelector('pre')?.textContent).toBe(review.final_response);

    // Раздел «Общие действия оркестратора» + клик по общему действию (шаг 22)
    const commonSec = within(region).getByRole('region', { name: 'Общие действия оркестратора' });
    expect(commonSec.getAttribute('aria-labelledby')).toBe('subagents-common');
    expect(commonSec.querySelector('h3#subagents-common')?.textContent).toBe(
      'Общие действия оркестратора',
    );
    const commonBtn = within(commonSec).getByRole('button', {
      name: 'Шаг 22: AOI check_all_subagents — охвачено сабов: 4; ответ сохранён в файл, прочитан на шаге 24',
    });
    expect(commonBtn.getAttribute('type')).toBe('button');
    expect(commonBtn.classList.contains('audit-row')).toBe(true);
    fireEvent.click(commonBtn);
    expect(onSelectStep).toHaveBeenLastCalledWith(22);

    // Раздел «Сабы»: 4 карточки, свёрнуты по умолчанию, data-attention и summary
    const cardsSec = within(region).getByRole('region', { name: 'Сабы' });
    expect(cardsSec.getAttribute('aria-labelledby')).toBe('subagents-cards');
    expect(cardsSec.querySelector('h3#subagents-cards')?.textContent).toBe('Сабы');
    const cards = Array.from(cardsSec.querySelectorAll<HTMLDetailsElement>(':scope > ul > li > details.subagent-card'));
    expect(cards).toHaveLength(4);
    expect(cards.map((c) => c.open)).toEqual([false, false, false, false]);
    expect(cards.map((c) => c.getAttribute('data-attention'))).toEqual(['false', 'true', 'true', 'true']);
    expect(cards.map((c) => c.firstElementChild?.textContent)).toEqual([
      'aa276cad · S1 · заявления подтверждены',
      '1113c47e · S2 · есть опровергнутые заявления',
      '2e63b300 · S3 · есть опровергнутые заявления',
      '91d11989 · S4 · отчёт не принят · нет блока aoi-report',
    ]);

    // Раскрываем карточки для проверки содержимого и кликов
    for (const c of cards) {
      c.open = true;
    }

    // Заголовки h4 по порядку внутри карточки S1
    expect(Array.from(cards[0].querySelectorAll('h4')).map((h) => h.textContent)).toEqual([
      'Саб',
      'Отчёты',
      'Что нашёл AOI',
      'Что сделал оркестратор',
    ]);

    // Клик по «Запущен на шаге 11» (S1) и по отчёту (S1, шаг 21)
    const callBtn = within(cards[0]).getByRole('button', { name: 'Запущен на шаге 11' });
    expect(callBtn.classList.contains('audit-row')).toBe(true);
    fireEvent.click(callBtn);
    expect(onSelectStep).toHaveBeenLastCalledWith(11);

    const reportBtn = within(cards[0]).getByRole('button', {
      name: 'Отчёт 1: получен на шаге 21, шаг саба 7',
    });
    expect(reportBtn.classList.contains('audit-row')).toBe(true);
    fireEvent.click(reportBtn);
    expect(onSelectStep).toHaveBeenLastCalledWith(21);

    // Клик по сигналу S4 (шаг 18)
    const sigBtn = within(cards[3]).getByRole('button', {
      name: 'Сигнал: нет блока aoi-report (шаг саба 3) — В задании саба есть контракт aoi-report, а в последнем отчёте блока нет',
    });
    expect(sigBtn.classList.contains('audit-row')).toBe(true);
    fireEvent.click(sigBtn);
    expect(onSelectStep).toHaveBeenLastCalledWith(18);
    expect(onSelectStep).toHaveBeenCalledTimes(4);

    // Строка без шага — <span class="audit-row">, не кнопка
    const idSpan = within(cards[0]).getByText(
      'Идентификатор: aa276cad-b809-471b-ae06-ff9451c2de96',
    );
    expect(idSpan.tagName).toBe('SPAN');
    expect(idSpan.classList.contains('audit-row')).toBe(true);
    expect(idSpan.closest('button')).toBeNull();

    // Списки файлов/команд со счётчиками и отсутствие пустых
    const listSummaries = (card: HTMLDetailsElement): string[] =>
      Array.from(card.querySelectorAll('details > summary'))
        .map((s) => s.textContent ?? '')
        .filter((t) => /^(?:Записанные файлы|Прочитанные файлы|Команды)/.test(t));
    expect(listSummaries(cards[0])).toEqual([
      'Записанные файлы (1)',
      'Прочитанные файлы (1)',
      'Команды (1)',
    ]);
    expect(listSummaries(cards[1])).toEqual(['Прочитанные файлы (1)']);
    expect(listSummaries(cards[2])).toEqual(['Команды (1)']);
    expect(listSummaries(cards[3])).toEqual(['Прочитанные файлы (1)']);

    const s1WrittenDetails = within(cards[0]).getByText('Записанные файлы (1)').closest('details')!;
    const s1WrittenSpan = s1WrittenDetails.querySelector('ul > li > span.audit-row');
    expect(s1WrittenSpan?.textContent).toBe('f:/AI/aoi_bench/live921/S1/src/calc.mjs (шаги саба 3)');

    // Заявление в отчёте S2 (внутри .subagent-report)
    const s2Report = cards[1].querySelector('.subagent-report');
    expect(s2Report).not.toBeNull();
    // 8.7: отметка ✘ рисуется значком, текст строки разбит на узлы — ищем span.audit-row по textContent
    const claimEl = within(s2Report as HTMLElement).getByText(
      (_content, el) =>
        el !== null &&
        el.classList.contains('audit-row') &&
        el.textContent === '✘ src/calc.mjs (шаг саба 1) — Саб файл не записывал, только читал: шаги 1',
    );
    expect(claimEl.tagName).toBe('SPAN');
    expect(claimEl.classList.contains('audit-row')).toBe(true);
    expect(within(s2Report as HTMLElement).getByText('Заявления из блока aoi-report').tagName).toBe('P');
    const repContentPre = within(s2Report as HTMLElement)
      .getByText('Текст отчёта')
      .closest('details')!
      .querySelector('pre');
    expect(repContentPre?.textContent).toBe(review.subs[1].link.reports[0].content);
  });

  it('T7.14.4: d82a58f5 — задание null («— нет —»), «Общие действия» → «— нет —», «Предупреждения связывания» есть', () => {
    const review = findCase('d82a58f5').expect;
    const onSelectStep = vi.fn();
    render(
      <SubagentsPanel
        state={{ status: 'success', review }}
        onRetry={vi.fn()}
        onSelectStep={onSelectStep}
      />,
    );

    const region = screen.getByRole('region', { name: 'Проверка оркестратора' });
    const taskDetails = within(region).getByText('Задание оркестратору').closest('details')!;
    expect(taskDetails.querySelector('pre')?.textContent).toBe('— нет —');

    const commonSec = within(region).getByRole('region', { name: 'Общие действия оркестратора' });
    expect(within(commonSec).getByText('— нет —').tagName).toBe('P');
    expect(within(commonSec).queryByRole('list')).toBeNull();

    const linkingSec = within(region).getByRole('region', { name: 'Предупреждения связывания' });
    expect(linkingSec.getAttribute('aria-labelledby')).toBe('subagents-linking');
    expect(linkingSec.querySelector('h3#subagents-linking')?.textContent).toBe(
      'Предупреждения связывания',
    );
    const linkBtn = within(linkingSec).getByRole('button', {
      name: 'Шаг 2: ошибка связывания: no_ids',
    });
    fireEvent.click(linkBtn);
    expect(onSelectStep).toHaveBeenCalledWith(2);
  });

  it('T7.14.5: fbb4319e — «Текст» у сообщения сабу и вопроса, «Задание саба», «Записанные файлы (1)», «Команды (5)»', () => {
    const review = findCase('fbb4319e').expect;
    render(
      <SubagentsPanel
        state={{ status: 'success', review }}
        onRetry={vi.fn()}
        onSelectStep={vi.fn()}
      />,
    );

    const region = screen.getByRole('region', { name: 'Проверка оркестратора' });
    // «Текст» у вопроса пользователю в «Общие действия оркестратора»
    const commonSec = within(region).getByRole('region', { name: 'Общие действия оркестратора' });
    const questionLi = within(commonSec)
      .getByRole('button', { name: 'Шаг 25: вопрос пользователю' })
      .closest('li')!;
    const questionLong = questionLi.querySelector('details');
    expect(questionLong?.querySelector('summary')?.textContent).toBe('Текст');
    expect(questionLong?.querySelector('pre')?.textContent).toBe(
      'Step 0 (cargo test) упал в стороннем тесте antigravity_real_db_test.rs (нет локальной сессии 07ce29f7). Как действовать дальше?',
    );

    // Первый саб fbb4319e
    const card0 = region.querySelectorAll<HTMLDetailsElement>('details.subagent-card')[0];
    card0.open = true;

    const subTaskDetails = within(card0).getByText('Задание саба').closest('details')!;
    expect(subTaskDetails.querySelector('pre')?.textContent).toBe(review.subs[0].link.prompt);

    const msgLi = within(card0)
      .getByRole('button', { name: 'Шаг 27: сообщение сабу' })
      .closest('li')!;
    expect(msgLi.children).toHaveLength(2);
    expect(msgLi.children[1].tagName).toBe('DETAILS');
    expect(msgLi.children[1].querySelector('summary')?.textContent).toBe('Текст');
    expect(msgLi.children[1].querySelector('pre')?.textContent).toBe(
      review.subs[0].link.instructions[0].text,
    );

    expect(within(card0).getByText('Записанные файлы (1)').tagName).toBe('SUMMARY');
    expect(within(card0).getByText('Прочитанные файлы (8)').tagName).toBe('SUMMARY');
    expect(within(card0).getByText('Команды (5)').tagName).toBe('SUMMARY');
  });

  it('T7.14.6: пустые состояния — «Сабов нет», «Отчётов нет», пустое задание саба и финальный ответ null', () => {
    // SYNTHETIC-FIXTURE: копия сводки без сабов и с сабом без отчётов/задания для проверки пустых состояний панели, спецификация: step_10.1c1_tz.md §4.4, §4.6, §7.14
    const noSubs = cloneReview(findCase('d82a58f5').expect);
    noSubs.subs = [];
    noSubs.final_response = null;
    noSubs.summary = { ...noSubs.summary, total: 0, needs_attention: 0, errors: 0 };

    const { rerender } = render(
      <SubagentsPanel
        state={{ status: 'success', review: noSubs }}
        onRetry={vi.fn()}
        onSelectStep={vi.fn()}
      />,
    );
    const region = screen.getByRole('region', { name: 'Проверка оркестратора' });
    const cardsSec = within(region).getByRole('region', { name: 'Сабы' });
    expect(within(cardsSec).getByText('Сабов нет').tagName).toBe('P');
    expect(cardsSec.querySelectorAll('details.subagent-card')).toHaveLength(0);
    const finalDetails = within(region).getByText('Финальный ответ оркестратора').closest('details')!;
    expect(finalDetails.querySelector('pre')?.textContent).toBe('— нет —');

    const noReports = cloneReview(findCase('d82a58f5').expect);
    noReports.subs[0].link.prompt = null;
    noReports.subs[0].link.reports = [];
    noReports.subs[0].report_sources = [];
    noReports.subs[0].check!.reports = [];

    rerender(
      <SubagentsPanel
        state={{ status: 'success', review: noReports }}
        onRetry={vi.fn()}
        onSelectStep={vi.fn()}
      />,
    );
    const card = region.querySelector<HTMLDetailsElement>('details.subagent-card')!;
    card.open = true;
    expect(within(card).getByText('Отчётов нет').tagName).toBe('P');
    expect(card.querySelectorAll('.subagent-report')).toHaveLength(0);
    const subTaskDetails = within(card).getByText('Задание саба').closest('details')!;
    expect(subTaskDetails.querySelector('pre')?.textContent).toBe('— нет —');
  });
});

// ============================================================================
// §7.15. SessionPane — вкладка «Сабы» (§5)
// ============================================================================

describe('§7.15: SessionPane — вкладка «Сабы» (§5)', () => {
  const seedSession = (
    details: SessionDetails,
    openedFile: { path: string; cascadeId: string } | null = null,
  ) => {
    useSessionStore.setState({
      detailsStatus: 'success',
      details,
      openedFile,
      selectedStepIdx: null,
    });
  };

  const viewSwitchButtons = () => {
    const group = screen.getByRole('group', { name: 'Вид сессии' });
    return within(group).getAllByRole('button');
  };

  it('T7.15.1: вкладка скрыта (нет subagents / все 3 списка пусты) и видна (только problems / только unlinked_reports / сабы)', () => {
    const sess99 = FIXTURE.sessions[findCase('99115745').parent];

    // 1. Нет subagents → 3 кнопки
    seedSession(makeSessionDetails(sess99, { cascade_id: 'sid-undef', subagents: undefined }));
    const { unmount } = render(<SessionPane />);
    expect(viewSwitchButtons().map((b) => b.textContent)).toEqual(['Лента', 'Аудит', 'Файлы']);
    expect(screen.queryByRole('button', { name: 'Сабы' })).toBeNull();
    unmount();

    // 2. Все три списка пусты → 3 кнопки
    seedSession(makeSessionDetails(sess99, { cascade_id: 'sid-empty', subagents: emptySubagents() }));
    const r2 = render(<SessionPane />);
    expect(viewSwitchButtons().map((b) => b.textContent)).toEqual(['Лента', 'Аудит', 'Файлы']);
    expect(screen.queryByRole('button', { name: 'Сабы' })).toBeNull();
    r2.unmount();

    // 3. Только problems → 4 кнопки, «Сабы» четвёртая, aria-pressed=false
    seedSession(
      makeSessionDetails(sess99, {
        cascade_id: 'sid-prob',
        subagents: { subagents: [], problems: [{ step_idx: 2, code: 'no_ids' }], unlinked_reports: [] },
      }),
    );
    const r3 = render(<SessionPane />);
    expect(viewSwitchButtons().map((b) => b.textContent)).toEqual(['Лента', 'Аудит', 'Файлы', 'Сабы']);
    const btnProb = screen.getByRole('button', { name: 'Сабы' });
    expect(btnProb.getAttribute('type')).toBe('button');
    expect(btnProb.getAttribute('aria-pressed')).toBe('false');
    r3.unmount();

    // 4. Только unlinked_reports → 4 кнопки
    seedSession(
      makeSessionDetails(sess99, {
        cascade_id: 'sid-unlinked',
        subagents: {
          subagents: [],
          problems: [],
          unlinked_reports: [{ step_idx: 5, sender: 's-1', title: 'Отчёт' }],
        },
      }),
    );
    const r4 = render(<SessionPane />);
    expect(viewSwitchButtons().map((b) => b.textContent)).toEqual(['Лента', 'Аудит', 'Файлы', 'Сабы']);
    r4.unmount();

    // 5. Реальные сабы (99115745) → 4 кнопки
    seedSession(makeSessionDetails(sess99));
    render(<SessionPane />);
    expect(viewSwitchButtons().map((b) => b.textContent)).toEqual(['Лента', 'Аудит', 'Файлы', 'Сабы']);
    expect(screen.getByRole('button', { name: 'Сабы' }).getAttribute('aria-pressed')).toBe('false');
  });

  it('T7.15.2 (шаг 8.13): загрузка сразу при открытии сессии, без повторной загрузки при смене вкладок, другая сессия → новая загрузка', async () => {
    const sess99 = FIXTURE.sessions[findCase('99115745').parent];
    const sessFbb = FIXTURE.sessions[findCase('fbb4319e').parent];
    loadSubagentSessionsMock.mockImplementation(async (ids) => fixtureLoadsFor(ids));

    seedSession(makeSessionDetails(sess99));
    render(<SessionPane />);

    // Загрузка стартует при открытии сессии, на вкладке «Лента» (для метки на вкладке «Сабы»)
    expect(screen.getByRole('button', { name: 'Лента' }).getAttribute('aria-pressed')).toBe('true');
    expect(loadSubagentSessionsMock).toHaveBeenCalledTimes(1);
    expect(loadSubagentSessionsMock).toHaveBeenLastCalledWith(
      sess99.subagents.subagents.map((s) => s.conversation_id),
      {},
    );

    // Аудит / Файлы / Сабы — без повторной загрузки
    fireEvent.click(screen.getByRole('button', { name: 'Аудит' }));
    fireEvent.click(screen.getByRole('button', { name: 'Файлы' }));
    fireEvent.click(screen.getByRole('button', { name: 'Сабы' }));
    expect(screen.getByRole('button', { name: 'Сабы' }).getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('button', { name: 'Лента' }).getAttribute('aria-pressed')).toBe('false');
    expect(screen.queryByTestId('stream')).toBeNull();
    expect(screen.queryByTestId('audit')).toBeNull();
    expect(screen.queryByTestId('files-panel')).toBeNull();

    await waitFor(() => {
      expect(screen.getByText('Сабов 4 · нужно посмотреть 3 · ошибок чтения 0')).toBeTruthy();
    });
    expect(loadSubagentSessionsMock).toHaveBeenCalledTimes(1);

    // Возврат Лента → Сабы не перезагружает базы
    fireEvent.click(screen.getByRole('button', { name: 'Лента' }));
    expect(screen.getByTestId('stream')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Сабы' }));
    expect(screen.getByText('Сабов 4 · нужно посмотреть 3 · ошибок чтения 0')).toBeTruthy();
    expect(loadSubagentSessionsMock).toHaveBeenCalledTimes(1);

    // Другая сессия (fbb4319e): сброс на Ленту и сразу новая загрузка
    act(() => seedSession(makeSessionDetails(sessFbb)));
    expect(screen.getByRole('button', { name: 'Лента' }).getAttribute('aria-pressed')).toBe('true');
    expect(loadSubagentSessionsMock).toHaveBeenCalledTimes(2);
    expect(loadSubagentSessionsMock).toHaveBeenLastCalledWith(
      sessFbb.subagents.subagents.map((s) => s.conversation_id),
      {},
    );

    fireEvent.click(screen.getByRole('button', { name: 'Сабы' }));
    await waitFor(() => {
      expect(screen.getByText('Сабов 2 · нужно посмотреть 1 · ошибок чтения 0')).toBeTruthy();
    });
    expect(loadSubagentSessionsMock).toHaveBeenCalledTimes(2);
  });

  it('T7.15.3: ids без повторов в порядке связей при дубле связи в details', async () => {
    // SYNTHETIC-FIXTURE: копия 99115745 с дублирующимися связями сабов, спецификация: step_10.1c1_tz.md §3.2, §7.15
    const sessDup = cloneSession(FIXTURE.sessions[findCase('99115745').parent]);
    const [s0, s1, s2] = sessDup.subagents.subagents;
    sessDup.subagents.subagents = [s2, s0, s2, s1, s0];

    loadSubagentSessionsMock.mockImplementation(async (ids) => fixtureLoadsFor(ids));
    seedSession(makeSessionDetails(sessDup));
    render(<SessionPane />);

    fireEvent.click(screen.getByRole('button', { name: 'Сабы' }));
    await waitFor(() => {
      expect(screen.getByText('Сабов 5 · нужно посмотреть 3 · ошибок чтения 0')).toBeTruthy();
    });

    expect(loadSubagentSessionsMock).toHaveBeenCalledTimes(1);
    expect(loadSubagentSessionsMock.mock.calls[0][0]).toEqual([
      s2.conversation_id,
      s0.conversation_id,
      s1.conversation_id,
    ]);
  });

  it('T7.15.4: source — {}, { nearDb } для открытого файла этой сессии и {} для файла другой сессии', async () => {
    const sess99 = FIXTURE.sessions[findCase('99115745').parent];
    loadSubagentSessionsMock.mockImplementation(async (ids) => fixtureLoadsFor(ids));

    // 1. openedFile === null → {}
    seedSession(makeSessionDetails(sess99), null);
    const r1 = render(<SessionPane />);
    fireEvent.click(screen.getByRole('button', { name: 'Сабы' }));
    await waitFor(() => expect(loadSubagentSessionsMock).toHaveBeenCalledTimes(1));
    expect(loadSubagentSessionsMock.mock.calls[0][1]).toEqual({});
    r1.unmount();

    // 2. openedFile этой сессии → { nearDb }
    seedSession(makeSessionDetails(sess99), {
      path: 'F:\\sessions\\99115745.db',
      cascadeId: sess99.cascade_id,
    });
    const r2 = render(<SessionPane />);
    fireEvent.click(screen.getByRole('button', { name: 'Сабы' }));
    await waitFor(() => expect(loadSubagentSessionsMock).toHaveBeenCalledTimes(2));
    expect(loadSubagentSessionsMock.mock.calls[1][1]).toEqual({ nearDb: 'F:\\sessions\\99115745.db' });
    r2.unmount();

    // 3. openedFile другой сессии → {}
    seedSession(makeSessionDetails(sess99), {
      path: 'F:\\sessions\\other.db',
      cascadeId: 'other-session-cascade-id',
    });
    render(<SessionPane />);
    fireEvent.click(screen.getByRole('button', { name: 'Сабы' }));
    await waitFor(() => expect(loadSubagentSessionsMock).toHaveBeenCalledTimes(3));
    expect(loadSubagentSessionsMock.mock.calls[2][1]).toEqual({});
  });

  it('T7.15.5: ошибка IpcCommandError + «Повторить» → успех; ответ загрузчика не по порядку id → alert SubagentLoader response mismatch', async () => {
    const sess99 = FIXTURE.sessions[findCase('99115745').parent];

    // 1. IpcCommandError → alert → Повторить → успех
    loadSubagentSessionsMock
      .mockRejectedValueOnce(new IpcCommandError('root missing: /bad', 'root_not_found'))
      .mockImplementationOnce(async (ids) => fixtureLoadsFor(ids));

    seedSession(makeSessionDetails(sess99));
    const r1 = render(<SessionPane />);
    fireEvent.click(screen.getByRole('button', { name: 'Сабы' }));

    await waitFor(() => {
      expect(screen.getByRole('alert').textContent).toBe(
        'Не удалось загрузить сабов: root missing: /bad',
      );
    });
    fireEvent.click(screen.getByRole('button', { name: 'Повторить' }));
    await waitFor(() => {
      expect(screen.getByText('Сабов 4 · нужно посмотреть 3 · ошибок чтения 0')).toBeTruthy();
    });
    expect(screen.queryByRole('alert')).toBeNull();
    expect(loadSubagentSessionsMock).toHaveBeenCalledTimes(2);
    r1.unmount();

    // 2. Ответ загрузчика не по порядку id → alert «Не удалось загрузить сабов: SubagentLoader response mismatch…»
    loadSubagentSessionsMock.mockReset();
    loadSubagentSessionsMock.mockImplementationOnce(async (ids) =>
      fixtureLoadsFor([...ids].reverse()),
    );

    seedSession(makeSessionDetails(sess99));
    render(<SessionPane />);
    fireEvent.click(screen.getByRole('button', { name: 'Сабы' }));

    await waitFor(() => {
      const alertText = screen.getByRole('alert').textContent ?? '';
      expect(alertText.startsWith('Не удалось загрузить сабов: SubagentLoader response mismatch')).toBe(
        true,
      );
    });
  });

  it('T7.15.6: клик по шагу обновляет selectedStepIdx и оставляет вкладку «Сабы»; React.StrictMode делает одну загрузку', async () => {
    const sess99 = FIXTURE.sessions[findCase('99115745').parent];
    loadSubagentSessionsMock.mockImplementation(async (ids) => fixtureLoadsFor(ids));

    // 1. Клик по шагу из «Сабы» выбирает шаг в store, но остаётся на вкладке «Сабы»
    seedSession(makeSessionDetails(sess99));
    const r1 = render(<SessionPane />);
    fireEvent.click(screen.getByRole('button', { name: 'Сабы' }));
    await waitFor(() => {
      expect(screen.getByText('Сабов 4 · нужно посмотреть 3 · ошибок чтения 0')).toBeTruthy();
    });
    expect(useSessionStore.getState().selectedStepIdx).toBeNull();

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Шаг 22: AOI check_all_subagents — охвачено сабов: 4; ответ сохранён в файл, прочитан на шаге 24',
      }),
    );
    expect(useSessionStore.getState().selectedStepIdx).toBe(22);
    expect(screen.getByRole('button', { name: 'Сабы' }).getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('region', { name: 'Проверка оркестратора' })).toBeTruthy();
    expect(screen.queryByTestId('stream')).toBeNull();

    const cards = document.querySelectorAll<HTMLDetailsElement>('details.subagent-card');
    cards[3].open = true;
    fireEvent.click(
      within(cards[3]).getByRole('button', {
        name: 'Сигнал: нет блока aoi-report (шаг саба 3) — В задании саба есть контракт aoi-report, а в последнем отчёте блока нет',
      }),
    );
    expect(useSessionStore.getState().selectedStepIdx).toBe(18);
    expect(screen.getByRole('button', { name: 'Сабы' }).getAttribute('aria-pressed')).toBe('true');
    r1.unmount();

    // 2. React.StrictMode → ровно одна загрузка
    loadSubagentSessionsMock.mockClear();
    useSessionStore.setState(useSessionStore.getInitialState(), true);
    seedSession(makeSessionDetails(sess99));
    render(
      <React.StrictMode>
        <SessionPane />
      </React.StrictMode>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Сабы' }));
    await waitFor(() => {
      expect(screen.getByText('Сабов 4 · нужно посмотреть 3 · ошибок чтения 0')).toBeTruthy();
    });
    expect(loadSubagentSessionsMock).toHaveBeenCalledTimes(1);
  });
});

// ============================================================================
// §7.16. useOrchestratorReview (renderHook, §3)
// ============================================================================

describe('§7.16: useOrchestratorReview (§3)', () => {
  it('T7.16.1: idle без active, loading до ответа при active=true, затем success; повторный false→true не перезагружает', async () => {
    const c99 = findCase('99115745');
    const details = makeSessionDetails(FIXTURE.sessions[c99.parent]);
    const def = makeDeferred<SubagentLoad[]>();
    loadSubagentSessionsMock.mockReturnValueOnce(def.promise);

    const { result, rerender } = renderHook(
      ({ active }) => useOrchestratorReview(details, active),
      { initialProps: { active: false } },
    );

    expect(result.current.state).toEqual({ status: 'idle' });
    expect(loadSubagentSessionsMock).not.toHaveBeenCalled();

    rerender({ active: true });
    expect(result.current.state).toEqual({ status: 'loading' });
    expect(loadSubagentSessionsMock).toHaveBeenCalledTimes(1);

    const expectedIds = details.subagents!.subagents.map((s) => s.conversation_id);
    await act(async () => {
      def.resolve(fixtureLoadsFor(expectedIds));
      await def.promise;
    });

    await waitFor(() => {
      expect(result.current.state.status).toBe('success');
    });
    if (result.current.state.status === 'success') {
      expect(result.current.state.review).toEqual(c99.expect);
    }

    rerender({ active: false });
    rerender({ active: true });
    expect(loadSubagentSessionsMock).toHaveBeenCalledTimes(1);
    expect(result.current.state.status).toBe('success');
  });

  it('T7.16.2: retry во время загрузки — более ранний ответ, пришедший позже, игнорируется; ответ после unmount игнорируется', async () => {
    const c99 = findCase('99115745');
    const details = makeSessionDetails(FIXTURE.sessions[c99.parent]);
    const ids = details.subagents!.subagents.map((s) => s.conversation_id);

    const first = makeDeferred<SubagentLoad[]>();
    const second = makeDeferred<SubagentLoad[]>();
    const third = makeDeferred<SubagentLoad[]>();
    loadSubagentSessionsMock
      .mockReturnValueOnce(first.promise)
      .mockReturnValueOnce(second.promise)
      .mockReturnValueOnce(third.promise);

    const { result, unmount } = renderHook(() => useOrchestratorReview(details, true));
    expect(result.current.state).toEqual({ status: 'loading' });
    expect(loadSubagentSessionsMock).toHaveBeenCalledTimes(1);

    // retry во время первой загрузки
    act(() => result.current.retry());
    expect(result.current.state).toEqual({ status: 'loading' });
    expect(loadSubagentSessionsMock).toHaveBeenCalledTimes(2);

    // Второй ответ приходит первым (первый саб not_found → needs_attention = 4)
    await act(async () => {
      second.resolve(fixtureLoadsFor(ids, new Set([ids[0]])));
      await second.promise;
    });
    await waitFor(() => {
      expect(result.current.state.status).toBe('success');
    });
    expect(
      result.current.state.status === 'success' ? result.current.state.review.summary.needs_attention : -1,
    ).toBe(4);

    // Первый (устаревший) ответ приходит позже (все ok → было бы needs_attention = 3) — не должен переписать state
    await act(async () => {
      first.resolve(fixtureLoadsFor(ids));
      await first.promise;
      await new Promise((r) => setTimeout(r, 0));
    });
    expect(result.current.state.status).toBe('success');
    expect(
      result.current.state.status === 'success' ? result.current.state.review.summary.needs_attention : -1,
    ).toBe(4);

    // Ответ после unmount игнорируется без ошибок
    act(() => result.current.retry());
    expect(loadSubagentSessionsMock).toHaveBeenCalledTimes(3);
    unmount();
    await act(async () => {
      third.resolve(fixtureLoadsFor(ids));
      await third.promise;
      await new Promise((r) => setTimeout(r, 0));
    });
  });

  it('T7.16.3: details.subagents === undefined → idle без вызовов; ошибка не-Error → String(err); StrictMode на монтировании → одна загрузка', async () => {
    const sess99 = FIXTURE.sessions[findCase('99115745').parent];
    const detailsNoSub = makeSessionDetails(sess99, { subagents: undefined });

    const r1 = renderHook(() => useOrchestratorReview(detailsNoSub, true));
    expect(r1.result.current.state).toEqual({ status: 'idle' });
    expect(loadSubagentSessionsMock).not.toHaveBeenCalled();
    act(() => r1.result.current.retry());
    expect(r1.result.current.state).toEqual({ status: 'idle' });
    expect(loadSubagentSessionsMock).not.toHaveBeenCalled();
    r1.unmount();

    // Ошибка не-Error (строка и число) → String(err)
    const details = makeSessionDetails(sess99);
    loadSubagentSessionsMock.mockRejectedValueOnce('disk offline').mockRejectedValueOnce(503);

    const r2 = renderHook(() => useOrchestratorReview(details, true));
    await waitFor(() => {
      expect(r2.result.current.state).toEqual({ status: 'error', message: 'disk offline' });
    });

    act(() => r2.result.current.retry());
    await waitFor(() => {
      expect(r2.result.current.state).toEqual({ status: 'error', message: '503' });
    });
    r2.unmount();

    // React.StrictMode при монтировании сразу с active=true → одна загрузка (§3.4)
    loadSubagentSessionsMock.mockReset();
    loadSubagentSessionsMock.mockImplementation(async (ids) => fixtureLoadsFor(ids));
    const r3 = renderHook(() => useOrchestratorReview(details, true), {
      wrapper: React.StrictMode,
    });
    await waitFor(() => {
      expect(r3.result.current.state.status).toBe('success');
    });
    expect(loadSubagentSessionsMock).toHaveBeenCalledTimes(1);
    r3.unmount();
  });
});

// ============================================================================
// §7.17. App.css — стили вкладки «Сабы» (§6)
// ============================================================================

describe('§7.17: App.css — правила вкладки «Сабы» (§6)', () => {
  const css = readFileSync(resolve(process.cwd(), 'src/App.css'), 'utf8');
  const rule = (selector: string): string => {
    const esc = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const m = new RegExp(`(?:^|[}\\s])${esc}\\s*\\{([^}]*)\\}`, 'm').exec(css);
    return m ? m[1] : '';
  };

  it('T7.17.1: .layout > section > .subagents-panel, pre, ul, button.audit-row и .subagent-card (обычная и data-attention)', () => {
    const panel = rule('.layout > section > .subagents-panel');
    expect(panel).toMatch(/flex\s*:\s*1\s+1\s+0%/);
    expect(panel).toMatch(/min-height\s*:\s*0/);
    expect(panel).toMatch(/overflow\s*:\s*auto/);

    const pre = rule('.subagents-panel pre');
    expect(pre).toMatch(/white-space\s*:\s*pre-wrap/);
    expect(pre).toMatch(/overflow-wrap\s*:\s*anywhere/);

    const ul = rule('.subagents-panel ul');
    expect(ul).toMatch(/list-style\s*:\s*none/);
    expect(ul).toMatch(/padding\s*:\s*0/);

    const btn = rule('.subagents-panel button.audit-row');
    expect(btn).toMatch(/font\s*:\s*inherit/);

    const card = rule('.subagent-card');
    expect(card).toMatch(/margin\s*:\s*0\s+0\s+6px/);
    expect(card).toMatch(/padding\s*:\s*4px\s+8px/);
    expect(card).toMatch(/border\s*:\s*1px\s+solid\s+var\(--aoi-border\)/);
    expect(card).toMatch(/border-radius\s*:\s*4px/);
    expect(card).toMatch(/background\s*:\s*var\(--aoi-bg-panel\)/);
    expect(card).toMatch(/overflow-wrap\s*:\s*anywhere/);

    const attn = rule('.subagent-card[data-attention="true"]');
    expect(attn).toMatch(/border-left\s*:\s*3px\s+solid\s+var\(--aoi-cancelled\)/);
  });
});
