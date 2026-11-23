// @vitest-environment jsdom
import '../../../tests/_guard.mjs';
// Тесты шага 10.1-C2 (§8 ТЗ docs/tasks/step_10.1c2_tz.md):
// - §8.1: delegate_count в orchestratorReview.ts (§1);
// - §8.2: siblingDbPath в useSessionStore.ts (§2.2);
// - §8.3: openLinkedSession в useSessionStore.ts (§2.3);
// - §8.4: сброс openView в useSessionStore.ts (§2.4);
// - §8.5: прокрутка StepStream к выбранному шагу (§3);
// - §8.6: SessionPane — начальная вкладка по openView и ссылка «Родительская сессия» (§4);
// - §8.7: subagentsView.ts — subStepLinks, openable, строка посредника (§5);
// - §8.8: SubagentsPanel.tsx — кнопки перехода и клики в стор (§6);
// - §8.9: сквозной переход в режиме списка и в режиме файла (SessionPane + настоящий StepStream);
// - §8.10: правило .session-jump в App.css (§7).
// SYNTHETIC-FIXTURE: изменённые копии реальных данных tests/fixtures/orchestrator101_real.json,
// обёртки SessionDetails и синтетические массивы шагов makeSteps для покрытия граничных веток;
// спецификация: docs/tasks/step_10.1c2_tz.md §1–§8.

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { makeSteps, mockLayout, VIEWPORT_HEIGHT } from '../../../tests/_stream_helpers';

vi.mock('../../services/ipcClient', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../services/ipcClient')>();
  return {
    ...actual,
    loadSubagentSessions: vi.fn<typeof actual.loadSubagentSessions>(),
    loadSessionDetails: vi.fn<typeof actual.loadSessionDetails>(),
    openSessionDb: vi.fn<typeof actual.openSessionDb>(),
  };
});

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
  type OrchestratorReview,
  type OrchestratorSession,
} from '../../analysis/orchestratorReview';
import {
  IpcCommandError,
  loadSessionDetails,
  loadSubagentSessions,
  openSessionDb,
} from '../../services/ipcClient';
import type { SubagentLoad } from '../../services/orchestratorReviewLoader';
import {
  siblingDbPath,
  useSessionStore,
  type SessionTarget,
  type SessionView,
} from '../../store/useSessionStore';
import type { SessionDetails, SubagentLinks } from '../../types/sessions';
import { SessionPane } from '../session/SessionPane';
import { ROW_STRIDE } from '../stream/StepRow';
import { StepStream } from '../stream/StepStream';
import { SubagentsPanel } from './SubagentsPanel';
import { buildSubagentsView, subStepLinks } from './subagentsView';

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
const loadSessionDetailsMock = vi.mocked(loadSessionDetails);
const openSessionDbMock = vi.mocked(openSessionDb);

const st = () => useSessionStore.getState();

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

// SYNTHETIC-FIXTURE: сборка SessionDetails из реальной сессии фикстуры для стора и SessionPane, спецификация: step_10.1c2_tz.md §2, §4, §8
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

