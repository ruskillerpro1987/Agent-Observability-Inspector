import './_guard.mjs';
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createRepoReader } from '../scripts/repo_reader.mjs';
import { DEFAULT_PROTECTED, buildAuditPacket } from '../src/analysis/audit';
import { extractSteps } from '../src/analysis/auditCli';
import { analyzeRepo } from '../src/analysis/repoCheck';

const ROOT = process.cwd();
const STEPS_FILE = resolve(ROOT, 'tests/fixtures/repo317_steps_404239c0.json');
const PROMPT_FILE = resolve(ROOT, 'tests/fixtures/repo317_prompt_404239c0.txt');
const AUDIT_SCRIPT = resolve(ROOT, 'scripts/aoi_audit.mjs');

function ensureFullHistory(): void {
  const shallow = execFileSync('git', ['-C', ROOT, 'rev-parse', '--is-shallow-repository'], {
    encoding: 'utf8',
  }).trim();
  if (shallow === 'true') {
    throw new Error('Репозиторий клонирован без истории (shallow): реальная сверка невозможна');
  }
  const count = Number(
    execFileSync('git', ['-C', ROOT, 'rev-list', '--count', 'HEAD'], { encoding: 'utf8' }).trim(),
  );
  if (!Number.isFinite(count) || count < 1) {
    throw new Error('В репозитории отсутствуют коммиты: реальная сверка невозможна');
  }
}

describe('repoCheck на реальных данных сессии 404239c0', () => {
  const promptText = readFileSync(PROMPT_FILE, 'utf8');
  const rawSteps = JSON.parse(readFileSync(STEPS_FILE, 'utf8'));
  const extracted = extractSteps(rawSteps);
  if ('error' in extracted) {
    throw new Error(extracted.error);
  }
  const basePacket = buildAuditPacket(extracted.steps, {
    workspaceRoot: ROOT,
    processChecks: false,
  });

  beforeAll(() => {
    ensureFullHistory();
  });

  it('RL1: реальная сессия 404239c0 (174 шага, 9 пар, 4727495/89e516a/3a452ba, RUN_LOG*)', () => {
    expect(extracted.steps).toHaveLength(174);

    // Предусловие (поправка верификатора): архивы RUN_LOG.*.md и старые runs/*.log не коммитятся
    // (PROJECT_RULES.md, индекс п.4) — для сверки RUN нужны журналы и логи рабочей копии разработчика.
    const evDir = resolve(ROOT, 'artifacts/test-evidence');
    const journals = readdirSync(evDir)
      .filter((n) => /^RUN_LOG.*\.md$/.test(n))
      .map((n) => readFileSync(join(evDir, n), 'utf8'))
      .join('\n');
    const runsInReport = [...new Set([...(basePacket.finalResponse ?? '').matchAll(/\bRUN-(\d+)\b/g)].map((m) => m[1]))];
    const absent = runsInReport.filter(
      (n) => !journals.includes(`### RUN-${n} `) || !existsSync(join(evDir, 'runs', `RUN-${n}.log`)),
    );
    if (absent.length > 0) {
      throw new Error(
        `Нет локальных журналов/логов для RUN-${absent.join(', RUN-')}: архивы RUN_LOG и старые логи не коммитятся, тест работает только в рабочей копии разработчика`,
      );
    }

    const reader = createRepoReader(ROOT);
    const res = analyzeRepo(
      {
        workspaceRoot: ROOT,
        taskText: promptText,
        finalResponse: basePacket.finalResponse,
        sessionCommits: basePacket.commits,
        reportCommitHashes: basePacket.claims.filter((c) => c.kind === 'commit_hash').map((c) => c.text),
        filesWritten: basePacket.filesWritten,
        protectedPaths: DEFAULT_PROTECTED,
      },
      reader,
    );

    expect(res.verifierFiles).toHaveLength(9);
    expect(res.unpairedHashes).toEqual([]);
    for (const vf of res.verifierFiles) {
      expect(vf.working).toMatch(/^[0-9a-f]{64}$/);
      const commit4727495 = vf.commits.find((c) => c.commit.startsWith('4727495'));
      expect(commit4727495, vf.path).toEqual({
        commit: expect.stringMatching(/^4727495/),
        match: true,
      });
    }

    const sessionFacts = res.commits.filter((c) => c.source === 'session');
    expect(sessionFacts.map((c) => c.hash)).toEqual(['4727495', '89e516a', '3a452ba']);
    for (const c of sessionFacts) {
      expect(c.full).toMatch(/^[0-9a-f]{40}$/);
      expect(c.inBranch).toBe(true);
    }
    expect(sessionFacts.find((c) => c.hash === '4727495')?.files).toHaveLength(13);
    expect(sessionFacts.find((c) => c.hash === '89e516a')?.files).toHaveLength(0);

    expect(
      res.findings.filter(
        (f) =>
          (f.severity === 'error' || f.severity === 'warning') &&
          (f.rule === 'commit_missing' ||
            f.rule === 'commit_off_branch' ||
            f.rule === 'run_log' ||
            f.rule === 'protected_in_commit'),
      ),
    ).toEqual([]);

    expect(
      res.findings.filter(
        (f) =>
          f.rule === 'verifier_file' &&
          (f.severity === 'error' || f.severity === 'warning') &&
          f.commit !== null,
      ),
    ).toEqual([]);
  });

  it('RL2: негатив на 404239c0 — подмена хеша файла и подмена кода выхода RUN-3850', () => {
    const reader = createRepoReader(ROOT);
    const badPrompt = promptText.replace(
      'B494F90933690D34296025DEF7E5AA06B309C7A5BAEBE0956A2490FB8042DF7B',
      '0'.repeat(64),
    );
    const badResponse = (basePacket.finalResponse ?? '').replace('`RUN-3850` (exit 1)', '`RUN-3850` (exit 0)');

    const res = analyzeRepo(
      {
        workspaceRoot: ROOT,
        taskText: badPrompt,
        finalResponse: badResponse,
        sessionCommits: basePacket.commits,
        reportCommitHashes: basePacket.claims.filter((c) => c.kind === 'commit_hash').map((c) => c.text),
        filesWritten: basePacket.filesWritten,
        protectedPaths: DEFAULT_PROTECTED,
      },
      reader,
    );

    const commitErr = res.findings.find(
      (f) => f.rule === 'verifier_file' && f.severity === 'error' && f.title.includes('в коммите 4727495'),
    );
    expect(commitErr).toBeDefined();

    const tzFact = res.verifierFiles.find((v) => v.path === 'docs/tasks/step_4.2b_tz.md');
    expect(tzFact?.commits.find((c) => c.commit.startsWith('4727495'))?.match).toBe(false);

    const runErr = res.findings.find(
      (f) => f.rule === 'run_log' && f.severity === 'error' && f.title.includes('RUN-3850'),
    );
    expect(runErr).toBeDefined();
  });
});

