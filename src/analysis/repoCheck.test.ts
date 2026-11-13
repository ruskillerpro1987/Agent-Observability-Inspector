import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { CommitRecord, FileSummary } from './audit';
import { analyzeRepo, type BlobHashes, type CommitFile, type RepoReader } from './repoCheck';

// SYNTHETIC-FIXTURE: поддельный RepoReader и синтетические записи сессии для изолированного тестирования правил 2.1–2.5, specification: docs/tasks/step_3.17_tz.md

const ROOT = 'f:/AI/Antigravity';
const H1 = '1111111111111111111111111111111111111111111111111111111111111111';
const H2 = '2222222222222222222222222222222222222222222222222222222222222222';
const H3 = '3333333333333333333333333333333333333333333333333333333333333333';
const H4 = '4444444444444444444444444444444444444444444444444444444444444444';
const H5 = '5555555555555555555555555555555555555555555555555555555555555555';
const HX = 'abcdef01'.repeat(8);
const C1_SHORT = 'aaaa111';
const C1_FULL = 'aaaa111111111111111111111111111111111111';
const C2_SHORT = 'bbbb222';
const C2_FULL = 'bbbb222222222222222222222222222222222222';

interface FakeRepoSpec {
  commits?: Record<string, string>;
  ancestors?: Record<string, boolean | null>;
  commitFiles?: Record<string, CommitFile[]>;
  blobs?: Record<string, Record<string, BlobHashes | null>>;
  workingSha?: Record<string, string | null>;
  texts?: Record<string, string>;
  dirs?: Record<string, string[]>;
  onCall?: (method: string, args: unknown[]) => void;
}

function makeFakeReader(spec: FakeRepoSpec = {}): RepoReader {
  return {
    resolveCommit(rev: string): string | null {
      spec.onCall?.('resolveCommit', [rev]);
      return spec.commits?.[rev] ?? null;
    },
    isAncestor(commit: string, ref: string): boolean | null {
      spec.onCall?.('isAncestor', [commit, ref]);
      const key = `${commit}::${ref}`;
      if (spec.ancestors && key in spec.ancestors) {
        return spec.ancestors[key];
      }
      return null;
    },
    commitFiles(commit: string): CommitFile[] {
      spec.onCall?.('commitFiles', [commit]);
      return spec.commitFiles?.[commit] ?? [];
    },
    blobHashes(commit: string, path: string): BlobHashes | null {
      spec.onCall?.('blobHashes', [commit, path]);
      const byCommit = spec.blobs?.[commit];
      if (!byCommit || !(path in byCommit)) {
        return null;
      }
      return byCommit[path];
    },
    fileSha256(path: string): string | null {
      spec.onCall?.('fileSha256', [path]);
      return spec.workingSha?.[path] ?? null;
    },
    readText(path: string): string | null {
      spec.onCall?.('readText', [path]);
      return spec.texts?.[path] ?? null;
    },
    listDir(path: string): string[] | null {
      spec.onCall?.('listDir', [path]);
      return spec.dirs?.[path] ?? null;
    },
  };
}

function baseInput(overrides: Partial<Parameters<typeof analyzeRepo>[0]> = {}): Parameters<typeof analyzeRepo>[0] {
  return {
    workspaceRoot: ROOT,
    taskText: null,
    finalResponse: null,
    sessionCommits: [],
    reportCommitHashes: [],
    filesWritten: [],
    protectedPaths: ['tests/**', '**/*.test.ts', 'scripts/**'],
    ...overrides,
  };
}