function fixtureLoadsFor(ids: readonly string[]): SubagentLoad[] {
  return ids.map((id) => {
    const sess = FIXTURE.sessions[id];
    if (!sess) {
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

/** Подмена вёрстки ленты в jsdom (§8): mockLayout + scrollHeight у role="list" + HTMLElement.prototype.scrollTo. */
function mockStreamLayout(): () => void {
  const restoreBase = mockLayout();
  const savedElScrollHeight = Object.getOwnPropertyDescriptor(Element.prototype, 'scrollHeight');
  const savedHtmlScrollHeight = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'scrollHeight');
  const savedScrollTo = HTMLElement.prototype.scrollTo;

  const scrollHeightOf = function (this: Element): number {
    return this.getAttribute('role') === 'list' ? 1_000_000 : 0;
  };
  Object.defineProperty(Element.prototype, 'scrollHeight', {
    configurable: true,
    get: scrollHeightOf,
  });
  Object.defineProperty(HTMLElement.prototype, 'scrollHeight', {
    configurable: true,
    get: scrollHeightOf,
  });
  HTMLElement.prototype.scrollTo = function (
    this: HTMLElement,
    arg1?: ScrollToOptions | number,
    arg2?: number,
  ) {
    const top =
      typeof arg1 === 'number'
        ? (arg2 ?? 0)
        : typeof arg1 === 'object' && arg1 !== null && typeof arg1.top === 'number'
          ? arg1.top
          : 0;
    this.scrollTop = top;
    fireEvent.scroll(this);
  } as typeof HTMLElement.prototype.scrollTo;

  return () => {
    if (savedElScrollHeight) {
      Object.defineProperty(Element.prototype, 'scrollHeight', savedElScrollHeight);
    } else {
      delete (Element.prototype as unknown as Record<string, unknown>).scrollHeight;
    }
    if (savedHtmlScrollHeight) {
      Object.defineProperty(HTMLElement.prototype, 'scrollHeight', savedHtmlScrollHeight);
    } else {
      delete (HTMLElement.prototype as unknown as Record<string, unknown>).scrollHeight;
    }
    HTMLElement.prototype.scrollTo = savedScrollTo;
    restoreBase();
  };
}

function parentDd(): HTMLElement {
  const pane = screen.getByRole('region', { name: 'Выбранная сессия' });
  const dt = within(pane).getByText('Родительская сессия', { selector: 'dt' });
  const dd = dt.nextElementSibling;
  if (!(dd instanceof HTMLElement) || dd.tagName !== 'DD') {
    throw new Error('Ожидался элемент <dd> сразу после <dt>Родительская сессия</dt>');
  }
  return dd;
}

beforeEach(() => {
  loadSubagentSessionsMock.mockReset();
  loadSessionDetailsMock.mockReset();
  openSessionDbMock.mockReset();
  useSessionStore.setState(useSessionStore.getInitialState(), true);
});

afterEach(() => {
  cleanup();
});

// ============================================================================
// §8.1. orchestratorReview.ts — delegate_count (§1)
// ============================================================================

describe('§8.1: delegate_count (§1)', () => {
  it('T8.1.1: реальная фикстура — у сабов 16d2fec1 delegate_count = 1, у остальных = 0, поле последнее в ReviewSub', () => {
    expect(FIXTURE.cases).toHaveLength(6);

    for (const c of FIXTURE.cases) {
      const parent = FIXTURE.sessions[c.parent];
      const review = buildOrchestratorReview(parent, buildFixtureChildren(c));
      const isMediatorCase = c.parent.startsWith('16d2fec1');

      expect(review.subs.length).toBeGreaterThan(0);
      for (const sub of review.subs) {
        const subSess = FIXTURE.sessions[sub.id];
        const expectedCount = isMediatorCase ? 1 : 0;
        expect(sub.delegate_count, `${c.parent.slice(0, 8)}/${sub.id.slice(0, 8)}`).toBe(expectedCount);
        expect(sub.delegate_count, 'равно числу связей загруженной сессии саба').toBe(
          subSess.subagents.subagents.length,
        );
        expect(Object.keys(sub).at(-1), 'delegate_count — последнее поле ReviewSub').toBe(
          'delegate_count',
        );
      }
      expect(review, c.parent.slice(0, 8)).toEqual(c.expect);
      expect(JSON.stringify(review), c.parent.slice(0, 8)).toBe(JSON.stringify(c.expect));
    }
  });

  it('T8.1.2: not_found, отсутствие в карте children и error → delegate_count === null (у загруженного соседа 1)', () => {
    const c16 = findCase('16d2fec1');
    const parent = FIXTURE.sessions[c16.parent];
    const [sub0Id, sub1Id] = parent.subagents.subagents.map((s) => s.conversation_id);

    // 1. status: 'not_found'
    const reviewNotFound = buildOrchestratorReview(
      parent,
      buildFixtureChildren(c16, new Map([[sub0Id, { status: 'not_found' }]])),
    );
    expect(reviewNotFound.subs[0].state).toBe('not_found');
    expect(reviewNotFound.subs[0].delegate_count).toBeNull();
    expect(reviewNotFound.subs[1].state).toBe('loaded');
    expect(reviewNotFound.subs[1].delegate_count).toBe(1);

    // 2. id отсутствует в карте children
    const childrenMissing = buildFixtureChildren(c16);
    childrenMissing.delete(sub0Id);
    const reviewMissing = buildOrchestratorReview(parent, childrenMissing);
    expect(reviewMissing.subs[0].state).toBe('not_found');
    expect(reviewMissing.subs[0].delegate_count).toBeNull();
    expect(reviewMissing.subs[1].delegate_count).toBe(1);

    // 3. status: 'error'
    const reviewError = buildOrchestratorReview(
      parent,
      buildFixtureChildren(c16, new Map([[sub1Id, { status: 'error', message: 'db: locked' }]])),
    );
    expect(reviewError.subs[0].delegate_count).toBe(1);
    expect(reviewError.subs[1].state).toBe('error');
    expect(reviewError.subs[1].delegate_count).toBeNull();
  });

  it('T8.1.3: дубль связи в загруженной сессии саба → delegate_count = 2 (без удаления повторов и без загрузки базы делегата)', () => {
    // SYNTHETIC-FIXTURE: копия сессии саба 16d2fec1 с дублем связи в subagents.subagents и без базы делегата в children, спецификация: step_10.1c2_tz.md §1, §8.1
    const c16 = findCase('16d2fec1');
    const parent = FIXTURE.sessions[c16.parent];
    const sub0Id = parent.subagents.subagents[0].conversation_id;
    const sub0Clone = cloneSession(FIXTURE.sessions[sub0Id]);
    const originalLink = sub0Clone.subagents.subagents[0];
    sub0Clone.subagents.subagents = [originalLink, structuredClone(originalLink)];

    const children = new Map<string, ChildLoad>([
      [sub0Id, { status: 'ok', steps: sub0Clone.steps, subagents: sub0Clone.subagents }],
      // Базу делегата специально не кладём в children: delegate_count берётся из subagents.subagents.length, а не из загруженных делегатов
    ]);
    const review = buildOrchestratorReview(parent, children);
    expect(review.subs[0].state).toBe('loaded');
    expect(review.subs[0].delegate_count).toBe(2);
    expect(review.subs[1].delegate_count).toBeNull();
  });
});

// ============================================================================
// §8.2. useSessionStore.ts — siblingDbPath (§2.2)
// ============================================================================

describe('§8.2: siblingDbPath (§2.2)', () => {
  it('T8.2.1: все примеры §2.2, смешанные разделители, путь без разделителя и с разделителем в начале', () => {
    expect(siblingDbPath('F:\\AI\\b\\orch.db', 's')).toBe('F:\\AI\\b\\s.db');
    expect(siblingDbPath('C:/x/y/orch.db', 's')).toBe('C:/x/y/s.db');
    expect(siblingDbPath('C:/x\\y/orch.db', 's')).toBe('C:/x\\y/s.db');
    expect(siblingDbPath('C:/x/y\\orch.db', 's')).toBe('C:/x/y\\s.db');
    expect(siblingDbPath('orch.db', 's')).toBe('s.db');
    expect(siblingDbPath('\\orch.db', 's')).toBe('\\s.db');
    expect(siblingDbPath('/orch.db', 's')).toBe('/s.db');
    expect(siblingDbPath('', 's')).toBe('s.db');
    expect(
      siblingDbPath(
        'F:\\AI\\sessions\\fbb4319e-3659-4ada-b890-193eb071126a.db',
        '4cf8d191-f8a7-4991-9f1b-32d8352402fc',
      ),
    ).toBe('F:\\AI\\sessions\\4cf8d191-f8a7-4991-9f1b-32d8352402fc.db');
  });
});

// ============================================================================
// §8.3. useSessionStore.ts — openLinkedSession (§2.3)
// ============================================================================

describe('§8.3: openLinkedSession (стор без React, §2.3)', () => {
  const fbbCase = findCase('fbb4319e');
  const parentSess = FIXTURE.sessions[fbbCase.parent];
  const sub0Id = parentSess.subagents.subagents[0].conversation_id;
  const sub1Id = parentSess.subagents.subagents[1].conversation_id;
  const sub0Sess = FIXTURE.sessions[sub0Id];
  const sub1Sess = FIXTURE.sessions[sub1Id];

  it('T8.3.1: режим списка — синхронный set (§2.3.2), вызов loadSessionDetails([id]), итоговый set (§2.3.6)', async () => {
    const parentDetails = makeSessionDetails(parentSess);
    const sub0Details = makeSessionDetails(sub0Sess, { parent_cascade_id: parentSess.cascade_id });

    // Исходно есть выбранный шаг, ошибка, чужой openedFile и openView = 'audit'
    useSessionStore.setState({
      selectedId: parentSess.cascade_id,
      openedFile: { path: 'F:\\other\\foreign.db', cascadeId: 'foreign-id' },
      details: parentDetails,
      detailsStatus: 'success',
      detailsError: { message: 'old error', code: 'old' },
      selectedStepIdx: 18,
      openView: 'audit',
    });
    const epochBefore = st().requestEpoch;
    const listEpochBefore = st().listEpoch;

    const def = makeDeferred<SessionDetails>();
    loadSessionDetailsMock.mockReturnValueOnce(def.promise);

    let setCount = 0;
    const unsub = useSessionStore.subscribe(() => {
      setCount += 1;
    });

    const p = st().openLinkedSession(sub0Id, { stepIdx: 35, view: 'stream' });

    // §2.3.2: ровно один синхронный set до ответа, все поля сброшены
    expect(setCount).toBe(1);
    expect(st().requestEpoch).toBe(epochBefore + 1);
    expect(st().listEpoch).toBe(listEpochBefore);
    expect(st().selectedId).toBe(sub0Id);
    expect(st().openedFile).toBeNull();
    expect(st().details).toBeNull();
    expect(st().detailsStatus).toBe('loading');
    expect(st().detailsError).toBeNull();
    expect(st().selectedStepIdx).toBeNull();
    expect(st().openView).toBe('stream');

    // §2.3.3: loadSessionDetails вызван ровно с одним аргументом [id]
    expect(loadSessionDetailsMock).toHaveBeenCalledTimes(1);
    expect(loadSessionDetailsMock.mock.calls[0]).toEqual([sub0Id]);
    expect(loadSessionDetailsMock.mock.calls[0]).toHaveLength(1);
    expect(openSessionDbMock).not.toHaveBeenCalled();

    // §2.3.6: успех → ровно один set со всеми полями
    setCount = 0;
    def.resolve(sub0Details);
    await p;
    unsub();

    expect(setCount).toBe(1);
    expect(st().selectedId).toBe(sub0Id);
    expect(st().openedFile).toBeNull();
    expect(st().details).toBe(sub0Details);
    expect(st().detailsStatus).toBe('success');
    expect(st().detailsError).toBeNull();
    expect(st().selectedStepIdx).toBe(35);
    expect(st().openView).toBe('stream');
  });

  it('T8.3.2: stepIdx (null, 0, существующий, отсутствующий), view (subagents, audit, files), openView=stream во время загрузки и после ошибки', async () => {
    const sub0Details = makeSessionDetails(sub0Sess, { parent_cascade_id: parentSess.cascade_id });
    const parentDetails = makeSessionDetails(parentSess);

    // 1. stepIdx = null, view = 'subagents'; во время загрузки openView === 'stream', после успеха 'subagents'
    const d1 = makeDeferred<SessionDetails>();
    loadSessionDetailsMock.mockReturnValueOnce(d1.promise);
    const p1 = st().openLinkedSession(parentSess.cascade_id, { stepIdx: null, view: 'subagents' });
    expect(st().openView).toBe('stream');
    d1.resolve(parentDetails);
    await p1;
    expect(st().selectedStepIdx).toBeNull();
    expect(st().openView).toBe('subagents');

    // 2. stepIdx = 0 (существует в sub0Sess), view = 'audit'
    loadSessionDetailsMock.mockResolvedValueOnce(sub0Details);
    await st().openLinkedSession(sub0Id, { stepIdx: 0, view: 'audit' });
    expect(st().selectedStepIdx).toBe(0);
    expect(st().openView).toBe('audit');

    // 3. stepIdx отсутствует в сессии → null; view = 'files'
    loadSessionDetailsMock.mockResolvedValueOnce(sub0Details);
    await st().openLinkedSession(sub0Id, { stepIdx: 9999, view: 'files' });
    expect(st().selectedStepIdx).toBeNull();
    expect(st().openView).toBe('files');

    // 4. При view: 'subagents' ошибка оставляет openView = 'stream'
    const dErr = makeDeferred<SessionDetails>();
    loadSessionDetailsMock.mockReturnValueOnce(dErr.promise);
    const pErr = st().openLinkedSession(parentSess.cascade_id, { stepIdx: null, view: 'subagents' });
    expect(st().openView).toBe('stream');
    dErr.reject(new IpcCommandError('io failed', 'io'));
    await pErr;
    expect(st().detailsStatus).toBe('error');
    expect(st().openView).toBe('stream');
    expect(st().selectedStepIdx).toBeNull();
  });

  it('T8.3.3: режим файла (соседний путь, новый openedFile, без loadSessionDetails); чужой файл и details===null → режим списка', async () => {
    const orchPath = `F:\\AI\\sessions\\${parentSess.cascade_id}.db`;
    const sub0Path = `F:\\AI\\sessions\\${sub0Id}.db`;
    const parentDetails = makeSessionDetails(parentSess);
    const sub0Details = makeSessionDetails(sub0Sess, { parent_cascade_id: parentSess.cascade_id });

    // 1. Режим файла: openedFile.cascadeId === details.cascade_id
    useSessionStore.setState({
      selectedId: parentSess.cascade_id,
      openedFile: { path: orchPath, cascadeId: parentSess.cascade_id },
      details: parentDetails,
      detailsStatus: 'success',
      selectedStepIdx: 10,
    });
    const dFile = makeDeferred<SessionDetails>();
    openSessionDbMock.mockReturnValueOnce(dFile.promise);

    const pFile = st().openLinkedSession(sub0Id, { stepIdx: 13, view: 'stream' });
    expect(st().openedFile).toBeNull();
    expect(openSessionDbMock).toHaveBeenCalledTimes(1);
    expect(openSessionDbMock).toHaveBeenLastCalledWith(sub0Path);
    expect(loadSessionDetailsMock).not.toHaveBeenCalled();

    dFile.resolve(sub0Details);
    await pFile;
    expect(st().detailsStatus).toBe('success');
    expect(st().details).toBe(sub0Details);
    expect(st().openedFile).toEqual({ path: sub0Path, cascadeId: sub0Id });
    expect(st().selectedStepIdx).toBe(13);
    expect(st().openView).toBe('stream');

    // 2. Файл другой сессии (openedFile.cascadeId !== details.cascade_id) → режим списка
    openSessionDbMock.mockClear();
    loadSessionDetailsMock.mockClear();
    useSessionStore.setState({
      openedFile: { path: orchPath, cascadeId: 'other-cascade-id' },
      details: sub0Details,
      detailsStatus: 'success',
    });
    loadSessionDetailsMock.mockResolvedValueOnce(parentDetails);
    await st().openLinkedSession(parentSess.cascade_id, { stepIdx: null, view: 'subagents' });
    expect(openSessionDbMock).not.toHaveBeenCalled();
    expect(loadSessionDetailsMock).toHaveBeenCalledTimes(1);
    expect(loadSessionDetailsMock.mock.calls[0]).toEqual([parentSess.cascade_id]);
    expect(st().openedFile).toBeNull();
    expect(st().openView).toBe('subagents');

    // 3. openedFile !== null, но details === null → режим списка
    openSessionDbMock.mockClear();
    loadSessionDetailsMock.mockClear();
    useSessionStore.setState({
      openedFile: { path: orchPath, cascadeId: parentSess.cascade_id },
      details: null,
      detailsStatus: 'error',
    });
    loadSessionDetailsMock.mockResolvedValueOnce(sub0Details);
    await st().openLinkedSession(sub0Id, { stepIdx: 2, view: 'stream' });
    expect(openSessionDbMock).not.toHaveBeenCalled();
    expect(loadSessionDetailsMock).toHaveBeenCalledTimes(1);
    expect(loadSessionDetailsMock.mock.calls[0]).toEqual([sub0Id]);
    expect(st().openedFile).toBeNull();
    expect(st().selectedStepIdx).toBe(2);
  });

  it('T8.3.4: response_mismatch в обоих режимах, IpcCommandError с кодом, Error без кода и не-Error', async () => {
    const parentDetails = makeSessionDetails(parentSess);
    const sub1Details = makeSessionDetails(sub1Sess);

    // 1. response_mismatch в режиме списка
    loadSessionDetailsMock.mockResolvedValueOnce(sub1Details);
    await st().openLinkedSession(sub0Id, { stepIdx: 35, view: 'subagents' });
    expect(st().details).toBeNull();
    expect(st().detailsStatus).toBe('error');
    expect(st().detailsError).toEqual({
      message: `session response mismatch: requested ${sub0Id}, got ${sub1Id}`,
      code: 'response_mismatch',
    });
    expect(st().openedFile).toBeNull();
    expect(st().selectedStepIdx).toBeNull();
    expect(st().openView).toBe('stream');

    // 2. response_mismatch в режиме файла
    useSessionStore.setState({
      selectedId: parentSess.cascade_id,
      openedFile: { path: `F:\\dir\\${parentSess.cascade_id}.db`, cascadeId: parentSess.cascade_id },
      details: parentDetails,
      detailsStatus: 'success',
    });
    openSessionDbMock.mockResolvedValueOnce(sub1Details);
    await st().openLinkedSession(sub0Id, { stepIdx: 35, view: 'subagents' });
    expect(st().details).toBeNull();
    expect(st().detailsStatus).toBe('error');
    expect(st().detailsError).toEqual({
      message: `session response mismatch: requested ${sub0Id}, got ${sub1Id}`,
      code: 'response_mismatch',
    });
    expect(st().openedFile).toBeNull();
    expect(st().selectedStepIdx).toBeNull();
    expect(st().openView).toBe('stream');

    // 3. IpcCommandError с кодом
    loadSessionDetailsMock.mockRejectedValueOnce(new IpcCommandError('db missing', 'session_not_found'));
    await st().openLinkedSession(sub0Id, { stepIdx: null, view: 'stream' });
    expect(st().details).toBeNull();
    expect(st().detailsStatus).toBe('error');
    expect(st().detailsError).toEqual({ message: 'db missing', code: 'session_not_found' });

    // 4. Обычная Error без кода
    loadSessionDetailsMock.mockRejectedValueOnce(new Error('disk offline'));
    await st().openLinkedSession(sub0Id, { stepIdx: null, view: 'stream' });
    expect(st().details).toBeNull();
    expect(st().detailsStatus).toBe('error');
    expect(st().detailsError).toEqual({ message: 'disk offline', code: null });

    // 5. Не-Error (строка) → String(err), code: null
    loadSessionDetailsMock.mockRejectedValueOnce('raw failure');
    await st().openLinkedSession(sub0Id, { stepIdx: null, view: 'stream' });
    expect(st().details).toBeNull();
    expect(st().detailsStatus).toBe('error');
    expect(st().detailsError).toEqual({ message: 'raw failure', code: null });
  });

  it('T8.3.5: epoch guard — поздний успех/ошибка раннего перехода и ответ после selectSession/openDbFile/clearSelection/reset игнорируются', async () => {
    const sub0Details = makeSessionDetails(sub0Sess);
    const sub1Details = makeSessionDetails(sub1Sess);
    const parentDetails = makeSessionDetails(parentSess);

    // 1. Два openLinkedSession: второй успешен, первый отвечает успехом позже
    const d1 = makeDeferred<SessionDetails>();
    const d2 = makeDeferred<SessionDetails>();
    loadSessionDetailsMock.mockReturnValueOnce(d1.promise).mockReturnValueOnce(d2.promise);

    const p1 = st().openLinkedSession(sub0Id, { stepIdx: 35, view: 'audit' });
    const p2 = st().openLinkedSession(sub1Id, { stepIdx: 21, view: 'subagents' });

    d2.resolve(sub1Details);
    await p2;
    expect(st().selectedId).toBe(sub1Id);
    expect(st().details).toBe(sub1Details);
    expect(st().selectedStepIdx).toBe(21);
    expect(st().openView).toBe('subagents');

    d1.resolve(sub0Details);
    await p1;
    expect(st().selectedId).toBe(sub1Id);
    expect(st().details).toBe(sub1Details);
    expect(st().detailsStatus).toBe('success');
    expect(st().selectedStepIdx).toBe(21);
    expect(st().openView).toBe('subagents');

    // 2. Два openLinkedSession: второй успешен, первый падает позже
    const d3 = makeDeferred<SessionDetails>();
    const d4 = makeDeferred<SessionDetails>();
    loadSessionDetailsMock.mockReturnValueOnce(d3.promise).mockReturnValueOnce(d4.promise);

    const p3 = st().openLinkedSession(sub0Id, { stepIdx: 13, view: 'stream' });
    const p4 = st().openLinkedSession(sub1Id, { stepIdx: 9, view: 'files' });

    d4.resolve(sub1Details);
    await p4;
    d3.reject(new IpcCommandError('late error', 'db'));
    await p3;

    expect(st().detailsStatus).toBe('success');
    expect(st().detailsError).toBeNull();
    expect(st().details).toBe(sub1Details);
    expect(st().selectedStepIdx).toBe(9);
    expect(st().openView).toBe('files');

    // 3. Ответ openLinkedSession, пришедший после selectSession, игнорируется (и успех, и ошибка)
    const dLink = makeDeferred<SessionDetails>();
    const dSel = makeDeferred<SessionDetails>();
    loadSessionDetailsMock.mockReturnValueOnce(dLink.promise).mockReturnValueOnce(dSel.promise);

    const pLink = st().openLinkedSession(sub0Id, { stepIdx: 35, view: 'subagents' });
    const pSel = st().selectSession(parentSess.cascade_id);

    dSel.resolve(parentDetails);
    await pSel;
    expect(st().selectedId).toBe(parentSess.cascade_id);
    expect(st().details).toBe(parentDetails);
    expect(st().openView).toBe('stream');

    dLink.resolve(sub0Details);
    await pLink;
    expect(st().selectedId).toBe(parentSess.cascade_id);
    expect(st().details).toBe(parentDetails);
    expect(st().selectedStepIdx).toBeNull();
    expect(st().openView).toBe('stream');

    // 4. Поздняя ошибка openLinkedSession после selectSession игнорируется
    const dLinkErr = makeDeferred<SessionDetails>();
    loadSessionDetailsMock.mockReturnValueOnce(dLinkErr.promise).mockResolvedValueOnce(parentDetails);
    const pLinkErr = st().openLinkedSession(sub0Id, { stepIdx: 35, view: 'subagents' });
    await st().selectSession(parentSess.cascade_id);
    dLinkErr.reject(new Error('late link err'));
    await pLinkErr;
    expect(st().detailsStatus).toBe('success');
    expect(st().details).toBe(parentDetails);
    expect(st().detailsError).toBeNull();

    // 5. Поздний ответ после openDbFile игнорируется
    const dAfterOpen = makeDeferred<SessionDetails>();
    loadSessionDetailsMock.mockReturnValueOnce(dAfterOpen.promise);
    openSessionDbMock.mockResolvedValueOnce(parentDetails);
    const pAfterOpen = st().openLinkedSession(sub0Id, { stepIdx: 35, view: 'subagents' });
    await st().openDbFile(`F:\\archive\\${parentSess.cascade_id}.db`);
    dAfterOpen.resolve(sub0Details);
    await pAfterOpen;
    expect(st().selectedId).toBe(parentSess.cascade_id);
    expect(st().details).toBe(parentDetails);
    expect(st().openedFile).toEqual({
      path: `F:\\archive\\${parentSess.cascade_id}.db`,
      cascadeId: parentSess.cascade_id,
    });
    expect(st().openView).toBe('stream');

    // 6. Поздний ответ после clearSelection и после reset игнорируется.
    // Правка верификатора: после openDbFile открыт файл родителя → переход идёт через соседний файл (§2.3.1)
    const dClear = makeDeferred<SessionDetails>();
    openSessionDbMock.mockReturnValueOnce(dClear.promise);
    const pClear = st().openLinkedSession(sub0Id, { stepIdx: 35, view: 'subagents' });
    expect(openSessionDbMock).toHaveBeenLastCalledWith(`F:\\archive\\${sub0Id}.db`);
    expect(openSessionDbMock.mock.results.at(-1)?.value).toBe(dClear.promise);
    st().clearSelection();
    dClear.resolve(sub0Details);
    await pClear;
    expect(st().detailsStatus).toBe('idle');
    expect(st().details).toBeNull();
    expect(st().openView).toBe('stream');

    // После clearSelection файла нет → режим списка
    const dReset = makeDeferred<SessionDetails>();
    loadSessionDetailsMock.mockReturnValueOnce(dReset.promise);
    const pReset = st().openLinkedSession(sub0Id, { stepIdx: 35, view: 'subagents' });
    expect(loadSessionDetailsMock.mock.results.at(-1)?.value).toBe(dReset.promise);
    st().reset();
    dReset.reject(new Error('after reset'));
    await pReset;
    expect(st().detailsStatus).toBe('idle');
    expect(st().detailsError).toBeNull();
    expect(st().openView).toBe('stream');
  });
});

// ============================================================================
// §8.4. useSessionStore.ts — сброс openView (§2.4)
// ============================================================================

describe('§8.4: сброс openView на stream (§2.4)', () => {
  const parentSess = FIXTURE.sessions[findCase('fbb4319e').parent];
  const parentDetails = makeSessionDetails(parentSess);

  async function enterSubagentsView(): Promise<void> {
    // Правка верификатора: после openDbFile открыт файл родителя (режим файла, §2.3.1) — переход по списку
    useSessionStore.setState({ openedFile: null });
    loadSessionDetailsMock.mockResolvedValueOnce(parentDetails);
    await st().openLinkedSession(parentSess.cascade_id, { stepIdx: null, view: 'subagents' });
    expect(st().openView).toBe('subagents');
  }

  it('T8.4.1: после openLinkedSession(view: subagents) каждое из selectSession, openDbFile, clearSelection, reset ставит stream', async () => {
    // 1. selectSession ставит 'stream' сразу при старте загрузки и оставляет 'stream' после ответа
    await enterSubagentsView();
    const dSel = makeDeferred<SessionDetails>();
    loadSessionDetailsMock.mockReturnValueOnce(dSel.promise);
    const pSel = st().selectSession(parentSess.cascade_id);
    expect(st().openView).toBe('stream');
    dSel.resolve(parentDetails);
    await pSel;
    expect(st().openView).toBe('stream');

    // 2. openDbFile ставит 'stream' в set загрузки (до ответа) и оставляет 'stream' после ответа
    await enterSubagentsView();
    const dFile = makeDeferred<SessionDetails>();
    openSessionDbMock.mockReturnValueOnce(dFile.promise);
    const pFile = st().openDbFile(`F:\\archive\\${parentSess.cascade_id}.db`);
    expect(st().openView).toBe('stream');
    dFile.resolve(parentDetails);
    await pFile;
    expect(st().openView).toBe('stream');

    // 3. clearSelection ставит 'stream'
    await enterSubagentsView();
    st().clearSelection();
    expect(st().openView).toBe('stream');

    // 4. reset ставит 'stream'
    await enterSubagentsView();
    st().reset();
    expect(st().openView).toBe('stream');
  });
});

// ============================================================================
// §8.5. StepStream.tsx — прокрутка к выбранному шагу (§3)
// ============================================================================

describe('§8.5: StepStream — прокрутка к выбранному шагу (§3)', () => {
  let restoreLayout: () => void;

  beforeEach(() => {
    restoreLayout = mockStreamLayout();
  });

  afterEach(() => {
    cleanup();
    restoreLayout();
  });

  const scroller = (): HTMLElement => screen.getByRole('list', { name: 'Лента шагов' });

  it('T8.5.1: шаг ниже видимой части → (pos+1)*ROW_STRIDE - 600; шаг выше → pos*ROW_STRIDE; шаг 0 после прокрутки вниз → 0', () => {
    // SYNTHETIC-FIXTURE: 5000 синтетических шагов makeSteps(5000) для проверки прокрутки виртуализированной ленты, спецификация: step_10.1c2_tz.md §3, §8.5
    render(<StepStream steps={makeSteps(5000)} />);
    expect(scroller().scrollTop).toBe(0);

    // Шаг ниже видимой части (позиция 200)
    act(() => {
      useSessionStore.setState({ selectedStepIdx: 200 });
    });
    expect(scroller().scrollTop).toBe((200 + 1) * ROW_STRIDE - VIEWPORT_HEIGHT);
    const card200 = screen.getByRole('article', { name: 'Шаг 200' });
    expect(card200.getAttribute('aria-current')).toBe('true');

    // Шаг выше видимой части (позиция 50)
    act(() => {
      useSessionStore.setState({ selectedStepIdx: 50 });
    });
    expect(scroller().scrollTop).toBe(50 * ROW_STRIDE);
    const card50 = screen.getByRole('article', { name: 'Шаг 50' });
    expect(card50.getAttribute('aria-current')).toBe('true');

    // Первый шаг (позиция 0) после прокрутки вниз
    act(() => {
      useSessionStore.setState({ selectedStepIdx: 0 });
    });
    expect(scroller().scrollTop).toBe(0);
    const card0 = screen.getByRole('article', { name: 'Шаг 0' });
    expect(card0.getAttribute('aria-current')).toBe('true');
  });

  it('T8.5.2: шаг уже выбран при монтировании ленты → лента сразу прокручена к нему и карточка в DOM', () => {
    useSessionStore.setState({ selectedStepIdx: 1200 });
    render(<StepStream steps={makeSteps(5000)} />);

    expect(scroller().scrollTop).toBe((1200 + 1) * ROW_STRIDE - VIEWPORT_HEIGHT);
    const card1200 = screen.getByRole('article', { name: 'Шаг 1200' });
    expect(card1200.getAttribute('aria-current')).toBe('true');
  });

  it('T8.5.3: видимый целиком шаг (5 вверху и 290 после прокрутки), null и отсутствующий idx не меняют scrollTop', () => {
    render(<StepStream steps={makeSteps(5000)} />);
    expect(scroller().scrollTop).toBe(0);

    // Шаг 5 полностью внутри [0, 600) → scrollTop не меняется
    act(() => {
      useSessionStore.setState({ selectedStepIdx: 5 });
    });
    expect(scroller().scrollTop).toBe(0);

    // Прокручиваем вниз к шагу 300 → scrollTop = 8430, видимое окно [8430, 9030)
    act(() => {
      useSessionStore.setState({ selectedStepIdx: 300 });
    });
    const offsetAt300 = (300 + 1) * ROW_STRIDE - VIEWPORT_HEIGHT;
    expect(scroller().scrollTop).toBe(offsetAt300);

    // Шаг 290 ([8700, 8730)) полностью видим → scrollTop не меняется (ловит подмену align: 'auto' на 'start'/'center'/'end')
    act(() => {
      useSessionStore.setState({ selectedStepIdx: 290 });
    });
    expect(scroller().scrollTop).toBe(offsetAt300);

    // selectedStepIdx = null → scrollTop не меняется
    act(() => {
      useSessionStore.setState({ selectedStepIdx: null });
    });
    expect(scroller().scrollTop).toBe(offsetAt300);

    // idx, которого нет в steps → scrollTop не меняется
    act(() => {
      useSessionStore.setState({ selectedStepIdx: 999_999 });
    });
    expect(scroller().scrollTop).toBe(offsetAt300);
  });

  it('T8.5.4: idx не равен позиции (idx = 2 * позиция) → прокрутка по позиции в массиве', () => {
    // SYNTHETIC-FIXTURE: шаги с разреженными индексами idx = 2 * позиция, спецификация: step_10.1c2_tz.md §3, §8.5
    const steps = makeSteps(5000).map((s, pos) => ({ ...s, idx: pos * 2 }));
    render(<StepStream steps={steps} />);

    // idx = 600 находится на позиции 300 (а не 600)
    act(() => {
      useSessionStore.setState({ selectedStepIdx: 600 });
    });
    expect(scroller().scrollTop).toBe((300 + 1) * ROW_STRIDE - VIEWPORT_HEIGHT);
    expect(screen.getByRole('article', { name: 'Шаг 600' })).toBeTruthy();

    // idx = 100 находится на позиции 50 (выше текущей прокрутки)
    act(() => {
      useSessionStore.setState({ selectedStepIdx: 100 });
    });
    expect(scroller().scrollTop).toBe(50 * ROW_STRIDE);
    expect(screen.getByRole('article', { name: 'Шаг 100' })).toBeTruthy();

    // Нечётный idx = 101 отсутствует → scrollTop остаётся 1500
    act(() => {
      useSessionStore.setState({ selectedStepIdx: 101 });
    });
    expect(scroller().scrollTop).toBe(50 * ROW_STRIDE);
  });
});

// ============================================================================
// §8.6. SessionPane.tsx — openView и «Родительская сессия» (§4)
// ============================================================================

describe('§8.6: SessionPane — начальная вкладка и ссылка родителя (§4)', () => {
  let restoreLayout: () => void;

  beforeEach(() => {
    restoreLayout = mockStreamLayout();
  });

  afterEach(() => {
    cleanup();
    restoreLayout();
  });

  const seedSession = (details: SessionDetails, openView: SessionView = 'stream') => {
    useSessionStore.setState({
      selectedId: details.cascade_id,
      openedFile: null,
      details,
      detailsStatus: 'success',
      detailsError: null,
      selectedStepIdx: null,
      openView,
    });
  };

  it('T8.6.1: openView = subagents при наличии «Сабы» открывает «Сабы» и запускает загрузку; без «Сабы» → «Лента»', async () => {
    const c99 = findCase('99115745');
    const sess99 = FIXTURE.sessions[c99.parent];
    loadSubagentSessionsMock.mockImplementation(async (ids) => fixtureLoadsFor(ids));

    // 1. Есть кнопка «Сабы» и openView === 'subagents'
    seedSession(makeSessionDetails(sess99), 'subagents');
    const r1 = render(<SessionPane />);
    expect(screen.getByRole('button', { name: 'Сабы' }).getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('button', { name: 'Лента' }).getAttribute('aria-pressed')).toBe('false');
    expect(screen.getByRole('region', { name: 'Проверка оркестратора' })).toBeTruthy();
    await waitFor(() => {
      expect(screen.getByText('Сабов 4 · нужно посмотреть 3 · ошибок чтения 0')).toBeTruthy();
    });
    expect(loadSubagentSessionsMock).toHaveBeenCalledTimes(1);
    r1.unmount();

    // 2. Нет кнопки «Сабы» (subagents === undefined и пустой subagents) → fallback на «Лента» без загрузки
    loadSubagentSessionsMock.mockClear();
    seedSession(makeSessionDetails(sess99, { subagents: undefined }), 'subagents');
    const r2 = render(<SessionPane />);
    expect(screen.queryByRole('button', { name: 'Сабы' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Лента' }).getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('list', { name: 'Лента шагов' })).toBeTruthy();
    expect(loadSubagentSessionsMock).not.toHaveBeenCalled();
    r2.unmount();

    seedSession(makeSessionDetails(sess99, { subagents: emptySubagents() }), 'subagents');
    render(<SessionPane />);
    expect(screen.queryByRole('button', { name: 'Сабы' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Лента' }).getAttribute('aria-pressed')).toBe('true');
    expect(loadSubagentSessionsMock).not.toHaveBeenCalled();
  });

  it('T8.6.2: openView = audit → «Аудит», openView = files → «Файлы»', () => {
    const sess99 = FIXTURE.sessions[findCase('99115745').parent];

    seedSession(makeSessionDetails(sess99), 'audit');
    const r1 = render(<SessionPane />);
    expect(screen.getByRole('button', { name: 'Аудит' }).getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('button', { name: 'Лента' }).getAttribute('aria-pressed')).toBe('false');
    expect(screen.getByTestId('audit')).toBeTruthy();
    r1.unmount();

    seedSession(makeSessionDetails(sess99), 'files');
    render(<SessionPane />);
    expect(screen.getByRole('button', { name: 'Файлы' }).getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('button', { name: 'Лента' }).getAttribute('aria-pressed')).toBe('false');
    expect(screen.getByTestId('files-panel')).toBeTruthy();
  });

  it('T8.6.3: «Родительская сессия» — при null («нет») и parent_missing («… (не найдена)») кнопки нет, текст <dd> точный', () => {
    const fbbCase = findCase('fbb4319e');
    const sub0Sess = FIXTURE.sessions[FIXTURE.sessions[fbbCase.parent].subagents.subagents[0].conversation_id];

    // 1. parent_cascade_id === null
    seedSession(makeSessionDetails(sub0Sess, { parent_cascade_id: null, parent_missing: false }));
    const r1 = render(<SessionPane />);
    const ddNull = parentDd();
    expect(ddNull.textContent).toBe('нет');
    expect(ddNull.querySelector('button')).toBeNull();
    r1.unmount();

    // 2. parent_missing === true
    seedSession(
      makeSessionDetails(sub0Sess, {
        parent_cascade_id: fbbCase.parent,
        parent_missing: true,
      }),
    );
    render(<SessionPane />);
    const ddMissing = parentDd();
    expect(ddMissing.textContent).toBe(`${fbbCase.parent} (не найдена)`);
    expect(ddMissing.querySelector('button')).toBeNull();
  });

  it('T8.6.4: «Родительская сессия» при найденном родителе — кнопка .session-jump, клик открывает родителя во вкладке «Сабы» с загрузкой сабов', async () => {
    const fbbCase = findCase('fbb4319e');
    const parentSess = FIXTURE.sessions[fbbCase.parent];
    const sub0Id = parentSess.subagents.subagents[0].conversation_id;
    const sub0Sess = FIXTURE.sessions[sub0Id];

    const parentDetails = makeSessionDetails(parentSess, {
      parent_cascade_id: null,
      parent_missing: false,
    });
    const sub0Details = makeSessionDetails(sub0Sess, {
      parent_cascade_id: parentSess.cascade_id,
      parent_missing: false,
    });

    loadSessionDetailsMock.mockResolvedValueOnce(parentDetails);
    loadSubagentSessionsMock.mockImplementation(async (ids) => fixtureLoadsFor(ids));

    seedSession(sub0Details, 'stream');
    useSessionStore.setState({ selectedStepIdx: 13 });
    render(<SessionPane />);

    const dd = parentDd();
    expect(dd.textContent).toBe(parentSess.cascade_id);
    const btn = within(dd).getByRole('button', { name: parentSess.cascade_id });
    expect(btn.getAttribute('type')).toBe('button');
    expect(btn.className).toBe('session-jump');
    expect(btn.getAttribute('title')).toBe('Открыть родительскую сессию');

    fireEvent.click(btn);

    expect(loadSessionDetailsMock).toHaveBeenCalledTimes(1);
    expect(loadSessionDetailsMock.mock.calls[0]).toEqual([parentSess.cascade_id]);

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 2 }).textContent).toBe('Сессия fbb4319e');
    });
    expect(screen.getByRole('button', { name: 'Сабы' }).getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('button', { name: 'Лента' }).getAttribute('aria-pressed')).toBe('false');
    expect(st().selectedStepIdx).toBeNull();

    await waitFor(() => {
      expect(screen.getByText('Сабов 2 · нужно посмотреть 1 · ошибок чтения 0')).toBeTruthy();
    });
    expect(loadSubagentSessionsMock).toHaveBeenCalledTimes(1);
    expect(loadSubagentSessionsMock).toHaveBeenLastCalledWith(
      parentSess.subagents.subagents.map((s) => s.conversation_id),
      {},
    );
  });
});

// ============================================================================
// §8.7. subagentsView.ts — subStepLinks, openable, строка посредника (§5)
// ============================================================================

describe('§8.7: subagentsView — subSteps, openable, строка посредника (§5)', () => {
  it('T8.7.1: subSteps (с порядком ключей) и openable всех карточек 99115745 и fbb4319e; у каждого ключа subSteps есть строка карточки', () => {
    const rev99 = findCase('99115745').expect;
    const view99 = buildSubagentsView(rev99);
    const expected99: Array<Record<string, number>> = [
      { 'report-0': 7, 'tests-0': 6 },
      { 'report-0': 3 },
      { 'report-0': 3, 'failed-0': 2 },
      { 'report-0': 3, 'signal-0': 3 },
    ];
    expect(view99.cards).toHaveLength(4);
    for (let i = 0; i < 4; i += 1) {
      expect(view99.cards[i].openable, `99115745[${i}].openable`).toBe(true);
      expect(view99.cards[i].subSteps, `99115745[${i}].subSteps`).toEqual(expected99[i]);
      expect(Object.keys(view99.cards[i].subSteps)).toEqual(Object.keys(expected99[i]));
      expect(subStepLinks(rev99.subs[i])).toEqual(expected99[i]);
    }

    const revFbb = findCase('fbb4319e').expect;
    const viewFbb = buildSubagentsView(revFbb);
    const expectedFbb: Array<Record<string, number>> = [
      {
        'report-0': 13,
        'report-1': 35,
        'failed-0': 2,
        'failed-1': 18,
        'failed-2': 30,
        'tests-0': 2,
        'tests-1': 18,
        'tests-2': 26,
        'tests-3': 28,
        'tests-4': 30,
      },
      {
        'report-0': 21,
        'failed-0': 9,
        'tests-0': 9,
        'tests-1': 18,
      },
    ];
    expect(viewFbb.cards).toHaveLength(2);
    for (let i = 0; i < 2; i += 1) {
      expect(viewFbb.cards[i].openable, `fbb4319e[${i}].openable`).toBe(true);
      expect(viewFbb.cards[i].subSteps, `fbb4319e[${i}].subSteps`).toEqual(expectedFbb[i]);
      expect(Object.keys(viewFbb.cards[i].subSteps)).toEqual(Object.keys(expectedFbb[i]));
      expect(subStepLinks(revFbb.subs[i])).toEqual(expectedFbb[i]);
    }

    // Инвариант §8.7 на всех 6 случаях фикстуры: каждый ключ subSteps совпадает с ключом строки заголовка отчёта или aoi
    for (const c of FIXTURE.cases) {
      const view = buildSubagentsView(c.expect);
      for (const card of view.cards) {
        const rowKeys = new Set<string>([
          ...card.reports.map((r) => r.heading.key),
          ...card.aoi.map((r) => r.key),
        ]);
        for (const k of Object.keys(card.subSteps)) {
          expect(rowKeys.has(k), `${c.parent.slice(0, 8)}/${card.id.slice(0, 8)} ключ ${k}`).toBe(true);
        }
      }
    }
  });

  it('T8.7.2: шаг null у отчёта и сигнала не попадает, шаг 0 и коммиты попадают в точном порядке ключей', () => {
    // SYNTHETIC-FIXTURE: копия сводки d82a58f5 с null/0 шагами отчётов и сигналов и коммитами в facts, спецификация: step_10.1c2_tz.md §5.1, §8.7
    const review = cloneReview(findCase('d82a58f5').expect);
    const sub = review.subs[0];
    sub.link.reports = [
      { step_idx: 10, title: null, content: 'r0' },
      { step_idx: 12, title: null, content: 'r1' },
    ];
    sub.report_sources = ['none', 'none'];
    sub.check!.reports = [
      { parent_step_idx: 10, child_step_idx: null, content: 'r0', claims: [] },
      { parent_step_idx: 12, child_step_idx: 0, content: 'r1', claims: [] },
    ];
    sub.check!.signals = [
      { code: 'killed', parent_step_idx: 15, child_step_idx: null, detail: '' },
      { code: 'repeat_loop', parent_step_idx: null, child_step_idx: 0, detail: '' },
    ];
    sub.check!.facts!.failed_commands = [{ child_step_idx: 4, command: 'npm test', exit_code: 1 }];
    sub.check!.facts!.test_runs = [{ child_step_idx: 6, passed: 1, failed: 1, skipped: 0 }];
    sub.check!.facts!.commits = [
      { child_step_idx: 8, hash: 'a1b2c3d', message: 'first' },
      { child_step_idx: 0, hash: 'e4f5a6b', message: 'zero-step' },
    ];

    const expected = {
      'report-1': 0,
      'signal-1': 0,
      'failed-0': 4,
      'tests-0': 6,
      'commit-0': 8,
      'commit-1': 0,
    };

    const links = subStepLinks(sub);
    expect(links).toEqual(expected);
    expect(Object.keys(links)).toEqual([
      'report-1',
      'signal-1',
      'failed-0',
      'tests-0',
      'commit-0',
      'commit-1',
    ]);

    const card = buildSubagentsView(review).cards[0];
    expect(card.openable).toBe(true);
    expect(card.subSteps).toEqual(expected);
    const rowKeys = new Set<string>([
      ...card.reports.map((r) => r.heading.key),
      ...card.aoi.map((r) => r.key),
    ]);
    for (const k of Object.keys(card.subSteps)) {
      expect(rowKeys.has(k), `ключ ${k}`).toBe(true);
    }
  });

  it('T8.7.3: not_found и error → subSteps === {} и openable === false', () => {
    const c99 = findCase('99115745');
    const parent = FIXTURE.sessions[c99.parent];
    const [s0Id, s1Id] = parent.subagents.subagents.map((s) => s.conversation_id);
    const review = buildOrchestratorReview(
      parent,
      buildFixtureChildren(
        c99,
        new Map<string, ChildLoad>([
          [s0Id, { status: 'not_found' }],
          [s1Id, { status: 'error', message: 'db: locked' }],
        ]),
      ),
    );
    const view = buildSubagentsView(review);

    expect(review.subs[0].state).toBe('not_found');
    expect(subStepLinks(review.subs[0])).toEqual({});
    expect(view.cards[0].subSteps).toEqual({});
    expect(view.cards[0].openable).toBe(false);

    expect(review.subs[1].state).toBe('error');
    expect(review.subs[1].check).toBeNull();
    expect(subStepLinks(review.subs[1])).toEqual({});
    expect(view.cards[1].subSteps).toEqual({});
    expect(view.cards[1].openable).toBe(false);
  });

  it('T8.7.4: строка «Посредник: своих сабов N» у 16d2fec1 (после termination) и при N=3 строго между termination и kill', () => {
    // 1. Реальный случай 16d2fec1 (delegate_count = 1, kill_step_idx = null)
    const view16 = buildSubagentsView(findCase('16d2fec1').expect);
    expect(view16.cards).toHaveLength(2);
    for (const card of view16.cards) {
      expect(card.info.map((r) => r.key)).toEqual([
        'id',
        'type',
        'model',
        'call',
        'termination',
        'delegates',
      ]);
      expect(card.info[5]).toEqual({
        key: 'delegates',
        text: 'Посредник: своих сабов 1',
        stepIdx: null,
        long: null,
      });
    }

    // 2. SYNTHETIC-FIXTURE: копия fbb4319e (у первого саба есть kill_step_idx = 31) с delegate_count = 3, спецификация: step_10.1c2_tz.md §5.3, §8.7
    const revFbb = cloneReview(findCase('fbb4319e').expect);
    revFbb.subs[0].delegate_count = 3;
    const card0 = buildSubagentsView(revFbb).cards[0];
    expect(card0.info.map((r) => r.key)).toEqual([
      'id',
      'type',
      'model',
      'call',
      'termination',
      'delegates',
      'kill',
    ]);
    expect(card0.info[5]).toEqual({
      key: 'delegates',
      text: 'Посредник: своих сабов 3',
      stepIdx: null,
      long: null,
    });
  });

  it('T8.7.5: при delegate_count === 0 и null строки «Посредник» в info нет', () => {
    const revFbb = cloneReview(findCase('fbb4319e').expect);
    expect(revFbb.subs[0].delegate_count).toBe(0);
    // SYNTHETIC-FIXTURE: копия fbb4319e с delegate_count = null у второго саба, спецификация: step_10.1c2_tz.md §5.3, §8.7
    revFbb.subs[1].delegate_count = null;

    const view = buildSubagentsView(revFbb);
    expect(view.cards[0].info.some((r) => r.key === 'delegates')).toBe(false);
    expect(view.cards[0].info.some((r) => r.text.includes('Посредник'))).toBe(false);
    expect(view.cards[1].info.some((r) => r.key === 'delegates')).toBe(false);
    expect(view.cards[1].info.some((r) => r.text.includes('Посредник'))).toBe(false);
  });
});

// ============================================================================
// §8.8. SubagentsPanel.tsx — кнопки перехода и клики (§6)
// ============================================================================

describe('§8.8: SubagentsPanel — кнопки перехода в сессию/шаг саба (§6)', () => {
  it('T8.8.1: «Открыть сессию саба» сразу после <summary> (до <h4>Саб</h4>), все 10 кнопок шага саба у fbb4319e[0] по порядку сразу после своей строки + шаг 0', () => {
    const review = findCase('fbb4319e').expect;
    render(
      <SubagentsPanel
        state={{ status: 'success', review }}
        onRetry={vi.fn()}
        onSelectStep={vi.fn()}
      />,
    );

    const cards = Array.from(document.querySelectorAll<HTMLDetailsElement>('details.subagent-card'));
    expect(cards).toHaveLength(2);
    cards[0].open = true;

    // 1. «Открыть сессию саба» — сразу после <summary> и до <h4>Саб</h4>
    expect(cards[0].children[0].tagName).toBe('SUMMARY');
    const openSubBtn = cards[0].children[1];
    expect(openSubBtn.tagName).toBe('BUTTON');
    expect(openSubBtn.getAttribute('type')).toBe('button');
    expect(openSubBtn.className).toBe('session-jump');
    expect(openSubBtn.textContent).toBe('Открыть сессию саба');
    expect(cards[0].children[2].tagName).toBe('H4');
    expect(cards[0].children[2].textContent).toBe('Саб');

    // 2. Все кнопки «Открыть шаг саба N» у первой карточки fbb4319e по порядку и сразу после своей строки
    const expectedStepBtns: Array<{ btnText: string; rowTag: 'BUTTON' | 'SPAN'; rowText: string }> = [
      { btnText: 'Открыть шаг саба 13', rowTag: 'BUTTON', rowText: 'Отчёт 1: получен на шаге 21, шаг саба 13' },
      { btnText: 'Открыть шаг саба 35', rowTag: 'BUTTON', rowText: 'Отчёт 2: получен на шаге 30, шаг саба 35' },
      { btnText: 'Открыть шаг саба 2', rowTag: 'SPAN', rowText: 'Команда с ошибкой: cd src-tauri; cargo test → код 1 (шаг саба 2)' },
      { btnText: 'Открыть шаг саба 18', rowTag: 'SPAN', rowText: 'Команда с ошибкой: cd src-tauri; cargo test --no-fail-fast → код 1 (шаг саба 18)' },
      { btnText: 'Открыть шаг саба 30', rowTag: 'SPAN', rowText: 'Команда с ошибкой: cd src-tauri; cargo test --no-fail-fast → код 1 (шаг саба 30)' },
      { btnText: 'Открыть шаг саба 2', rowTag: 'SPAN', rowText: 'Прогон тестов: passed 74, failed 1, skipped 0 (шаг саба 2)' },
      { btnText: 'Открыть шаг саба 18', rowTag: 'SPAN', rowText: 'Прогон тестов: passed 54, failed 0, skipped 0 (шаг саба 18)' },
      { btnText: 'Открыть шаг саба 26', rowTag: 'SPAN', rowText: 'Прогон тестов: passed 3, failed 0, skipped 0 (шаг саба 26)' },
      { btnText: 'Открыть шаг саба 28', rowTag: 'SPAN', rowText: 'Прогон тестов: passed 3, failed 0, skipped 0 (шаг саба 28)' },
      { btnText: 'Открыть шаг саба 30', rowTag: 'SPAN', rowText: 'Прогон тестов: passed 54, failed 0, skipped 0 (шаг саба 30)' },
    ];

    const allJumpBtns = Array.from(cards[0].querySelectorAll<HTMLButtonElement>('button.session-jump'));
    expect(allJumpBtns[0]).toBe(openSubBtn);
    const stepBtns = allJumpBtns.slice(1);
    expect(stepBtns.map((b) => b.textContent)).toEqual(expectedStepBtns.map((x) => x.btnText));

    stepBtns.forEach((btn, i) => {
      const exp = expectedStepBtns[i];
      expect(btn.getAttribute('type')).toBe('button');
      expect(btn.className).toBe('session-jump');
      const li = btn.parentElement;
      expect(li?.tagName).toBe('LI');
      expect(li?.children[0].tagName).toBe(exp.rowTag);
      expect(li?.children[0].classList.contains('audit-row')).toBe(true);
      expect(li?.children[0].textContent).toBe(exp.rowText);
      expect(li?.children[1]).toBe(btn);
    });

    // 3. SYNTHETIC-FIXTURE: шаг 0 (отчёт) и коммит также рендерят кнопки «Открыть шаг саба 0» / «Открыть шаг саба 14», спецификация: step_10.1c2_tz.md §6.2, §8.8
    cleanup();
    const synth = cloneReview(findCase('d82a58f5').expect);
    synth.subs[0].check!.reports[0].child_step_idx = 0;
    synth.subs[0].check!.facts!.commits = [{ child_step_idx: 14, hash: 'abc1234', message: 'feat' }];
    render(
      <SubagentsPanel
        state={{ status: 'success', review: synth }}
        onRetry={vi.fn()}
        onSelectStep={vi.fn()}
      />,
    );
    const synthCard = document.querySelector<HTMLDetailsElement>('details.subagent-card')!;
    synthCard.open = true;
    expect(within(synthCard).getByRole('button', { name: 'Открыть шаг саба 0' }).className).toBe(
      'session-jump',
    );
    expect(within(synthCard).getByRole('button', { name: 'Открыть шаг саба 14' }).className).toBe(
      'session-jump',
    );
  });

  it('T8.8.2: у not_found и error, в общих действиях, предупреждениях связывания, info и actions кнопок перехода нет', () => {
    // 1. not_found и error на 99115745
    const c99 = findCase('99115745');
    const parent99 = FIXTURE.sessions[c99.parent];
    const [s0Id, s1Id] = parent99.subagents.subagents.map((s) => s.conversation_id);
    const review99 = buildOrchestratorReview(
      parent99,
      buildFixtureChildren(
        c99,
        new Map<string, ChildLoad>([
          [s0Id, { status: 'not_found' }],
          [s1Id, { status: 'error', message: 'db: corrupt' }],
        ]),
      ),
    );

    const r1 = render(
      <SubagentsPanel
        state={{ status: 'success', review: review99 }}
        onRetry={vi.fn()}
        onSelectStep={vi.fn()}
      />,
    );
    const cards99 = Array.from(document.querySelectorAll<HTMLDetailsElement>('details.subagent-card'));
    for (const idx of [0, 1]) {
      cards99[idx].open = true;
      expect(cards99[idx].querySelectorAll('button.session-jump')).toHaveLength(0);
      expect(within(cards99[idx]).queryByRole('button', { name: /Открыть сессию саба/ })).toBeNull();
      expect(within(cards99[idx]).queryByRole('button', { name: /Открыть шаг саба/ })).toBeNull();
      expect(cards99[idx].children[1].tagName).toBe('H4');
    }
    r1.unmount();

    // 2. В общих действиях, предупреждениях связывания, info и actions загруженной карточки кнопок перехода нет
    const revFbb = findCase('fbb4319e').expect;
    const r2 = render(
      <SubagentsPanel
        state={{ status: 'success', review: revFbb }}
        onRetry={vi.fn()}
        onSelectStep={vi.fn()}
      />,
    );
    const commonSec = screen.getByRole('region', { name: 'Общие действия оркестратора' });
    expect(commonSec.querySelectorAll('button.session-jump')).toHaveLength(0);

    const fbbCard0 = document.querySelectorAll<HTMLDetailsElement>('details.subagent-card')[0];
    fbbCard0.open = true;
    const headings = Array.from(fbbCard0.querySelectorAll('h4'));
    const h4Info = headings.find((h) => h.textContent === 'Саб')!;
    const infoUl = h4Info.nextElementSibling!;
    expect(infoUl.tagName).toBe('UL');
    expect(infoUl.querySelectorAll('button.session-jump')).toHaveLength(0);

    const h4Actions = headings.find((h) => h.textContent === 'Что сделал оркестратор')!;
    const actionsUl = h4Actions.nextElementSibling!;
    expect(actionsUl.tagName).toBe('UL');
    expect(actionsUl.querySelectorAll('button.session-jump')).toHaveLength(0);
    r2.unmount();

    // 3. В предупреждениях связывания (d82a58f5) кнопок перехода нет
    render(
      <SubagentsPanel
        state={{ status: 'success', review: findCase('d82a58f5').expect }}
        onRetry={vi.fn()}
        onSelectStep={vi.fn()}
      />,
    );
    const linkingSec = screen.getByRole('region', { name: 'Предупреждения связывания' });
    expect(linkingSec.querySelectorAll('button.session-jump')).toHaveLength(0);
  });

  it('T8.8.3: клики (кнопка карточки, отчёт, сигнал, упавшая команда, прогон) вызывают openLinkedSession(id, { stepIdx, view: stream })', () => {
    const openSpy = vi.fn<(id: string, target: SessionTarget) => Promise<void>>(async () => {});
    useSessionStore.setState({ openLinkedSession: openSpy });
    const onSelectStep = vi.fn();

    // 1. fbb4319e: кнопка карточки, строка отчёта, строка упавшей команды, строка прогона тестов
    const revFbb = findCase('fbb4319e').expect;
    const sub0Id = revFbb.subs[0].id;
    const r1 = render(
      <SubagentsPanel
        state={{ status: 'success', review: revFbb }}
        onRetry={vi.fn()}
        onSelectStep={onSelectStep}
      />,
    );
    const fbbCard0 = document.querySelectorAll<HTMLDetailsElement>('details.subagent-card')[0];
    fbbCard0.open = true;

    fireEvent.click(within(fbbCard0).getByRole('button', { name: 'Открыть сессию саба' }));
    expect(openSpy).toHaveBeenNthCalledWith(1, sub0Id, { stepIdx: null, view: 'stream' });

    fireEvent.click(within(fbbCard0).getByRole('button', { name: 'Открыть шаг саба 35' }));
    expect(openSpy).toHaveBeenNthCalledWith(2, sub0Id, { stepIdx: 35, view: 'stream' });

    const failedLi = within(fbbCard0)
      .getByText('Команда с ошибкой: cd src-tauri; cargo test → код 1 (шаг саба 2)')
      .closest('li')!;
    fireEvent.click(within(failedLi).getByRole('button', { name: 'Открыть шаг саба 2' }));
    expect(openSpy).toHaveBeenNthCalledWith(3, sub0Id, { stepIdx: 2, view: 'stream' });

    const testsLi = within(fbbCard0)
      .getByText('Прогон тестов: passed 3, failed 0, skipped 0 (шаг саба 26)')
      .closest('li')!;
    fireEvent.click(within(testsLi).getByRole('button', { name: 'Открыть шаг саба 26' }));
    expect(openSpy).toHaveBeenNthCalledWith(4, sub0Id, { stepIdx: 26, view: 'stream' });

    expect(onSelectStep).not.toHaveBeenCalled();

    // Клик по самой строке отчёта (.audit-row) по-прежнему зовёт onSelectStep и не зовёт openLinkedSession
    fireEvent.click(
      within(fbbCard0).getByRole('button', { name: 'Отчёт 2: получен на шаге 30, шаг саба 35' }),
    );
    expect(onSelectStep).toHaveBeenCalledTimes(1);
    expect(onSelectStep).toHaveBeenLastCalledWith(30);
    expect(openSpy).toHaveBeenCalledTimes(4);
    r1.unmount();

    // 2. 99115745: клик по кнопке перехода у строки сигнала (S4, signal-0, шаг саба 3)
    const rev99 = findCase('99115745').expect;
    const s4Id = rev99.subs[3].id;
    render(
      <SubagentsPanel
        state={{ status: 'success', review: rev99 }}
        onRetry={vi.fn()}
        onSelectStep={onSelectStep}
      />,
    );
    const s4Card = document.querySelectorAll<HTMLDetailsElement>('details.subagent-card')[3];
    s4Card.open = true;
    const signalLi = within(s4Card)
      .getByRole('button', {
        name: 'Сигнал: нет блока aoi-report (шаг саба 3) — В задании саба есть контракт aoi-report, а в последнем отчёте блока нет',
      })
      .closest('li')!;
    fireEvent.click(within(signalLi).getByRole('button', { name: 'Открыть шаг саба 3' }));
    expect(openSpy).toHaveBeenNthCalledWith(5, s4Id, { stepIdx: 3, view: 'stream' });
    expect(openSpy).toHaveBeenCalledTimes(5);
  });
});

// ============================================================================
// §8.9. Сквозной переход (SessionPane + настоящий StepStream)
// ============================================================================

describe('§8.9: сквозной переход SessionPane + настоящий StepStream', () => {
  let restoreLayout: () => void;

  beforeEach(() => {
    restoreLayout = mockStreamLayout();
  });

  afterEach(() => {
    cleanup();
    restoreLayout();
  });

  const fbbCase = findCase('fbb4319e');
  const parentId = fbbCase.parent;
  const parentSess = FIXTURE.sessions[parentId];
  const subIds = parentSess.subagents.subagents.map((s) => s.conversation_id);
  const sub0Id = subIds[0];

  function detailsById(id: string): SessionDetails {
    const sess = FIXTURE.sessions[id];
    if (!sess) {
      throw new Error(`Нет сессии ${id} в фикстуре`);
    }
    return makeSessionDetails(sess, {
      parent_cascade_id: id === parentId ? null : parentId,
      parent_missing: false,
    });
  }

  it('T8.9.1: режим списка — fbb4319e → Сабы → Открыть шаг саба 35 → Сессия 4cf8d191 / Лента / Шаг 35 → родитель → Сабы загружены заново', async () => {
    loadSubagentSessionsMock.mockImplementation(async (ids) => fixtureLoadsFor(ids));
    loadSessionDetailsMock.mockImplementation(async (id) => detailsById(id));

    useSessionStore.setState({
      selectedId: parentId,
      openedFile: null,
      details: detailsById(parentId),
      detailsStatus: 'success',
      detailsError: null,
      selectedStepIdx: null,
      openView: 'stream',
    });

    render(<SessionPane />);

    // Открываем вкладку «Сабы» у оркестратора
    fireEvent.click(screen.getByRole('button', { name: 'Сабы' }));
    await waitFor(() => {
      expect(screen.getByText('Сабов 2 · нужно посмотреть 1 · ошибок чтения 0')).toBeTruthy();
    });
    expect(loadSubagentSessionsMock).toHaveBeenCalledTimes(1);
    expect(loadSubagentSessionsMock).toHaveBeenLastCalledWith(subIds, {});

    // Открываем первую карточку и переходим к шагу саба 35
    const card0 = document.querySelectorAll<HTMLDetailsElement>('details.subagent-card')[0];
    card0.open = true;
    fireEvent.click(within(card0).getByRole('button', { name: 'Открыть шаг саба 35' }));

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 2 }).textContent).toBe('Сессия 4cf8d191');
    });
    expect(loadSessionDetailsMock).toHaveBeenCalledTimes(1);
    expect(loadSessionDetailsMock.mock.calls[0]).toEqual([sub0Id]);
    expect(openSessionDbMock).not.toHaveBeenCalled();

    expect(screen.getByRole('button', { name: 'Лента' }).getAttribute('aria-pressed')).toBe('true');
    expect(st().selectedStepIdx).toBe(35);
    expect(st().openedFile).toBeNull();
    const step35 = screen.getByRole('article', { name: 'Шаг 35' });
    expect(step35.getAttribute('aria-current')).toBe('true');
    expect(screen.getByRole('list', { name: 'Лента шагов' }).scrollTop).toBe(
      (35 + 1) * ROW_STRIDE - VIEWPORT_HEIGHT,
    );

    // Возврат к родителю по кнопке в шапке → оркестратор во вкладке «Сабы», сводка загружена заново
    fireEvent.click(within(parentDd()).getByRole('button', { name: parentId }));

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 2 }).textContent).toBe('Сессия fbb4319e');
    });
    expect(loadSessionDetailsMock).toHaveBeenCalledTimes(2);
    expect(loadSessionDetailsMock.mock.calls[1]).toEqual([parentId]);
    expect(openSessionDbMock).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Сабы' }).getAttribute('aria-pressed')).toBe('true');

    await waitFor(() => {
      expect(screen.getByText('Сабов 2 · нужно посмотреть 1 · ошибок чтения 0')).toBeTruthy();
    });
    expect(loadSubagentSessionsMock).toHaveBeenCalledTimes(2);
    expect(loadSubagentSessionsMock).toHaveBeenLastCalledWith(subIds, {});
  });

  it('T8.9.2: режим файла — openSessionDb по соседним путям, без loadSessionDetails, возврат загружает сабов с nearDb оркестратора', async () => {
    const orchPath = `F:\\AI\\archive\\${parentId}.db`;
    const sub0Path = `F:\\AI\\archive\\${sub0Id}.db`;

    loadSubagentSessionsMock.mockImplementation(async (ids) => fixtureLoadsFor(ids));
    openSessionDbMock.mockImplementation(async (path) => {
      const m = /([^\\/]+)\.db$/i.exec(path);
      if (!m) {
        throw new Error(`Неожиданный путь к db: ${path}`);
      }
      return detailsById(m[1]);
    });

    useSessionStore.setState({
      selectedId: parentId,
      openedFile: { path: orchPath, cascadeId: parentId },
      details: detailsById(parentId),
      detailsStatus: 'success',
      detailsError: null,
      selectedStepIdx: null,
      openView: 'stream',
    });

    render(<SessionPane />);

    // Вкладка «Сабы» оркестратора (nearDb = путь оркестратора)
    fireEvent.click(screen.getByRole('button', { name: 'Сабы' }));
    await waitFor(() => {
      expect(screen.getByText('Сабов 2 · нужно посмотреть 1 · ошибок чтения 0')).toBeTruthy();
    });
    expect(loadSubagentSessionsMock).toHaveBeenCalledTimes(1);
    expect(loadSubagentSessionsMock).toHaveBeenLastCalledWith(subIds, { nearDb: orchPath });

    // Переход на шаг 35 саба → openSessionDb с путём соседнего файла
    const card0 = document.querySelectorAll<HTMLDetailsElement>('details.subagent-card')[0];
    card0.open = true;
    fireEvent.click(within(card0).getByRole('button', { name: 'Открыть шаг саба 35' }));

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 2 }).textContent).toBe('Сессия 4cf8d191');
    });
    expect(openSessionDbMock).toHaveBeenCalledTimes(1);
    expect(openSessionDbMock).toHaveBeenNthCalledWith(1, sub0Path);
    expect(loadSessionDetailsMock).not.toHaveBeenCalled();

    expect(st().openedFile).toEqual({ path: sub0Path, cascadeId: sub0Id });
    expect(screen.getByRole('button', { name: 'Лента' }).getAttribute('aria-pressed')).toBe('true');
    expect(st().selectedStepIdx).toBe(35);
    const step35 = screen.getByRole('article', { name: 'Шаг 35' });
    expect(step35.getAttribute('aria-current')).toBe('true');

    // Возврат к родителю → openSessionDb с путём оркестратора, вкладка «Сабы» с nearDb оркестратора
    fireEvent.click(within(parentDd()).getByRole('button', { name: parentId }));

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 2 }).textContent).toBe('Сессия fbb4319e');
    });
    expect(openSessionDbMock).toHaveBeenCalledTimes(2);
    expect(openSessionDbMock).toHaveBeenNthCalledWith(2, orchPath);
    expect(loadSessionDetailsMock).not.toHaveBeenCalled();

    expect(st().openedFile).toEqual({ path: orchPath, cascadeId: parentId });
    expect(screen.getByRole('button', { name: 'Сабы' }).getAttribute('aria-pressed')).toBe('true');

    await waitFor(() => {
      expect(screen.getByText('Сабов 2 · нужно посмотреть 1 · ошибок чтения 0')).toBeTruthy();
    });
    expect(loadSubagentSessionsMock).toHaveBeenCalledTimes(2);
    expect(loadSubagentSessionsMock).toHaveBeenLastCalledWith(subIds, { nearDb: orchPath });
  });
});

