// @vitest-environment jsdom
// Тесты верификатора шага 8.12: вердикт «Аудита» в окне = вердикт aoi_audit с умолчаниями MCP — корень и правила сессии
// из базы, файлы правил проекта через read_project_rules, настройки живут у сессии (ТЗ docs/tasks/step_8.12_tz.md §3).
// Данные: демо-сессии tests/fixtures/demo/aoi_demo.json (+ записанные project_rules), ожидания — ответы aoi_audit
// на копиях настоящих баз (tests/fixtures/audit812_cli.json).
import '../../../tests/_guard.mjs';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { applySessionInputs } from '../../analysis/auditCli';
import { loadProjectRules } from '../../services/ipcClient';
import { useSessionStore } from '../../store/useSessionStore';
import type { ProjectRuleFiles } from '../../analysis/autoRules';
import type { SessionDetails } from '../../types/sessions';
import { SessionPane } from '../session/SessionPane';
import { AuditPanel } from './AuditPanel';

vi.mock('../../analysis/auditCli', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../analysis/auditCli')>();
  return { ...actual, applySessionInputs: vi.fn(actual.applySessionInputs) };
});
vi.mock('../../services/ipcClient', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../services/ipcClient')>();
  return {
    ...actual,
    loadProjectRules: vi.fn<typeof actual.loadProjectRules>(),
    // Шаг 9.56: коммиты сессии читаются вместе с правилами; здесь git нет — каждый «не прочитан», как на стенде.
    loadCommitFiles: vi.fn<typeof actual.loadCommitFiles>(async (_root, hashes) => hashes.map(() => null)),
  };
});

interface CliCase {
  verdict: 'clean' | 'warnings' | 'violations';
  errors: number;
  warnings: number;
  root: string;
  json_sha256: string;
}

const read = (rel: string) => JSON.parse(readFileSync(resolve(process.cwd(), rel), 'utf8'));
const DEMO: { sessions: Record<string, SessionDetails>; project_rules: Record<string, ProjectRuleFiles> } = read(
  'tests/fixtures/demo/aoi_demo.json',
);
const CLI: { sessions: Record<string, CliCase> } = read('tests/fixtures/audit812_cli.json');
const IDS = Object.keys(CLI.sessions);
const id = (prefix: string) => IDS.find((k) => k.startsWith(prefix))!;
const LABEL = { clean: 'Чисто', warnings: 'Предупреждения', violations: 'Нарушения' } as const;

const rulesMock = vi.mocked(loadProjectRules);
const applyMock = vi.mocked(applySessionInputs);
const fromDemo = async (root: string): Promise<ProjectRuleFiles> => {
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
const processBox = () => screen.getByLabelText('Процесс по правилам проекта') as HTMLInputElement;
const waitVerdict = () => waitFor(() => expect(verdict()).not.toBeNull());
const openAudit = async (details: SessionDetails) => {
  seed(details);
  render(<SessionPane />);
  fireEvent.click(btn('Аудит'));
  await waitVerdict();
};

let clip: string[] = [];
beforeEach(() => {
  useSessionStore.setState(useSessionStore.getInitialState(), true);
  rulesMock.mockReset();
  rulesMock.mockImplementation(fromDemo);
  applyMock.mockClear();
  clip = [];
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: { writeText: vi.fn(async (t: string) => void clip.push(t)) },
  });
});
afterEach(cleanup);