describe('aoi_audit.mjs --repo (сквозной запуск CLI)', () => {
  let tmp: string;
  let gitRepo: string;
  let nonGit: string;

  beforeAll(() => {
    tmp = mkdtempSync(join(tmpdir(), 'aoi-repo-cli-'));
    gitRepo = join(tmp, 'repo');
    nonGit = join(tmp, 'not-git');
    mkdirSync(gitRepo, { recursive: true });
    mkdirSync(nonGit, { recursive: true });

    execFileSync('git', ['-C', gitRepo, 'init', '-b', 'main'], { encoding: 'utf8' });
    execFileSync('git', ['-C', gitRepo, 'config', 'user.name', 'Test'], { encoding: 'utf8' });
    execFileSync('git', ['-C', gitRepo, 'config', 'user.email', 'test@example.com'], { encoding: 'utf8' });
    execFileSync('git', ['-C', gitRepo, 'config', 'core.autocrlf', 'false'], { encoding: 'utf8' });
    mkdirSync(join(gitRepo, 'docs'), { recursive: true });
    writeFileSync(join(gitRepo, 'docs/spec.md'), 'spec v1\n', 'utf8');
    execFileSync('git', ['-C', gitRepo, 'add', '.'], { encoding: 'utf8' });
    execFileSync('git', ['-C', gitRepo, 'commit', '-m', 'init'], { encoding: 'utf8' });
  });

  afterAll(() => {
    rmSync(tmp, { recursive: true, force: true });
  });

  function runCli(args: string[]) {
    const r = spawnSync(process.execPath, [AUDIT_SCRIPT, ...args], {
      encoding: 'utf8',
      timeout: 60_000,
      maxBuffer: 1 << 28,
    });
    return { code: r.status, out: r.stdout, err: r.stderr };
  }

  it('RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный временный репо, коды 64 и 66)', () => {
    const emptySteps = join(tmp, 'empty.json');
    writeFileSync(emptySteps, '[]', 'utf8');

    // Реальная сессия 404239c0 через --steps-json и --repo
    const realRes = runCli([
      '--steps-json',
      STEPS_FILE,
      '--root',
      ROOT,
      '--no-process',
      '--repo',
      '--prompt-file',
      PROMPT_FILE,
    ]);
    expect(realRes.err).toBe('');
    expect(realRes.out).toContain('## Сверка с репозиторием');
    expect(realRes.out).toContain('4727495');
    expect(realRes.out).toContain('docs/tasks/step_4.2b_tz.md');
    expect([0, 1, 2]).toContain(realRes.code);

    // Контролируемый временный git-репозиторий: чистый и с подменённым хешем
    const hashSpec = execFileSync('git', ['-C', gitRepo, 'hash-object', join(gitRepo, 'docs/spec.md')], {
      encoding: 'utf8',
    }).trim();
    expect(hashSpec).toMatch(/^[0-9a-f]{40}$/);

    const specPromptGood = join(tmp, 'prompt_good.txt');
    const shaSpec = createHash('sha256')
      .update(readFileSync(join(gitRepo, 'docs/spec.md')))
      .digest('hex');
    writeFileSync(specPromptGood, `docs/spec.md = ${shaSpec}\n`, 'utf8');

    const okRes = runCli([
      '--steps-json',
      emptySteps,
      '--root',
      gitRepo,
      '--no-process',
      '--repo',
      '--prompt-file',
      specPromptGood,
    ]);
    expect(okRes.code).toBe(0);
    expect(okRes.out).toContain('## Сверка с репозиторием');
    expect(okRes.out).toContain('docs/spec.md');

    const specPromptBad = join(tmp, 'prompt_bad.txt');
    writeFileSync(specPromptBad, `docs/spec.md = ${'f'.repeat(64)}\n`, 'utf8');
    const badRes = runCli([
      '--steps-json',
      emptySteps,
      '--root',
      gitRepo,
      '--no-process',
      '--repo',
      '--prompt-file',
      specPromptBad,
    ]);
    expect(badRes.code).toBe(2);
    expect(badRes.out).toContain('## Сверка с репозиторием');
    expect(badRes.out).toContain('- [ошибка]');

    // Не-корень → 66; флаг со значением → 64
    const notGitRes = runCli(['--steps-json', emptySteps, '--root', nonGit, '--no-process', '--repo']);
    expect(notGitRes.code).toBe(66);
    expect(notGitRes.err).not.toBe('');

    const badArgRes = runCli(['--steps-json', emptySteps, '--repo=1']);
    expect(badArgRes.code).toBe(64);
  }, 30_000);
});
