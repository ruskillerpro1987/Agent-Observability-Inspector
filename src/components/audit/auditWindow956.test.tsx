// @vitest-environment jsdom
import '../../../tests/_guard.mjs';
// Написан tester по ТЗ 9.56 (§5.1 пп. 11–12).
// Данные: демо-сессии tests/fixtures/demo/aoi_demo.json (75424907 с тремя коммитами и 7363ff4a без коммитов).
// SYNTHETIC-FIXTURE: синтетические ответы loadCommitFiles и ошибки IPC для проверок окна, demoBackend и loadCommitFiles, спецификация: docs/tasks/step_9.56_tz.md §§2.2, 5.1.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { clearMocks, mockIPC } from '@tauri-apps/api/mocks';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { buildAuditPacket } from '../../analysis/audit';
import { applySessionInputs } from '../../analysis/auditCli';
import { makeAuditConfig } from '../../analysis/auditConfig';
import {
  ruleReaderFromFiles,
  type CommitFilesEntry,
  type CommitInfo,
  type ProjectRuleFiles,
} from '../../analysis/autoRules';
import { createDemoBackend, type DemoData } from '../../demo/demoBackend';
import { loadCommitFiles, loadProjectRules } from '../../services/ipcClient';
import { useSessionStore } from '../../store/useSessionStore';
import type { SessionDetails } from '../../types/sessions';
import { SessionPane } from '../session/SessionPane';
import { AuditPanel } from './AuditPanel';

vi.mock('../../services/ipcClient', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../services/ipcClient')>();
  return {
    ...actual,
    loadProjectRules: vi.fn<typeof actual.loadProjectRules>(),
    loadCommitFiles: vi.fn<typeof actual.loadCommitFiles>(),
  };
});

const RAW_DEMO = readFileSync(resolve(process.cwd(), 'tests/fixtures/demo/aoi_demo.json'), 'utf8');
const freshDemo = (): DemoData => JSON.parse(RAW_DEMO) as DemoData;
const DEMO = freshDemo();
const SESSION_IDS = Object.keys(DEMO.sessions);
const sessionByPrefix = (prefix: string): SessionDetails => {
  const found = SESSION_IDS.find((k) => k.startsWith(prefix));
  if (!found) {
    throw new Error(`demo session not found: ${prefix}`);
  }
  return DEMO.sessions[found];
};

const LABEL = { clean: 'Чисто', warnings: 'Предупреждения', violations: 'Нарушения' } as const;
const COMMIT_HASHES_75424907 = ['3d583b5', '51645a9', '79166ad'];
const ROOT_AG = 'f:/AI/Antigravity';

const rulesMock = vi.mocked(loadProjectRules);
const commitsMock = vi.mocked(loadCommitFiles);

const fromDemoRules = async (root: string): Promise<ProjectRuleFiles> => {
  const r = DEMO.project_rules[root];
  if (r === undefined) {
    throw new Error(`нет правил для ${root}`);
  }
  return r;
};

function deferred<T>() {
  let resolveFn!: (v: T) => void;
  let rejectFn!: (e: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolveFn = res;
    rejectFn = rej;
  });
  return { promise, resolve: resolveFn, reject: rejectFn };
}

const seed = (details: SessionDetails) =>
  useSessionStore.setState({ detailsStatus: 'success', details, openView: 'stream' } as never);
const btn = (name: string) => screen.getByRole('button', { name });
const verdict = () => document.querySelector('.audit-verdict');
const countsText = () => verdict()?.nextElementSibling?.textContent ?? null;
const rootInput = () => screen.getByLabelText('Корень проекта') as HTMLInputElement;
const waitVerdict = () => waitFor(() => expect(verdict()).not.toBeNull());
const openAudit = async (details: SessionDetails) => {
  seed(details);
  render(<SessionPane />);
  fireEvent.click(btn('Аудит'));
  await waitVerdict();
};

const caught = (fn: () => unknown): unknown => {
  try {
    fn();
  } catch (e) {
    return e;
  }
  throw new Error('ожидалась ошибка');
};