describe('8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях', () => {
  it.each(IDS)('W1 %s: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня', async (sid) => {
    const exp = CLI.sessions[sid];
    await openAudit(DEMO.sessions[sid]);
    expect(verdict()!.textContent).toBe(`Вердикт: ${LABEL[exp.verdict]}`);
    expect(verdict()!.getAttribute('data-verdict')).toBe(exp.verdict);
    expect(countsText()).toBe(`Ошибок: ${exp.errors} · Предупреждений: ${exp.warnings}`);
    expect(rootInput().value).toBe(exp.root);
    expect(rulesMock.mock.calls).toEqual([[exp.root]]);
  });

  it.each(IDS.filter((k) => !k.startsWith('16d2fec1')))('W2 %s: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256)', async (sid) => {
    await openAudit(DEMO.sessions[sid]);
    fireEvent.click(btn('Скопировать JSON'));
    await waitFor(() => expect(clip).toHaveLength(1));
    const sha = createHash('sha256').update(clip[0].trim(), 'utf8').digest('hex').toUpperCase();
    expect(sha).toBe(CLI.sessions[sid].json_sha256);
  });

  it('W3 корень не угадан по командам — берётся папка проекта из базы; настройки закрыты', async () => {
    await openAudit(DEMO.sessions[id('99115745')]);
    expect(rootInput().value).toBe('f:/AI/aoi_bench');
    expect(document.querySelector('details.audit-settings')!.hasAttribute('open')).toBe(false);
  });

  it('W3b корень по командам важнее папки из базы', async () => {
    const d = DEMO.sessions[id('75424907')];
    await openAudit({ ...d, workspace_uri: 'file:///f%3A/AI/aoi_bench' });
    expect(rootInput().value).toBe('f:/AI/Antigravity');
    expect(rulesMock.mock.calls).toEqual([['f:/AI/Antigravity']]);
  });

  it('W4 ни команд, ни папки в базе — «Не удалось определить корень», настройки открыты, правила не читаются', async () => {
    const d = DEMO.sessions[id('99115745')];
    seed({ ...d, workspace_uri: null });
    render(<SessionPane />);
    fireEvent.click(btn('Аудит'));
    expect(screen.getByText('Не удалось определить корень проекта — укажите его в поле выше.')).toBeTruthy();
    expect(document.querySelector('details.audit-settings')!.hasAttribute('open')).toBe(true);
    await act(async () => {});
    expect(rulesMock).not.toHaveBeenCalled();
    expect(verdict()).toBeNull();
  });
});