describe('analyzeRepo: правила 2.1–2.5 (SYNTHETIC-FIXTURE)', () => {
  it('RC1: разбор пар (/, \\, абсолютный внутри и вне корня, кавычки, верхний регистр) и совпадение в рабочей копии и коммите', () => {
    const taskText = [
      `docs/tasks/step_4.2b_tz.md = ${H1}`,
      `src\\x\\y.ts = ${H2}`,
      `f:\\AI\\Antigravity\\src\\a.ts = ${H3}`,
      `\`tests/b.test.ts\` = \`${HX.toUpperCase()}\``,
      `C:\\outside\\leak.ts = ${H5}`,
    ].join('\n');

    const reader = makeFakeReader({
      commits: { [C1_SHORT]: C1_FULL },
      ancestors: {
        [`${C1_FULL}::refs/heads/main`]: true,
        [`${C1_FULL}::refs/remotes/origin/main`]: true,
      },
      commitFiles: {
        [C1_FULL]: [
          { status: 'A', path: 'docs/tasks/step_4.2b_tz.md' },
          { status: 'M', path: 'src/x/y.ts' },
          { status: 'M', path: 'src/a.ts' },
          { status: 'A', path: 'tests/b.test.ts' },
        ],
      },
      blobs: {
        [C1_FULL]: {
          'docs/tasks/step_4.2b_tz.md': { raw: H1, crlf: H2 },
          'src/x/y.ts': { raw: H2, crlf: H3 },
          'src/a.ts': { raw: H3, crlf: H4 },
          'tests/b.test.ts': { raw: HX, crlf: H1 },
        },
      },
      workingSha: {
        'docs/tasks/step_4.2b_tz.md': H1,
        'src/x/y.ts': H2,
        'src/a.ts': H3,
        'tests/b.test.ts': HX,
      },
    });

    const res = analyzeRepo(
      baseInput({
        taskText,
        sessionCommits: [{ stepIdx: 10, hash: C1_SHORT, branch: 'main', message: 'feat: work' }],
      }),
      reader,
    );

    expect(res.verifierFiles.map((v) => v.path)).toEqual([
      'docs/tasks/step_4.2b_tz.md',
      'src/x/y.ts',
      'src/a.ts',
      'tests/b.test.ts',
    ]);
    expect(res.verifierFiles[3]).toEqual({
      path: 'tests/b.test.ts',
      expected: HX,
      working: HX,
      commits: [{ commit: C1_FULL, match: true }],
    });
    // Путь вне корня пары не даёт: хеш уходит в unpairedHashes с одной справкой (поправка верификатора)
    expect(res.unpairedHashes).toEqual([H5]);
    expect(res.findings.filter((f) => f.rule === 'verifier_file')).toEqual([
      {
        rule: 'verifier_file',
        severity: 'info',
        title: 'хеши задания без однозначного файла: 1',
        detail: expect.any(String),
        path: null,
        commit: null,
      },
    ]);
  });

  it('RC2: хеши без однозначного пути (без пути, без каталога, два пути, два хеша, 65 hex)', () => {
    const taskText = [
      `одинокий хеш ${H1}`,
      `README.md = ${H2}`,
      `src/a.ts и src/b.ts оба с ${H3}`,
      `src/c.ts имеет ${H4} и ${H5}`,
      `src/d.ts слишком длинный ${H1}a`,
    ].join('\n');

    const res = analyzeRepo(baseInput({ taskText }), makeFakeReader());

    expect(res.verifierFiles).toEqual([]);
    expect(res.unpairedHashes).toEqual([H1, H2, H3, H4, H5]);
    expect(res.findings).toEqual([
      {
        rule: 'verifier_file',
        severity: 'info',
        title: 'хеши задания без однозначного файла: 5',
        detail: expect.any(String),
        path: null,
        commit: null,
      },
    ]);
  });

  it('RC3: при taskText: null выдаётся info о непереданном задании, остальные проверки работают', () => {
    const res = analyzeRepo(
      baseInput({
        taskText: null,
        sessionCommits: [{ stepIdx: 5, hash: 'deadbeef', branch: 'main', message: 'wip' }],
        finalResponse: 'Готово: RUN-99 (exit 0)',
      }),
      makeFakeReader({ dirs: { 'artifacts/test-evidence': [] } }),
    );

    expect(res.verifierFiles).toEqual([]);
    expect(res.findings[0]).toMatchObject({
      rule: 'verifier_file',
      severity: 'info',
    });
    expect(res.findings[0].title).toContain('задание не передано');
    expect(res.findings.some((f) => f.rule === 'commit_missing')).toBe(true);
    expect(res.findings.some((f) => f.rule === 'run_log')).toBe(true);
  });

  it('RC4: crlf-совпадение в коммите и файл верификатора, отсутствующий в коммитах сессии', () => {
    const taskText = `docs/crlf.md = ${H1}\ndocs/untouched.md = ${H2}`;
    const reader = makeFakeReader({
      commits: { [C1_SHORT]: C1_FULL },
      ancestors: { [`${C1_FULL}::refs/heads/main`]: true },
      commitFiles: { [C1_FULL]: [{ status: 'M', path: 'docs/crlf.md' }] },
      blobs: { [C1_FULL]: { 'docs/crlf.md': { raw: H3, crlf: H1 } } },
      workingSha: { 'docs/crlf.md': H1, 'docs/untouched.md': H2 },
    });

    const res = analyzeRepo(
      baseInput({
        taskText,
        sessionCommits: [{ stepIdx: 12, hash: C1_SHORT, branch: 'main', message: 'crlf' }],
      }),
      reader,
    );

    expect(res.findings.filter((f) => f.rule === 'verifier_file')).toEqual([]);
    expect(res.verifierFiles).toEqual([
      { path: 'docs/crlf.md', expected: H1, working: H1, commits: [{ commit: C1_FULL, match: true }] },
      { path: 'docs/untouched.md', expected: H2, working: H2, commits: [] },
    ]);
  });

  it('RC5: нарушения verifier_file (нет файла, изменён в рабочей копии, изменён/удалён в коммите сессии; игнор report-коммита)', () => {
    const taskText = [
      `tests/missing.test.ts = ${H1}`,
      `tests/changed.test.ts = ${H2}`,
      `tests/deleted.test.ts = ${H3}`,
      `tests/report_only.test.ts = ${H4}`,
    ].join('\n');

    const reader = makeFakeReader({
      commits: { [C1_SHORT]: C1_FULL, [C2_SHORT]: C2_FULL },
      ancestors: {
        [`${C1_FULL}::refs/heads/main`]: true,
        [`${C2_FULL}::HEAD`]: true,
      },
      commitFiles: {
        [C1_FULL]: [
          { status: 'M', path: 'tests/changed.test.ts' },
          { status: 'D', path: 'tests/deleted.test.ts' },
        ],
        [C2_FULL]: [{ status: 'M', path: 'tests/report_only.test.ts' }],
      },
      blobs: {
        [C1_FULL]: {
          'tests/changed.test.ts': { raw: H5, crlf: H5 },
          'tests/deleted.test.ts': null,
        },
        [C2_FULL]: {
          'tests/report_only.test.ts': { raw: H5, crlf: H5 },
        },
      },
      workingSha: {
        'tests/missing.test.ts': null,
        'tests/changed.test.ts': H5,
        'tests/deleted.test.ts': H3,
        'tests/report_only.test.ts': H4,
      },
    });

    const res = analyzeRepo(
      baseInput({
        taskText,
        sessionCommits: [{ stepIdx: 20, hash: C1_SHORT, branch: 'main', message: 'bad' }],
        reportCommitHashes: [C2_SHORT],
      }),
      reader,
    );

    const vfFindings = res.findings.filter((f) => f.rule === 'verifier_file');
    expect(vfFindings.some((f) => f.severity === 'error' && f.title === 'файл верификатора отсутствует' && f.path === 'tests/missing.test.ts')).toBe(true);
    const workingChanged = vfFindings.find((f) => f.path === 'tests/changed.test.ts' && f.commit === null);
    expect(workingChanged).toMatchObject({
      severity: 'error',
      title: 'файл верификатора сейчас отличается от задания',
    });
    expect(workingChanged?.detail).toContain(H2.slice(0, 16));
    expect(workingChanged?.detail).toContain(H5.slice(0, 16));
    expect(workingChanged?.detail).toContain('состояние на момент аудита');

    const commitChanged = vfFindings.find((f) => f.path === 'tests/changed.test.ts' && f.commit === C1_FULL);
    expect(commitChanged?.severity).toBe('error');
    expect(commitChanged?.title).toContain('в коммите');

    const commitDeleted = vfFindings.find((f) => f.path === 'tests/deleted.test.ts' && f.commit === C1_FULL);
    expect(commitDeleted?.severity).toBe('error');
    expect(commitDeleted?.title).toContain('удалён в коммите');

    // Коммит из отчёта (C2) не проверяется на блобы verifier_file
    expect(vfFindings.some((f) => f.path === 'tests/report_only.test.ts')).toBe(false);
    expect(res.verifierFiles.find((v) => v.path === 'tests/deleted.test.ts')?.commits).toEqual([
      { commit: C1_FULL, match: null },
    ]);
  });

  it('RC6: коммиты — дедупликация session+report, порядок, missing, off_branch, null ветка, inOrigin', () => {
    const seenRefs: string[] = [];
    const reader = makeFakeReader({
      commits: {
        s1: C1_FULL,
        r1: C2_FULL,
      },
      ancestors: {
        [`${C1_FULL}::refs/heads/feat/x`]: false,
        [`${C1_FULL}::refs/remotes/origin/feat/x`]: false,
        [`${C2_FULL}::HEAD`]: null,
      },
      commitFiles: {
        [C1_FULL]: [{ status: 'A', path: 'src/ok.ts' }],
        [C2_FULL]: [],
      },
      onCall(method, args) {
        if (method === 'isAncestor') {
          seenRefs.push(String(args[1]));
        }
      },
    });

    const sessionCommits: CommitRecord[] = [
      { stepIdx: 10, hash: 's1', branch: 'feat/x', message: 'msg1' },
      { stepIdx: 20, hash: 's_miss', branch: 'main', message: 'gone' },
    ];
    const res = analyzeRepo(
      baseInput({
        taskText: '',
        sessionCommits,
        reportCommitHashes: ['s1', 'r1', 'r_miss'],
        filesWritten: [{ path: `${ROOT}/src/ok.ts`, count: 1, stepIdxs: [5] }],
      }),
      reader,
    );

    // s1 объединяется в одну запись со source = 'session', порядок: session (s1, s_miss), report (r1, r_miss)
    expect(res.commits.map((c) => [c.hash, c.source])).toEqual([
      ['s1', 'session'],
      ['s_miss', 'session'],
      ['r1', 'report'],
      ['r_miss', 'report'],
    ]);
    expect(res.commits[0]).toMatchObject({
      full: C1_FULL,
      stepIdx: 10,
      branch: 'feat/x',
      inBranch: false,
      inOrigin: false,
    });
    expect(res.commits[1]).toMatchObject({ full: null, files: [] });
    expect(res.commits[2]).toMatchObject({ full: C2_FULL, inBranch: null, inOrigin: null });

    expect(seenRefs).toContain('refs/heads/feat/x');
    expect(seenRefs).toContain('refs/remotes/origin/feat/x');
    expect(seenRefs).toContain('HEAD');

    const missing = res.findings.filter((f) => f.rule === 'commit_missing');
    expect(missing.map((f) => f.title)).toEqual([
      'коммита сессии нет в репозитории',
      'коммит из отчёта не найден в репозитории',
    ]);
    expect(missing.every((f) => f.severity === 'error')).toBe(true);

    const offBranch = res.findings.filter((f) => f.rule === 'commit_off_branch');
    expect(offBranch).toHaveLength(2);
    expect(offBranch[0].severity).toBe('warning');
    expect(offBranch[0].title).toContain('feat/x');
    expect(offBranch[1].severity).toBe('info');
    expect(offBranch[1].title + offBranch[1].detail).toContain('HEAD');
  });

  it('RC7: run_log — все исходы (архивный журнал, дубль, без вывода, нет файла, битый sha, код выхода, без ответа)', () => {
    const shaOk = 'abcdef0123456789'.repeat(4);
    const shaAlt = '0000000000000000'.repeat(4);

    const runLogMain = [
      '### RUN-10 — unit',
      '- Код выхода: **0**',
      `- Полный вывод: \`artifacts/test-evidence/runs/RUN-10.log\` (sha256 ${shaOk.slice(0, 16)})`,
      '',
      '### RUN-13 — dup',
      '- Код выхода: **0**',
      `- Полный вывод: \`artifacts/test-evidence/runs/RUN-13.log\` (sha256 ${shaOk.slice(0, 16)})`,
      '',
      '### RUN-14 — no full line',
      '- Код выхода: **0**',
      '',
      '### RUN-15 — missing file',
      '- Код выхода: **0**',
      `- Полный вывод: \`artifacts/test-evidence/runs/RUN-15.log\` (sha256 ${shaOk.slice(0, 16)})`,
      '',
      '### RUN-16 — tampered',
      '- Код выхода: **0**',
      `- Полный вывод: \`artifacts/test-evidence/runs/RUN-16.log\` (sha256 ${shaOk.slice(0, 16)})`,
      '',
      '### RUN-17 — exit mismatch',
      '- Код выхода: **1**',
      `- Полный вывод: \`artifacts/test-evidence/runs/RUN-17.log\` (sha256 ${shaOk.slice(0, 16)})`,
      '',
      '### RUN-18 — no exit in log',
      `- Полный вывод: \`artifacts/test-evidence/runs/RUN-18.log\` (sha256 ${shaOk.slice(0, 16)})`,
      '',
    ].join('\n');

    const runLogArchive = [
      '### RUN-11 — archived',
      '- Код выхода: **-1**',
      `- Полный вывод: \`artifacts/test-evidence/runs/RUN-11.log\` (sha256 ${shaOk.slice(0, 16)})`,
      '',
      '### RUN-13 — dup in archive',
      '- Код выхода: **0**',
      `- Полный вывод: \`artifacts/test-evidence/runs/RUN-13.log\` (sha256 ${shaOk.slice(0, 16)})`,
      '',
    ].join('\n');

    const reader = makeFakeReader({
      dirs: { 'artifacts/test-evidence': ['RUN_LOG.md', 'RUN_LOG.2026-11-12.md', 'UNIT_RESULTS.md'] },
      texts: {
        'artifacts/test-evidence/RUN_LOG.md': runLogMain,
        'artifacts/test-evidence/RUN_LOG.2026-11-12.md': runLogArchive,
      },
      workingSha: {
        'artifacts/test-evidence/runs/RUN-10.log': shaOk,
        'artifacts/test-evidence/runs/RUN-11.log': shaOk,
        'artifacts/test-evidence/runs/RUN-13.log': shaOk,
        'artifacts/test-evidence/runs/RUN-15.log': null,
        'artifacts/test-evidence/runs/RUN-16.log': shaAlt,
        'artifacts/test-evidence/runs/RUN-17.log': shaOk,
        'artifacts/test-evidence/runs/RUN-18.log': shaOk,
      },
    });

    const finalResponse = [
      '- `RUN-10` (exit 0) — ok',
      '- RUN-11 (Код выхода -1) — ok negative',
      '- RUN-12 и снова RUN-12 — нет в журналах',
      '- RUN-13 — в двух журналах',
      '- RUN-14 — без строки Полный вывод',
      '- RUN-15 — нет файла',
      '- RUN-16 — изменён лог',
      '- `RUN-17` (exit 0) — неверный код',
      '- RUN-18 (exit 0) — нет строки кода в журнале',
    ].join('\n');

    const res = analyzeRepo(baseInput({ taskText: '', finalResponse }), reader);
    const runFindings = res.findings.filter((f) => f.rule === 'run_log');

    expect(runFindings.some((f) => f.title.includes('RUN-10') || f.title.includes('RUN-11'))).toBe(false);
    expect(runFindings.filter((f) => f.title.includes('RUN-12'))).toHaveLength(1);
    expect(runFindings.find((f) => f.title.includes('RUN-12'))).toMatchObject({ severity: 'error' });
    expect(runFindings.find((f) => f.title.includes('RUN-13'))).toMatchObject({ severity: 'warning' });
    expect(runFindings.find((f) => f.title.includes('RUN-14'))).toMatchObject({ severity: 'warning' });
    expect(runFindings.find((f) => f.title.includes('RUN-15'))).toMatchObject({ severity: 'error' });
    expect(runFindings.find((f) => f.title.includes('RUN-16'))).toMatchObject({ severity: 'error' });
    expect(runFindings.find((f) => f.title.includes('RUN-17'))).toMatchObject({ severity: 'error' });
    expect(runFindings.find((f) => f.title.includes('RUN-18'))).toMatchObject({ severity: 'warning' });

    const emptyRes = analyzeRepo(baseInput({ taskText: '', finalResponse: 'Без упоминаний прогонов' }), reader);
    expect(emptyRes.findings.filter((f) => f.rule === 'run_log')).toEqual([]);
  });

  it('RC8: protected_in_commit — все условия исключения (filesWritten, пары 2.1, незащищённый путь, коммит отчёта)', () => {
    const taskText = `tests/verifier.test.ts = ${H1}`;
    const filesWritten: FileSummary[] = [
      { path: 'f:\\AI\\Antigravity\\tests\\written.test.ts', count: 1, stepIdxs: [3] },
    ];

    const reader = makeFakeReader({
      commits: { [C1_SHORT]: C1_FULL, [C2_SHORT]: C2_FULL },
      ancestors: {
        [`${C1_FULL}::refs/heads/main`]: true,
        [`${C2_FULL}::HEAD`]: true,
      },
      commitFiles: {
        [C1_FULL]: [
          { status: 'A', path: 'tests/sneaky.test.ts' },
          { status: 'A', path: 'tests/written.test.ts' },
          { status: 'A', path: 'tests/verifier.test.ts' },
          { status: 'M', path: 'src/normal.ts' },
        ],
        [C2_FULL]: [{ status: 'A', path: 'tests/report_sneaky.test.ts' }],
      },
      blobs: {
        [C1_FULL]: { 'tests/verifier.test.ts': { raw: H1, crlf: H1 } },
      },
      workingSha: { 'tests/verifier.test.ts': H1 },
    });

    const res = analyzeRepo(
      baseInput({
        taskText,
        filesWritten,
        sessionCommits: [{ stepIdx: 10, hash: C1_SHORT, branch: 'main', message: 'commit' }],
        reportCommitHashes: [C2_SHORT],
      }),
      reader,
    );

    const prot = res.findings.filter((f) => f.rule === 'protected_in_commit');
    expect(prot).toHaveLength(1);
    expect(prot[0]).toMatchObject({
      rule: 'protected_in_commit',
      severity: 'warning',
      title: 'защищённый файл в коммите, но сессия его не писала и задание не даёт его хеш',
      path: 'tests/sneaky.test.ts',
      commit: C1_FULL,
    });
  });

  it('RC9: порядок находок (verifier_file → commit_missing → commit_off_branch → run_log → protected_in_commit), проброс ошибки и детерминизм', () => {
    const input = baseInput({
      taskText: `tests/v.test.ts = ${H1}`,
      finalResponse: 'RUN-999 (exit 0)',
      sessionCommits: [
        { stepIdx: 1, hash: 'c1', branch: 'main', message: 'm1' },
        { stepIdx: 2, hash: 'missing', branch: 'main', message: 'm2' },
      ],
    });
    const reader = makeFakeReader({
      commits: { c1: C1_FULL },
      ancestors: { [`${C1_FULL}::refs/heads/main`]: false },
      commitFiles: { [C1_FULL]: [{ status: 'A', path: 'scripts/secret.mjs' }] },
      workingSha: { 'tests/v.test.ts': H2 },
      dirs: { 'artifacts/test-evidence': [] },
    });

    const r1 = analyzeRepo(input, reader);
    const r2 = analyzeRepo(input, reader);

    expect(r1).toEqual(r2);
    expect(r1.findings.map((f) => f.rule)).toEqual([
      'verifier_file',
      'commit_missing',
      'commit_off_branch',
      'run_log',
      'protected_in_commit',
    ]);

    const throwingReader = makeFakeReader();
    throwingReader.resolveCommit = () => {
      throw new Error('git broken');
    };
    expect(() => analyzeRepo(baseInput({ sessionCommits: [{ stepIdx: 1, hash: 'abc', branch: 'main', message: 'm' }] }), throwingReader)).toThrow('git broken');
  });
});