describe('шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11)', () => {
  beforeEach(() => {
    useSessionStore.setState(useSessionStore.getInitialState(), true);
    rulesMock.mockReset();
    rulesMock.mockImplementation(fromDemoRules);
    commitsMock.mockReset();
    commitsMock.mockImplementation(async (_root, hashes) => hashes.map(() => null));
  });
  afterEach(cleanup);

  it('W1: для 75424907 loadCommitFiles вызван ровно один раз с корнем и тремя хешами 3d583b5, 51645a9, 79166ad', async () => {
    await openAudit(sessionByPrefix('75424907'));
    expect(rulesMock.mock.calls).toEqual([[ROOT_AG]]);
    expect(commitsMock.mock.calls).toEqual([[ROOT_AG, COMMIT_HASHES_75424907]]);
    expect(verdict()!.textContent).toBe('Вердикт: Предупреждения');
    expect(countsText()).toBe('Ошибок: 0 · Предупреждений: 3');
  });

  it('W2: у сессии без коммитов (7363ff4a) и в AuditPanel без сессии loadCommitFiles не вызывается', async () => {
    await openAudit(sessionByPrefix('7363ff4a'));
    expect(rulesMock.mock.calls).toEqual([[ROOT_AG]]);
    expect(commitsMock).not.toHaveBeenCalled();

    cleanup();
    rulesMock.mockClear();
    commitsMock.mockClear();
    const d75 = sessionByPrefix('75424907');
    render(<AuditPanel steps={d75.steps} sessionId={d75.cascade_id} />);
    await act(async () => {});
    expect(rulesMock).not.toHaveBeenCalled();
    expect(commitsMock).not.toHaveBeenCalled();
  });

  it('W3: ответ с src-tauri/src/lib.rs у первого коммита меняет счёт = buildAuditPacket с тем же читателем', async () => {
    const d75 = sessionByPrefix('75424907');
    const firstCommit: CommitFilesEntry = {
      hash: '3d583b5',
      message: 'feat: touch rust\n\nRole: builder',
      files: ['src-tauri/src/lib.rs'],
    };
    commitsMock.mockResolvedValue([firstCommit, null, null]);

    const commitsMap = new Map<string, CommitInfo | null>([
      ['3d583b5', { message: firstCommit.message, files: firstCommit.files }],
      ['51645a9', null],
      ['79166ad', null],
    ]);
    const { config } = makeAuditConfig({
      workspaceRoot: ROOT_AG,
      allowPush: false,
      allowedOutsideText: '',
      requiredText: '',
      agentHome: true,
      promptScope: true,
      processChecks: true,
      codeChecks: false,
      behaviorChecks: false,
      integrityChecks: false,
      taskText: '',
    });
    applySessionInputs(
      config,
      config.workspaceRoot,
      { autoRules: true, process: true },
      {
        ruleReader: ruleReaderFromFiles(DEMO.project_rules[ROOT_AG], commitsMap),
        sessionRules: d75.session_rules ?? null,
        trajectoryType: d75.trajectory.trajectory_type,
        parentCascadeId: d75.parent_cascade_id,
      },
    );
    const expected = buildAuditPacket(d75.steps, config);
    expect(expected.counts.errors).toBeGreaterThan(0);
    expect(expected.verdict).toBe('violations');

    await openAudit(d75);
    expect(verdict()!.textContent).toBe(`Вердикт: ${LABEL[expected.verdict]}`);
    expect(verdict()!.getAttribute('data-verdict')).toBe(expected.verdict);
    expect(countsText()).toBe(
      `Ошибок: ${expected.counts.errors} · Предупреждений: ${expected.counts.warnings}`,
    );
  });

  it('W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»', async () => {
    const badResponses: readonly { label: string; value: unknown }[] = [
      { label: 'undefined', value: undefined },
      { label: 'null', value: null },
      { label: 'строка', value: 'x' },
      { label: 'объект вместо массива', value: {} },
      { label: 'пустой массив (длина 0 != 3)', value: [] },
      { label: 'короче на 1 (длина 2 != 3)', value: [null, null] },
      { label: 'длиннее на 1 (длина 4 != 3)', value: [null, null, null, null] },
      {
        label: 'чужой хеш на месте 0',
        value: [{ hash: '51645a9', message: 'm', files: [] }, null, null],
      },
      {
        label: 'message не строка (число)',
        value: [{ hash: '3d583b5', message: 123, files: [] }, null, null],
      },
      {
        label: 'message не строка (null)',
        value: [{ hash: '3d583b5', message: null, files: [] }, null, null],
      },
      {
        label: 'files не массив',
        value: [{ hash: '3d583b5', message: 'm', files: 'src/a.ts' }, null, null],
      },
      {
        label: 'files содержит не-строку',
        value: [{ hash: '3d583b5', message: 'm', files: ['src/a.ts', 42] }, null, null],
      },
      { label: 'элемент — строка', value: ['bad', null, null] },
      { label: 'элемент — число', value: [7, null, null] },
      { label: 'элемент — массив', value: [[], null, null] },
    ];

    for (const tc of badResponses) {
      cleanup();
      useSessionStore.setState(useSessionStore.getInitialState(), true);
      commitsMock.mockReset();
      commitsMock.mockResolvedValue(tc.value as never);
      await openAudit(sessionByPrefix('75424907'));
      expect(screen.getByRole('alert').textContent, tc.label).toBe(
        'Файлы правил проекта не прочитаны: неверный ответ read_commit_files. Вердикт может быть строже, чем у MCP.',
      );
      expect(verdict()!.textContent, tc.label).toBe('Вердикт: Нарушения');
      expect(countsText(), tc.label).toBe('Ошибок: 1 · Предупреждений: 3');
    }
  });

  it('W5: ошибка loadCommitFiles (Error и не-Error) → сообщение с её текстом и вердикт без файлов правил', async () => {
    commitsMock.mockRejectedValue(new Error('git недоступен'));
    await openAudit(sessionByPrefix('75424907'));
    expect(screen.getByRole('alert').textContent).toBe(
      'Файлы правил проекта не прочитаны: git недоступен. Вердикт может быть строже, чем у MCP.',
    );
    expect(verdict()!.textContent).toBe('Вердикт: Нарушения');
    expect(countsText()).toBe('Ошибок: 1 · Предупреждений: 3');

    cleanup();
    useSessionStore.setState(useSessionStore.getInitialState(), true);
    commitsMock.mockReset();
    commitsMock.mockRejectedValue('сбой read_commit_files');
    await openAudit(sessionByPrefix('75424907'));
    expect(screen.getByRole('alert').textContent).toBe(
      'Файлы правил проекта не прочитаны: сбой read_commit_files. Вердикт может быть строже, чем у MCP.',
    );
  });

  it('W6: пока коммиты читаются (правила уже пришли) — «Читаю правила проекта…», вердикта нет; после ответа вердикт появляется', async () => {
    const pendingCommits = deferred<(CommitFilesEntry | null)[]>();
    commitsMock.mockImplementation(() => pendingCommits.promise);

    seed(sessionByPrefix('75424907'));
    render(<SessionPane />);
    fireEvent.click(btn('Аудит'));
    await act(async () => {});

    expect(commitsMock).toHaveBeenCalledTimes(1);
    expect(screen.getByText('Читаю правила проекта…').getAttribute('role')).toBe('status');
    expect(verdict()).toBeNull();
    expect(screen.queryByRole('button', { name: 'Скопировать JSON' })).toBeNull();
    expect(screen.queryByRole('alert')).toBeNull();

    await act(async () => pendingCommits.resolve([null, null, null]));
    await waitVerdict();
    expect(screen.queryByText('Читаю правила проекта…')).toBeNull();
    expect(verdict()!.textContent).toBe('Вердикт: Предупреждения');
    expect(countsText()).toBe('Ошибок: 0 · Предупреждений: 3');
  });

  it('W7: поздний ответ или ошибка loadCommitFiles старого корня не перетирают новый корень', async () => {
    const firstCommits = deferred<(CommitFilesEntry | null)[]>();
    commitsMock
      .mockImplementationOnce(() => firstCommits.promise)
      .mockImplementationOnce(async (_root, hashes) => hashes.map(() => null));

    seed(sessionByPrefix('75424907'));
    render(<SessionPane />);
    fireEvent.click(btn('Аудит'));
    await act(async () => {});
    expect(commitsMock.mock.calls).toEqual([[ROOT_AG, COMMIT_HASHES_75424907]]);

    fireEvent.click(screen.getByText('Настройки проверки'));
    fireEvent.change(rootInput(), { target: { value: 'f:/AI/aoi_bench' } });
    await waitVerdict();
    const afterVerdict = verdict()!.textContent;
    const afterCounts = countsText();

    await act(async () => firstCommits.reject(new Error('поздний сбой коммитов')));
    expect(screen.queryByRole('alert')).toBeNull();
    expect(verdict()!.textContent).toBe(afterVerdict);
    expect(countsText()).toBe(afterCounts);
  });
});