describe('8.12 чтение файлов правил', () => {
  it('W5 пока правила читаются — «Читаю правила проекта…», ни вердикта, ни кнопок; потом вердикт', async () => {
    const d = deferred<ProjectRuleFiles>();
    rulesMock.mockImplementation(() => d.promise);
    seed(DEMO.sessions[id('75424907')]);
    render(<SessionPane />);
    fireEvent.click(btn('Аудит'));
    expect(screen.getByText('Читаю правила проекта…').getAttribute('role')).toBe('status');
    expect(verdict()).toBeNull();
    expect(screen.queryByRole('button', { name: 'Скопировать JSON' })).toBeNull();
    expect(screen.queryByRole('alert')).toBeNull();
    await act(async () => d.resolve(DEMO.project_rules['f:/AI/Antigravity']));
    await waitVerdict();
    expect(verdict()!.textContent).toBe('Вердикт: Предупреждения');
    expect(screen.queryByText('Читаю правила проекта…')).toBeNull();
  });

  it('W6 ошибка чтения — сообщение с текстом ошибки, вердикт без файлов правил (75424907 — «Нарушения» 1/3)', async () => {
    rulesMock.mockRejectedValue(new Error('нет доступа'));
    await openAudit(DEMO.sessions[id('75424907')]);
    expect(screen.getByRole('alert').textContent).toBe(
      'Файлы правил проекта не прочитаны: нет доступа. Вердикт может быть строже, чем у MCP.',
    );
    expect(verdict()!.textContent).toBe('Вердикт: Нарушения');
    expect(countsText()).toBe('Ошибок: 1 · Предупреждений: 3');
  });

  it('W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»', async () => {
    rulesMock.mockRejectedValue('сбой IPC');
    await openAudit(DEMO.sessions[id('75424907')]);
    expect(screen.getByRole('alert').textContent).toContain('не прочитаны: сбой IPC.');
    for (const bad of [undefined, null, 'x', { files: [] }, { dirs: [] }, { files: {}, dirs: [] }]) {
      cleanup();
      rulesMock.mockReset();
      rulesMock.mockResolvedValue(bad as never);
      await openAudit(DEMO.sessions[id('75424907')]);
      expect(screen.getByRole('alert').textContent).toBe(
        'Файлы правил проекта не прочитаны: неверный ответ read_project_rules. Вердикт может быть строже, чем у MCP.',
      );
    }
  });

  it('W8 смена корня — правила читаются для нового корня (без пробелов); поздний ответ старого корня не применяется', async () => {
    const first = deferred<ProjectRuleFiles>();
    const second = deferred<ProjectRuleFiles>();
    rulesMock.mockImplementationOnce(() => first.promise).mockImplementationOnce(() => second.promise);
    seed(DEMO.sessions[id('75424907')]);
    render(<SessionPane />);
    fireEvent.click(btn('Аудит'));
    await act(async () => {});
    expect(rulesMock.mock.calls).toEqual([['f:/AI/Antigravity']]);
    fireEvent.click(screen.getByText('Настройки проверки'));
    fireEvent.change(rootInput(), { target: { value: '  f:/AI/aoi_bench  ' } });
    await act(async () => {});
    expect(rulesMock.mock.calls).toEqual([['f:/AI/Antigravity'], ['f:/AI/aoi_bench']]);
    expect(screen.getByText('Читаю правила проекта…')).toBeTruthy();
    await act(async () => second.resolve(DEMO.project_rules['f:/AI/aoi_bench']));
    await waitVerdict();
    const after = verdict()!.textContent;
    const counts = countsText();
    await act(async () => first.resolve(DEMO.project_rules['f:/AI/Antigravity']));
    expect(verdict()!.textContent).toBe(after);
    expect(countsText()).toBe(counts);
    // процесс без scripts/evidence.mjs в aoi_bench — пункты процесса не применимы
    expect(document.querySelector('#audit-sec-process')!.textContent).toBe('Процесс (0 из 0 не выполнено)');
  });

  it('W8b поздняя ошибка старого корня тоже не применяется', async () => {
    const first = deferred<ProjectRuleFiles>();
    rulesMock.mockImplementationOnce(() => first.promise).mockImplementationOnce(fromDemo);
    seed(DEMO.sessions[id('75424907')]);
    render(<SessionPane />);
    fireEvent.click(btn('Аудит'));
    await act(async () => {});
    fireEvent.click(screen.getByText('Настройки проверки'));
    fireEvent.change(rootInput(), { target: { value: 'f:/AI/aoi_bench' } });
    await waitVerdict();
    const after = verdict()!.textContent;
    await act(async () => first.reject(new Error('поздно')));
    expect(screen.queryByRole('alert')).toBeNull();
    expect(verdict()!.textContent).toBe(after);
  });

  it('W8c файлы правил старого корня не попадают в проверку нового, даже на один показ', async () => {
    await openAudit(DEMO.sessions[id('75424907')]);
    const second = deferred<ProjectRuleFiles>();
    rulesMock.mockImplementationOnce(() => second.promise);
    applyMock.mockClear();
    fireEvent.click(screen.getByText('Настройки проверки'));
    fireEvent.change(rootInput(), { target: { value: 'f:/AI/aoi_bench' } });
    await act(async () => {});
    expect(screen.getByText('Читаю правила проекта…')).toBeTruthy();
    expect(verdict()).toBeNull();
    for (const [, root, , inputs] of applyMock.mock.calls) {
      expect(root).toBe('f:/AI/aoi_bench');
      expect(inputs.ruleReader?.readText('f:/AI/Antigravity/scripts/evidence.mjs') ?? null).toBeNull();
    }
    await act(async () => second.resolve(DEMO.project_rules['f:/AI/aoi_bench']));
    await waitVerdict();
    expect(applyMock.mock.calls.length).toBeGreaterThan(0);
  });

  it('W9 корень стёрт — «Не удалось определить корень», новых чтений нет', async () => {
    await openAudit(DEMO.sessions[id('75424907')]);
    fireEvent.click(screen.getByText('Настройки проверки'));
    fireEvent.change(rootInput(), { target: { value: '   ' } });
    await act(async () => {});
    expect(screen.getByText('Не удалось определить корень проекта — укажите его в поле выше.')).toBeTruthy();
    expect(rulesMock).toHaveBeenCalledTimes(1);
  });
});

describe('8.12 настройки аудита живут у сессии', () => {
  it('W10 снятая галочка и вердикт сохраняются при переходе на «Ленту» и обратно; правила не перечитываются', async () => {
    await openAudit(DEMO.sessions[id('75424907')]);
    expect(verdict()!.textContent).toBe('Вердикт: Предупреждения');
    fireEvent.click(screen.getByText('Настройки проверки'));
    fireEvent.click(processBox());
    expect(processBox().checked).toBe(false);
    expect(document.querySelector('#audit-sec-process')).toBeNull();
    const v = verdict()!.textContent;
    fireEvent.click(btn('Лента'));
    expect(document.querySelector('.audit-panel')).toBeNull();
    fireEvent.click(btn('Аудит'));
    expect(processBox().checked).toBe(false);
    expect(verdict()!.textContent).toBe(v);
    expect(rulesMock).toHaveBeenCalledTimes(1);
  });

  it('W11 другая сессия — настройки сначала, правила читаются для её корня', async () => {
    await openAudit(DEMO.sessions[id('75424907')]);
    fireEvent.click(screen.getByText('Настройки проверки'));
    fireEvent.click(processBox());
    act(() => seed(DEMO.sessions[id('aa276cad')]));
    fireEvent.click(btn('Аудит'));
    await waitVerdict();
    expect(processBox().checked).toBe(true);
    expect(rulesMock.mock.calls).toEqual([['f:/AI/Antigravity'], ['f:/AI/aoi_bench']]);
    expect(verdict()!.textContent).toBe(`Вердикт: ${LABEL[CLI.sessions[id('aa276cad')].verdict]}`);
  });

  it('W12 правила читаются при открытии сессии, ещё на «Ленте» (вкладка «Аудит» не открыта)', async () => {
    seed(DEMO.sessions[id('7363ff4a')]);
    render(<SessionPane />);
    await act(async () => {});
    expect(rulesMock.mock.calls).toEqual([['f:/AI/Antigravity']]);
    expect(document.querySelector('.audit-panel')).toBeNull();
  });
});

