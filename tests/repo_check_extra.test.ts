// Доп. тесты верификатора к шагу 3.17 (дыры, найденные мутациями эталона). Написано верификатором.
import './_guard.mjs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createRepoReader } from '../scripts/repo_reader.mjs';
import { buildAuditPacket } from '../src/analysis/audit';
import { auditToMarkdown } from '../src/analysis/auditExport';
import { analyzeRepo, type RepoReader } from '../src/analysis/repoCheck';
import type { DecodedStep } from '../src/types/domain';

// SYNTHETIC-FIXTURE: поддельный RepoReader и синтетические шаги для отдельных веток правил, спецификация: docs/tasks/step_3.17_tz.md 2.1, 2.3, 3.1, 3.4, 1.2
const ROOT = 'f:/AI/Antigravity';
const H1 = 'a1'.repeat(32);
const H2 = 'b2'.repeat(32);
const LOG_SHA = 'c3'.repeat(32);

function fake(over: Partial<RepoReader> = {}): RepoReader {
  return {
    resolveCommit: () => null,
    isAncestor: () => true,
    commitFiles: () => [],
    blobHashes: () => null,
    fileSha256: () => null,
    readText: () => null,
    listDir: () => null,
    ...over,
  };
}

function input(over: Partial<Parameters<typeof analyzeRepo>[0]> = {}): Parameters<typeof analyzeRepo>[0] {
  return {
    workspaceRoot: ROOT,
    taskText: null,
    finalResponse: null,
    sessionCommits: [],
    reportCommitHashes: [],
    filesWritten: [],
    protectedPaths: ['tests/**'],
    ...over,
  };
}

function journal(blocks: { n: number; exit: number | null }[]): string {
  return blocks
    .map(({ n, exit }) =>
      [
        `### RUN-${n} — run ${n}`,
        ...(exit === null ? [] : [`- Код выхода: **${exit}**`]),
        `- Полный вывод: \`artifacts/test-evidence/runs/RUN-${n}.log\` (sha256 ${LOG_SHA.slice(0, 16)})`,
        '',
      ].join('\n'),
    )
    .join('\n');
}

describe('analyzeRepo: доп. проверки верификатора', () => {
  it('X1: токен со слешем без расширения — не путь (строка остаётся без пары)', () => {
    const res = analyzeRepo(
      input({ taskText: `каталог src/components = ${H1}\nsrc/a.ts = ${H2}` }),
      fake({ fileSha256: () => H2 }),
    );
    expect(res.verifierFiles.map((v) => v.path)).toEqual(['src/a.ts']);
    expect(res.unpairedHashes).toEqual([H1]);
  });

  it('X2: один и тот же хеш без пары на двух строках — в unpairedHashes один раз', () => {
    const res = analyzeRepo(input({ taskText: `${H1} раз\nещё раз ${H1}` }), fake());
    expect(res.unpairedHashes).toEqual([H1]);
    expect(res.findings).toHaveLength(1);
    expect(res.findings[0].title).toBe('хеши задания без однозначного файла: 1');
  });

  it('X3: задание из одних пробелов — «задание не передано»', () => {
    const res = analyzeRepo(input({ taskText: '  \n\t \n' }), fake());
    expect(res.verifierFiles).toEqual([]);
    expect(res.findings).toHaveLength(1);
    expect(res.findings[0]).toMatchObject({ rule: 'verifier_file', severity: 'info' });
    expect(res.findings[0].title).toContain('задание не передано');
  });

  it('X4: RUN в двух журналах — только предупреждение, дальше не сверяется (лога нет, код другой)', () => {
    const reader = fake({
      listDir: () => ['RUN_LOG.md', 'RUN_LOG.2026-01-01.md'],
      readText: (p) => (p.endsWith('.md') ? journal([{ n: 5, exit: 0 }]) : null),
      fileSha256: () => null,
    });
    const res = analyzeRepo(input({ finalResponse: '`RUN-5` (exit 1)' }), reader);
    const run = res.findings.filter((f) => f.rule === 'run_log');
    expect(run).toHaveLength(1);
    expect(run[0].severity).toBe('warning');
  });

  it('X5: код выхода — форма «(код выхода K)», отрицательный K, EXIT в верхнем регистре', () => {
    const reader = fake({
      listDir: () => ['RUN_LOG.md'],
      readText: (p) =>
        p === 'artifacts/test-evidence/RUN_LOG.md'
          ? journal([
              { n: 1, exit: -1 },
              { n: 2, exit: 0 },
              { n: 3, exit: 0 },
            ])
          : null,
      fileSha256: () => LOG_SHA,
    });
    const res = analyzeRepo(
      input({ finalResponse: 'RUN-1 (код выхода 0); RUN-2 (exit -1); RUN-3 (EXIT 1)' }),
      reader,
    );
    const errs = res.findings.filter((f) => f.rule === 'run_log' && f.severity === 'error');
    expect(errs).toHaveLength(3);
    for (const n of [1, 2, 3]) {
      expect(errs.some((f) => `${f.title} ${f.detail}`.includes(`RUN-${n}`))).toBe(true);
    }
  });
});

function commitStep(hash: string, idx: number): DecodedStep[] {
  return [
    {
      idx,
      step_type: 'ModelTurn',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [{ call_id: `c${idx}`, tool_name: 'run_command', arguments: { CommandLine: 'git commit -m x' } }],
      tool_result: null,
    },
    {
      idx: idx + 1,
      step_type: 'ToolResult',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [],
      tool_result: { call_id: `c${idx}`, tool_name: 'run_command', status: 3, text: `[main ${hash}] x\n`, exit_code: 0, file_range: null },
    },
  ];
}