// ============================================================================
// §8.10. App.css — правило .session-jump (§7)
// ============================================================================

describe('§8.10: App.css — правило .session-jump (§7)', () => {
  const css = readFileSync(resolve(process.cwd(), 'src/App.css'), 'utf8');
  const rule = (selector: string): string => {
    const esc = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const m = new RegExp(`(?:^|[}\\s])${esc}\\s*\\{([^}]*)\\}`, 'm').exec(css);
    return m ? m[1] : '';
  };

  it('T8.10.1: правило .session-jump содержит все 9 свойств §7 дословно', () => {
    const body = rule('.session-jump');
    expect(body).not.toBe('');
    expect(body).toMatch(/margin\s*:\s*2px\s+4px\s*;/);
    expect(body).toMatch(/padding\s*:\s*1px\s+6px\s*;/);
    expect(body).toMatch(/font-size\s*:\s*12px\s*;/);
    expect(body).toMatch(/border\s*:\s*1px\s+solid\s+var\(--aoi-border\)\s*;/);
    expect(body).toMatch(/border-radius\s*:\s*3px\s*;/);
    expect(body).toMatch(/background\s*:\s*var\(--aoi-bg-elevated\)\s*;/);
    expect(body).toMatch(/color\s*:\s*var\(--aoi-text\)\s*;/);
    expect(body).toMatch(/cursor\s*:\s*pointer\s*;/);
    expect(body).toMatch(/overflow-wrap\s*:\s*anywhere\s*;/);
  });
});
