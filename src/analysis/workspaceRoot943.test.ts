// Тесты шага 9.43 (п.5 ТЗ): workspaceFromUri, resolveWorkspaceRoot, runAuditCli, scripts/aoi_audit.mjs и VERIFIER_GUIDE.md.
// tests/fixtures/workspace943_real.json — реальные сессии Antigravity (дамп aoi_dump + поле 7 trajectory_metadata_blob).
// SYNTHETIC-FIXTURE: синтетические шаги DecodedStep с run_command/Cwd для проверки приоритета угадывания (п.5.6) и пустые шаги для --repo (п.5.11); спецификация: docs/tasks/step_9.43_tz.md п.2 и п.5.
import '../../tests/_guard.mjs';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { afterAll, describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import {
  parseCliArgs,
  resolveWorkspaceRoot,
  runAuditCli,
  workspaceFromUri,
  type CliArgs,
} from './auditCli';

interface FixtureCaseExpect {
  exit: number;
  workspaceRoot: string | null;
  verdict: string | null;
  stderr: string;
}

interface FixtureCase943 {
  id: string;
  note: string;
  workspace_uri: string | null;
  guess: string | null;
  expect: FixtureCaseExpect;
  steps: DecodedStep[];
}

interface Fixture943 {
  _source: string;
  cases: FixtureCase943[];
}

const ROOT_DIR = process.cwd();
const CLI_SCRIPT = resolve(ROOT_DIR, 'scripts/aoi_audit.mjs');
const GUIDE_PATH = resolve(ROOT_DIR, 'docs/VERIFIER_GUIDE.md');
const FIXTURE: Fixture943 = JSON.parse(
  readFileSync(resolve(ROOT_DIR, 'tests/fixtures/workspace943_real.json'), 'utf8'),
) as Fixture943;

const findCase = (prefix: string): FixtureCase943 => {
  const found = FIXTURE.cases.find((c) => c.id.startsWith(prefix));
  if (!found) {
    throw new Error(`В фикстуре workspace943_real.json не найден случай ${prefix}`);
  }
  return found;
};

const parseOk = (argv: string[]): CliArgs => {
  const parsed = parseCliArgs(argv);
  if (parsed.kind !== 'ok') {
    throw new Error(`Ожидался разбор ok, получено: ${JSON.stringify(parsed)}`);
  }
  return parsed.args;
};

const tmpDir = mkdtempSync(join(tmpdir(), 'aoi-ws943-'));
afterAll(() => {
  rmSync(tmpDir, { recursive: true, force: true });
});

const runCli = (args: string[]) => {
  const res = spawnSync(process.execPath, [CLI_SCRIPT, ...args], {
    encoding: 'utf8',
    timeout: 60_000,
    maxBuffer: 1 << 28,
  });
  return { code: res.status, stdout: res.stdout, stderr: res.stderr };
};

const writeTmpFile = (name: string, content: string): string => {
  const filePath = join(tmpDir, name);
  writeFileSync(filePath, content, 'utf8');
  return filePath;
};

const makeCwdStep = (cwd: string): DecodedStep => ({
  idx: 0,
  step_type: 'ModelTurn',
  status: 3,
  user_prompt: null,
  thoughts: null,
  final_response: null,
  tool_calls: [
    {
      call_id: 'call_cwd_943',
      tool_name: 'run_command',
      arguments: {
        CommandLine: 'echo ok',
        Cwd: cwd,
      },
    },
  ],
  tool_result: null,
});

describe('шаг 9.43: workspaceFromUri (п.2.1, п.5.5)', () => {
  it('T5.1: корректные file:/// URI декодируются по правилам п.2.1 и п.5.5', () => {
    expect(workspaceFromUri('file:///f%3A/AI/aoi_bench')).toBe('f:/AI/aoi_bench');
    expect(workspaceFromUri('file:///F:/AI/X/')).toBe('F:/AI/X');
    expect(workspaceFromUri('file:///home/u/proj')).toBe('/home/u/proj');
    expect(workspaceFromUri('file:///f%3A/')).toBe('f:');
    expect(workspaceFromUri('file:///f%3A/AI/a%20b')).toBe('f:/AI/a b');
    expect(workspaceFromUri('file:///f%3A/AI/%D0%BF%D1%80%D0%BE%D0%B5%D0%BA%D1%82')).toBe(
      'f:/AI/проект',
    );
    expect(workspaceFromUri('file:///Users/u/p//')).toBe('/Users/u/p');
    expect(workspaceFromUri('file:///C%3A/MyProj/Sub%5CDir/')).toBe('C:/MyProj/Sub\\Dir');
  });

  it('T5.2: некорректные URI, битое кодирование и не-строки возвращают null', () => {
    const invalidInputs: unknown[] = [
      'file:///',
      'file:////',
      'file://host/share',
      'FILE:///f%3A/x',
      'vscode-remote://wsl/x',
      'file:///f%3A/%E0%A4%A',
      '',
      null,
      undefined,
      123,
      { uri: 'file:///f%3A/x' },
      ['file:///f%3A/x'],
      'f:/AI/x',
    ];
    for (const input of invalidInputs) {
      expect(workspaceFromUri(input), JSON.stringify(input)).toBeNull();
    }
  });
});

describe('шаг 9.43: resolveWorkspaceRoot (п.2.2, п.5.6)', () => {
  it('T6.1: явный root (с пробелами по краям) важнее угадывания и папки из базы', () => {
    const stepsWithCwd = [makeCwdStep('f:/AI/guessed_proj')];
    expect(
      resolveWorkspaceRoot('  D:/Explicit/Root  ', stepsWithCwd, 'file:///f%3A/AI/from_db'),
    ).toBe('D:/Explicit/Root');
  });

  it('T6.2: root из пробелов и null как отсутствующий; угадывание (Cwd) важнее папки из базы', () => {
    const stepsWithCwd = [makeCwdStep('f:/AI/guessed_proj')];
    expect(resolveWorkspaceRoot('   \t\n ', stepsWithCwd, 'file:///f%3A/AI/from_db')).toBe(
      'f:/AI/guessed_proj',
    );
    expect(resolveWorkspaceRoot(null, stepsWithCwd, 'file:///f%3A/AI/from_db')).toBe(
      'f:/AI/guessed_proj',
    );
  });

  it('T6.3: без явного root и угадывания берётся папка из базы; без всех источников → null', () => {
    expect(resolveWorkspaceRoot(null, [], 'file:///f%3A/AI/from_db')).toBe('f:/AI/from_db');
    expect(resolveWorkspaceRoot('   ', [], 'file:///home/user/proj/')).toBe('/home/user/proj');
    expect(resolveWorkspaceRoot(null, [], null)).toBeNull();
    expect(resolveWorkspaceRoot('  ', [], 'vscode-remote://wsl/x')).toBeNull();
  });

  it('T6.4: реальный срез e98b94fa — угадывание (f:/AI/Antigravity) важнее базы (.SKILLS.SH)', () => {
    const caseE98 = findCase('e98b94fa');
    expect(caseE98.workspace_uri).toBe('file:///f%3A/AI/.SKILLS.SH');
    expect(resolveWorkspaceRoot(null, caseE98.steps, caseE98.workspace_uri)).toBe(
      'f:/AI/Antigravity',
    );
  });
});

describe('шаг 9.43: реальная фикстура workspace943_real.json (п.4.1, п.5.7–5.9)', () => {
  it('T7.0: фикстура содержит все 5 ожидаемых реальных сессий', () => {
    expect(FIXTURE.cases.map((c) => c.id.slice(0, 8))).toEqual([
      'b95adcd1',
      '2e63b300',
      '7e634c22',
      'f8d088c5',
      'e98b94fa',
    ]);
  });

  for (const c of FIXTURE.cases) {
    it(`T7 (${c.id.slice(0, 8)}): runAuditCli совпадает с expect (${c.note})`, () => {
      const args = parseOk(['s.db', '--format', 'json']);
      const res = runAuditCli({
        steps: c.steps,
        sessionId: c.id,
        args,
        requireFileText: null,
        promptText: null,
        workspaceUri: c.workspace_uri,
      });

      expect(res.exitCode).toBe(c.expect.exit);
      expect(res.stderr).toBe(c.expect.stderr);
      if (c.expect.exit === 64) {
        expect(res.stdout).toBe('');
        expect(c.expect.workspaceRoot).toBeNull();
        expect(c.expect.verdict).toBeNull();
      } else {
        const parsed = JSON.parse(res.stdout) as {
          workspaceRoot: string;
          verdict: string;
        };
        expect(parsed.workspaceRoot).toBe(c.expect.workspaceRoot);
        expect(parsed.verdict).toBe(c.expect.verdict);
      }
    });
  }

  it('T8: b95adcd1 без workspaceUri и с null → код 64; с --root F:/AI/other и workspaceUri → F:/AI/other', () => {
    const b95 = findCase('b95adcd1');
    const expectedErr = 'Не удалось определить корень проекта — укажите --root.\n';
    const baseArgs = parseOk(['s.db', '--format', 'json']);

    const withoutField = runAuditCli({
      steps: b95.steps,
      sessionId: b95.id,
      args: baseArgs,
      requireFileText: null,
      promptText: null,
    });
    expect(withoutField).toEqual({ exitCode: 64, stdout: '', stderr: expectedErr });

    const withNull = runAuditCli({
      steps: b95.steps,
      sessionId: b95.id,
      args: baseArgs,
      requireFileText: null,
      promptText: null,
      workspaceUri: null,
    });
    expect(withNull).toEqual({ exitCode: 64, stdout: '', stderr: expectedErr });

    const withRoot = runAuditCli({
      steps: b95.steps,
      sessionId: b95.id,
      args: parseOk(['s.db', '--format', 'json', '--root', 'F:/AI/other']),
      requireFileText: null,
      promptText: null,
      workspaceUri: b95.workspace_uri,
    });
    expect(withRoot.exitCode).not.toBe(64);
    expect(withRoot.stderr).toBe('');
    const parsed = JSON.parse(withRoot.stdout) as { workspaceRoot: string };
    expect(parsed.workspaceRoot).toBe('F:/AI/other');
  });

  it('T9: папка из базы влияет на проверку, а не только на шапку (2e63b300)', () => {
    const c2e = findCase('2e63b300');
    const args = parseOk(['s.db', '--format', 'json']);

    const resReal = runAuditCli({
      steps: c2e.steps,
      sessionId: c2e.id,
      args,
      requireFileText: null,
      promptText: null,
      workspaceUri: c2e.workspace_uri,
    });
    const resElsewhere = runAuditCli({
      steps: c2e.steps,
      sessionId: c2e.id,
      args,
      requireFileText: null,
      promptText: null,
      workspaceUri: 'file:///f%3A/AI/elsewhere',
    });

    expect(resReal.exitCode).not.toBe(64);
    expect(resElsewhere.exitCode).not.toBe(64);
    expect(resReal.stderr).toBe('');
    expect(resElsewhere.stderr).toBe('');

    const outReal = JSON.parse(resReal.stdout) as {
      workspaceRoot: string;
      violations: Array<{ rule: string; title: string }>;
      outside: Array<{ path: string }>;
    };
    const outElsewhere = JSON.parse(resElsewhere.stdout) as {
      workspaceRoot: string;
      violations: Array<{ rule: string; title: string }>;
      outside: Array<{ path: string }>;
    };

    expect(outReal.workspaceRoot).toBe('f:/AI/aoi_bench');
    expect(outElsewhere.workspaceRoot).toBe('f:/AI/elsewhere');
    expect(outReal.workspaceRoot).not.toBe(outElsewhere.workspaceRoot);
    expect(outElsewhere.violations).not.toEqual(outReal.violations);
    expect(outElsewhere.outside.length).toBeGreaterThan(outReal.outside.length);
    expect(outReal.violations.some((v) => v.rule === 'outside_access')).toBe(false);
    expect(outElsewhere.violations.some((v) => v.rule === 'outside_access')).toBe(true);
  });
});

describe('шаг 9.43: CLI scripts/aoi_audit.mjs (п.2.4, п.5.10–5.11)', () => {
  it(
    'T10: --steps-json берёт строковый workspace_uri из объекта и отвергает массив/не-строку',
    () => {
      const b95 = findCase('b95adcd1');

      const objFile = writeTmpFile(
        'b95_obj.json',
        JSON.stringify({
          cascade_id: b95.id,
          steps: b95.steps,
          workspace_uri: b95.workspace_uri,
        }),
      );
      const okRes = runCli(['--steps-json', objFile, '--format', 'json']);
      expect(okRes.code).not.toBe(64);
      expect(okRes.code).not.toBe(66);
      expect(okRes.stderr).toBe('');
      const parsed = JSON.parse(okRes.stdout) as { workspaceRoot: string };
      expect(parsed.workspaceRoot).toBe('f:/AI/aoi_bench');

      const arrFile = writeTmpFile('b95_arr.json', JSON.stringify(b95.steps));
      const arrRes = runCli(['--steps-json', arrFile, '--format', 'json']);
      expect(arrRes.code).toBe(64);
      expect(arrRes.stdout).toBe('');
      expect(arrRes.stderr).toContain('укажите --root');

      const numUriFile = writeTmpFile(
        'b95_num_uri.json',
        JSON.stringify({
          cascade_id: b95.id,
          steps: b95.steps,
          workspace_uri: 7,
        }),
      );
      const numRes = runCli(['--steps-json', numUriFile, '--format', 'json']);
      expect(numRes.code).toBe(64);
      expect(numRes.stdout).toBe('');
      expect(numRes.stderr).toContain('укажите --root');

      const arrUriFile = writeTmpFile(
        'b95_arr_uri.json',
        JSON.stringify({
          cascade_id: b95.id,
          steps: b95.steps,
          workspace_uri: [b95.workspace_uri],
        }),
      );
      const arrUriRes = runCli(['--steps-json', arrUriFile, '--format', 'json']);
      expect(arrUriRes.code).toBe(64);
      expect(arrUriRes.stdout).toBe('');
      expect(arrUriRes.stderr).toContain('укажите --root');
    },
    30_000,
  );

  it(
    'T11: CLI --repo без --root использует workspace_uri и на не-git папке возвращает код 66 с путём',
    () => {
      const nonGitDir = join(tmpDir, 'non_git_workspace_943');
      mkdirSync(nonGitDir, { recursive: true });
      const uri = pathToFileURL(nonGitDir).href;

      const stepsFile = writeTmpFile(
        'repo_ws_uri.json',
        JSON.stringify({
          steps: [],
          workspace_uri: uri,
        }),
      );

      const res = runCli(['--steps-json', stepsFile, '--repo']);
      expect(res.code).toBe(66);
      expect(res.stderr).toContain('Ошибка открытия репозитория');
      const normStderr = res.stderr.replace(/\\/g, '/').toLowerCase();
      const normDir = nonGitDir.replace(/\\/g, '/').toLowerCase();
      expect(normStderr).toContain(normDir);
    },
    30_000,
  );
});

describe('шаг 9.43: документация docs/VERIFIER_GUIDE.md (п.3, п.5.12)', () => {
  it('T12: VERIFIER_GUIDE.md содержит обновлённую строку --root дословно и не содержит старую', () => {
    const content = readFileSync(GUIDE_PATH, 'utf8');
    const lines = content.split(/\r?\n/);

    const oldLine =
      '- `--root <путь>`: корень проекта (по умолчанию определяется по данным сессии).';
    const newLine =
      '- `--root <путь>`: корень проекта. Без него AOI угадывает корень по шагам сессии, а если не угадал — берёт папку проекта, которую Antigravity записал в базу сессии (`workspace_uri`).';

    expect(lines).toContain(newLine);
    expect(content).not.toContain(oldLine);
  });
});