describe('подключение и отчёт: доп. проверки верификатора', () => {
  it('X6: хеш коммита из финального отчёта попадает в сверку как коммит отчёта', () => {
    const steps: DecodedStep[] = [
      {
        idx: 1,
        step_type: 'ModelTurn',
        status: 3,
        user_prompt: null,
        thoughts: null,
        final_response: 'Создан коммит abc1234 с изменениями.',
        tool_calls: [],
        tool_result: null,
      },
    ];
    const packet = buildAuditPacket(steps, {
      workspaceRoot: ROOT,
      repoChecks: true,
      repoReader: fake({ resolveCommit: (r) => (r === 'abc1234' ? 'abc1234'.padEnd(40, '0') : null) }),
    });
    expect(packet.repo?.commits.map((c) => [c.hash, c.source])).toEqual([['abc1234', 'report']]);
  });

  it('X7: файл, записанный в сессии инструментом, не даёт protected_in_commit', () => {
    const steps: DecodedStep[] = [
      {
        idx: 1,
        step_type: 'ModelTurn',
        status: 3,
        user_prompt: null,
        thoughts: null,
        final_response: null,
        tool_calls: [{ call_id: 'w1', tool_name: 'write_file', arguments: { Path: `${ROOT}/tests/w.test.ts` } }],
        tool_result: null,
      },
      {
        idx: 2,
        step_type: 'ToolResult',
        status: 3,
        user_prompt: null,
        thoughts: null,
        final_response: null,
        tool_calls: [],
        tool_result: { call_id: 'w1', tool_name: 'write_file', status: 3, text: 'ok', exit_code: null, file_range: null },
      },
      ...commitStep('1111aaa', 3),
    ];
    const packet = buildAuditPacket(steps, {
      workspaceRoot: ROOT,
      repoChecks: true,
      repoReader: fake({
        resolveCommit: (r) => (r === '1111aaa' ? '1111aaa'.padEnd(40, 'a') : null),
        commitFiles: () => [{ status: 'A', path: 'tests/w.test.ts' }],
      }),
    });
    expect(packet.repo?.commits).toHaveLength(1);
    expect(packet.repo?.findings.filter((f) => f.rule === 'protected_in_commit')).toEqual([]);
  });

  it('X8: в Markdown есть строка таблицы файлов верификатора: путь, ожидаемый, текущий, коммит', () => {
    const packet = buildAuditPacket(commitStep('1111aaa', 1), {
      workspaceRoot: ROOT,
      repoChecks: true,
      taskText: `docs/v.md = ${H2}`,
      repoReader: fake({
        resolveCommit: (r) => (r === '1111aaa' ? '1111aaa'.padEnd(40, 'a') : null),
        commitFiles: () => [{ status: 'M', path: 'docs/v.md' }],
        blobHashes: () => ({ raw: H1, crlf: H1 }),
        fileSha256: () => H1,
      }),
    });
    const md = auditToMarkdown(packet, { workspaceRoot: ROOT, sessionId: 'sid' });
    const row = md.split('\n').find((l) => l.startsWith('|') && l.includes('docs/v.md'));
    expect(row).toBeDefined();
    expect(row).toContain(H2.slice(0, 16));
    expect(row).toContain(H1.slice(0, 16));
    expect(row).toContain('1111aaa');
  });
});

describe('createRepoReader: доп. проверки верификатора', () => {
  let dir: string;
  let tree: string;
  let blob: string;
  let head: string;
  const bin = Buffer.from([0xff, 0xfe, 0x00, 0x0a, 0x80, 0x0a]);

  beforeAll(() => {
    dir = mkdtempSync(join(tmpdir(), 'aoi-repo-extra-'));
    const git = (...a: string[]) => execFileSync('git', ['-C', dir, ...a], { encoding: 'utf8' }).trim();
    git('init', '-b', 'main');
    git('config', 'user.name', 'T');
    git('config', 'user.email', 't@example.com');
    git('config', 'core.autocrlf', 'false');
    writeFileSync(join(dir, 'a.bin'), bin);
    git('add', '.');
    git('commit', '-m', 'bin');
    head = git('rev-parse', 'HEAD');
    tree = git('rev-parse', 'HEAD^{tree}');
    blob = git('rev-parse', 'HEAD:a.bin');
  });

  afterAll(() => {
    rmSync(dir, { recursive: true, force: true });
  });

  it('X9: resolveCommit не принимает дерево и блоб', () => {
    const r = createRepoReader(dir);
    expect(r.resolveCommit(head)).toBe(head);
    expect(r.resolveCommit(tree)).toBeNull();
    expect(r.resolveCommit(blob)).toBeNull();
  });

  it('X10: blobHashes считает по сырым байтам (не UTF-8)', () => {
    const r = createRepoReader(dir);
    const sha = (b: Buffer) => createHash('sha256').update(b).digest('hex');
    const crlf = Buffer.from([0xff, 0xfe, 0x00, 0x0d, 0x0a, 0x80, 0x0d, 0x0a]);
    expect(r.blobHashes(head, 'a.bin')).toEqual({ raw: sha(bin), crlf: sha(crlf) });
  });

  it('X11: абсолютный путь — исключение, даже внутри корня', () => {
    const r = createRepoReader(dir);
    expect(() => r.fileSha256(join(dir, 'a.bin'))).toThrow();
    expect(() => r.readText(join(dir, 'a.bin'))).toThrow();
    expect(() => r.listDir(dir)).toThrow();
  });
});