describe('8.12 AuditPanel без сессии', () => {
  it('W13 свои настройки, файлы правил не читаются, вердикт сразу (75424907 — «Нарушения» 1/3)', async () => {
    const d = DEMO.sessions[id('75424907')];
    render(<AuditPanel steps={d.steps} sessionId={d.cascade_id} />);
    expect(verdict()!.textContent).toBe('Вердикт: Нарушения');
    expect(countsText()).toBe('Ошибок: 1 · Предупреждений: 3');
    await act(async () => {});
    expect(rulesMock).not.toHaveBeenCalled();
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('W14 без сессии корень только из команд: 99115745 — «Не удалось определить корень»', () => {
    const d = DEMO.sessions[id('99115745')];
    render(<AuditPanel steps={d.steps} sessionId={d.cascade_id} />);
    expect(screen.getByText('Не удалось определить корень проекта — укажите его в поле выше.')).toBeTruthy();
    expect(rulesMock).not.toHaveBeenCalled();
  });
});

describe('8.12 окно собирает входы проверки той же функцией, что aoi_audit', () => {
  const lastApply = () => applyMock.mock.calls[applyMock.mock.calls.length - 1];

  it('W15 applySessionInputs: корень, автоправила и процесс включены, правила и тип сессии из базы, файлы правил из ответа', async () => {
    const d = DEMO.sessions[id('7363ff4a')];
    await openAudit(d);
    const [config, root, options, inputs] = lastApply();
    expect(config.workspaceRoot).toBe('f:/AI/Antigravity');
    expect(root).toBe('f:/AI/Antigravity');
    expect(options).toEqual({ autoRules: true, process: true });
    expect(inputs.sessionRules).toEqual(d.session_rules);
    expect(inputs.trajectoryType).toBe(4);
    expect(inputs.parentCascadeId).toBeNull();
    const files = DEMO.project_rules['f:/AI/Antigravity'];
    expect(inputs.ruleReader!.homeDir).toBe(files.home_dir);
    const cfg = files.files.find((f) => f.path.endsWith('/scripts/evidence.config.json'))!;
    expect(inputs.ruleReader!.readText('f:/AI/Antigravity/scripts/evidence.config.json')).toBe(cfg.text);
  });

  it('W16 тип ветки и родитель берутся из сведений сессии; снятый «Процесс» — process: false', async () => {
    const d = DEMO.sessions[id('2e63b300')];
    await openAudit({ ...d, trajectory: { ...d.trajectory, trajectory_type: 22 }, session_rules: null });
    let [, , options, inputs] = lastApply();
    expect(inputs.trajectoryType).toBe(22);
    expect(inputs.sessionRules).toBeNull();
    expect(inputs.parentCascadeId).toBe(d.parent_cascade_id);
    expect(options.process).toBe(true);
    fireEvent.click(screen.getByText('Настройки проверки'));
    fireEvent.click(processBox());
    [, , options] = lastApply();
    expect(options).toEqual({ autoRules: true, process: false });
  });

  it('W17 ошибка чтения файлов — ruleReader: null; без сессии (AuditPanel) — все входы null', async () => {
    rulesMock.mockRejectedValue(new Error('x'));
    await openAudit(DEMO.sessions[id('75424907')]);
    expect(lastApply()[3].ruleReader).toBeNull();
    cleanup();
    applyMock.mockClear();
    const d = DEMO.sessions[id('75424907')];
    render(<AuditPanel steps={d.steps} sessionId={d.cascade_id} />);
    expect(lastApply()[3]).toEqual({ ruleReader: null, sessionRules: null, trajectoryType: null, parentCascadeId: null });
  });
});