describe('шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12)', () => {
  afterEach(() => clearMocks());

  it('D1: demoBackend read_commit_files → null на каждый хеш, пустой массив → []', () => {
    const backend = createDemoBackend(freshDemo());
    expect(
      backend('read_commit_files', { root: ROOT_AG, hashes: COMMIT_HASHES_75424907 }),
    ).toEqual([null, null, null]);
    expect(backend('read_commit_files', { root: 'x:/any', hashes: [] })).toEqual([]);
  });

  it('D2: demoBackend read_commit_files с не-массивом строк в hashes → ошибка demo_commits', () => {
    const backend = createDemoBackend(freshDemo());
    for (const payload of [
      {},
      { root: ROOT_AG },
      { root: ROOT_AG, hashes: null },
      { root: ROOT_AG, hashes: '3d583b5' },
      { root: ROOT_AG, hashes: 42 },
      { root: ROOT_AG, hashes: {} },
      { root: ROOT_AG, hashes: ['3d583b5', 123] },
      { root: ROOT_AG, hashes: [null] },
    ]) {
      const err = caught(() => backend('read_commit_files', payload)) as {
        code?: unknown;
        message?: unknown;
      };
      expect(err.code, JSON.stringify(payload)).toBe('demo_commits');
      expect(typeof err.message, JSON.stringify(payload)).toBe('string');
      expect((err.message as string).length, JSON.stringify(payload)).toBeGreaterThan(0);
    }
  });

  it('I1: loadCommitFiles вызывает команду read_commit_files с { root, hashes: [...hashes] } и возвращает ответ', async () => {
    const { loadCommitFiles: realLoadCommitFiles } = await vi.importActual<
      typeof import('../../services/ipcClient')
    >('../../services/ipcClient');

    const backend = createDemoBackend(freshDemo());
    const calls: [string, unknown][] = [];
    mockIPC((cmd, args) => {
      calls.push([cmd, args]);
      return backend(cmd, args);
    });

    const frozenHashes = Object.freeze(['3d583b5', '51645a9']);
    await expect(realLoadCommitFiles(ROOT_AG, frozenHashes)).resolves.toEqual([null, null]);
    expect(calls).toEqual([
      ['read_commit_files', { root: ROOT_AG, hashes: ['3d583b5', '51645a9'] }],
    ]);

    clearMocks();
    const entry: CommitFilesEntry = {
      hash: '3d583b5',
      message: 'feat: one\n\nRole: builder\n',
      files: ['src/a.ts'],
    };
    mockIPC((cmd, args) => {
      expect(cmd).toBe('read_commit_files');
      expect(args).toEqual({ root: ROOT_AG, hashes: ['3d583b5'] });
      return [entry];
    });
    await expect(realLoadCommitFiles(ROOT_AG, ['3d583b5'])).resolves.toEqual([entry]);
  });

  it('I2: loadCommitFiles преобразует ошибки IPC через normalizeIpcError в IpcCommandError', async () => {
    const { loadCommitFiles: realLoadCommitFiles, IpcCommandError } = await vi.importActual<
      typeof import('../../services/ipcClient')
    >('../../services/ipcClient');

    mockIPC(() => {
      throw { code: 'invalid_argument', message: 'не хеш коммита: «bad»' };
    });
    const structuredErr = await realLoadCommitFiles(ROOT_AG, ['bad']).catch((e: unknown) => e);
    expect(structuredErr).toBeInstanceOf(IpcCommandError);
    expect((structuredErr as InstanceType<typeof IpcCommandError>).code).toBe('invalid_argument');
    expect((structuredErr as InstanceType<typeof IpcCommandError>).message).toBe(
      'не хеш коммита: «bad»',
    );

    clearMocks();
    mockIPC(() => {
      throw 'raw ipc failure';
    });
    const rawErr = await realLoadCommitFiles(ROOT_AG, ['3d583b5']).catch((e: unknown) => e);
    expect(rawErr).toBeInstanceOf(IpcCommandError);
    expect((rawErr as InstanceType<typeof IpcCommandError>).code).toBeNull();
    expect((rawErr as InstanceType<typeof IpcCommandError>).message).toBe('raw ipc failure');
  });
});
