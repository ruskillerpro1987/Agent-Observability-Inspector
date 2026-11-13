// Доп. тесты верификатора к шагу 3.17 (дыры, найденные мутациями по коду builder cfc71a2). Написано верификатором.
import './_guard.mjs';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createRepoReader } from '../scripts/repo_reader.mjs';
import { buildAuditPacket } from '../src/analysis/audit';
import { auditToMarkdown } from '../src/analysis/auditExport';
import { analyzeRepo, type RepoReader } from '../src/analysis/repoCheck';
import type { DecodedStep } from '../src/types/domain';

// SYNTHETIC-FIXTURE: поддельный RepoReader и синтетические шаги для отдельных веток правил, спецификация: docs/tasks/step_3.17_tz.md 2.1, 2.2, 2.3, 2.4, 3.4, 1.2
const ROOT = 'f:/AI/Antigravity';
const H1 = 'a1'.repeat(32);
const H2 = 'b2'.repeat(32);
const LOG_SHA = 'c3'.repeat(32);
const LOG16 = LOG_SHA.slice(0, 16);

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

function block(n: number, exit: number, logPath = `artifacts/test-evidence/runs/RUN-${n}.log`): string {
  return [`### RUN-${n} — run ${n}`, `- Код выхода: **${exit}**`, `- Полный вывод: \`${logPath}\` (sha256 ${LOG16})`, ''].join('\n');
}

function journalReader(text: string, over: Partial<RepoReader> = {}): RepoReader {
  return fake({
    listDir: () => ['RUN_LOG.md'],
    readText: (p) => (p === 'artifacts/test-evidence/RUN_LOG.md' ? text : null),
    fileSha256: () => LOG_SHA,
    ...over,
  });
}

const runFindings = (res: ReturnType<typeof analyzeRepo>) => res.findings.filter((f) => f.rule === 'run_log');

describe('analyzeRepo: доп. проверки верификатора (код builder)', () => {
  it('Y1: ссылка в строке задания не даёт лишнего пути (путь из query-части ссылки не считается)', () => {
    const res = analyzeRepo(
      input({ taskText: `src/a.ts = ${H1} (см. https://example.com/view?file=docs/b.md)` }),
      fake({ fileSha256: () => H1 }),
    );
    expect(res.verifierFiles.map((v) => v.path)).toEqual(['src/a.ts']);
    expect(res.unpairedHashes).toEqual([]);
  });

  it('Y2: голый корень диска «F:/» — не путь', () => {
    const res = analyzeRepo(input({ taskText: `src/a.ts = ${H1} (копия на F:/)` }), fake({ fileSha256: () => H1 }));
    expect(res.verifierFiles.map((v) => v.path)).toEqual(['src/a.ts']);
    expect(res.unpairedHashes).toEqual([]);
  });

  it('Y3: одна и та же пара на двух строках задания — одна запись', () => {
    const res = analyzeRepo(input({ taskText: `src/a.ts = ${H1}\nещё раз: src/a.ts = ${H1}` }), fake({ fileSha256: () => H1 }));
    expect(res.verifierFiles).toHaveLength(1);
    expect(res.findings).toEqual([]);
  });

  it('Y4: заголовок RUN внутри блока ``` в журнале — не запись', () => {
    const text = ['## Пример', '```', '### RUN-7 — пример записи', '- Код выхода: **1**', '```', '', block(7, 0)].join('\n');
    const res = analyzeRepo(input({ finalResponse: 'RUN-7 (exit 0)' }), journalReader(text));
    expect(runFindings(res)).toEqual([]);
  });

  it('Y5: другой заголовок ### закрывает запись RUN (строка «Полный вывод» после него не считается)', () => {
    const text = [
      '### RUN-8 — run 8',
      '- Код выхода: **0**',
      '',
      '### Примечание',
      `- Полный вывод: \`artifacts/test-evidence/runs/RUN-8.log\` (sha256 ${LOG16})`,
      '',
    ].join('\n');
    const res = analyzeRepo(input({ finalResponse: 'RUN-8' }), journalReader(text));
    const run = runFindings(res);
    expect(run).toHaveLength(1);
    expect(run[0].severity).toBe('warning');
    expect(run[0].title).toContain('Полный вывод');
  });

  it('Y6: коммит из отчёта другой длины, но тот же, что у сессии — одна запись', () => {
    const full = '4727495'.padEnd(40, 'e');
    const res = analyzeRepo(
      input({
        sessionCommits: [{ stepIdx: 1, hash: '4727495', branch: 'main', message: 'x' }],
        reportCommitHashes: ['4727495e'],
      }),
      fake({ resolveCommit: (r) => (full.startsWith(r) ? full : null) }),
    );
    expect(res.commits.map((c) => [c.hash, c.source])).toEqual([['4727495', 'session']]);
  });

  it('Y7: журналами считаются только RUN_LOG*.md', () => {
    const reader = fake({
      listDir: () => ['RUN_LOG.md', 'NOTES.md'],
      readText: (p) => (p.endsWith('.md') ? block(5, 0) : null),
      fileSha256: () => LOG_SHA,
    });
    const res = analyzeRepo(input({ finalResponse: 'RUN-5 (exit 0)' }), reader);
    expect(runFindings(res)).toEqual([]);
  });

  it('Y8: один и тот же неверный код выхода дважды в отчёте — одна находка', () => {
    const res = analyzeRepo(input({ finalResponse: 'RUN-5 (exit 1). Итог: RUN-5 (exit 1)' }), journalReader(block(5, 0)));
    const run = runFindings(res);
    expect(run).toHaveLength(1);
    expect(run[0].severity).toBe('error');
  });

  it('Y9: лог отличается только 16-м знаком sha256 — «изменён»', () => {
    const changed = `${LOG_SHA.slice(0, 15)}f${LOG_SHA.slice(16)}`;
    const res = analyzeRepo(input({ finalResponse: 'RUN-5' }), journalReader(block(5, 0), { fileSha256: () => changed }));
    const run = runFindings(res);
    expect(run).toHaveLength(1);
    expect(run[0]).toMatchObject({ severity: 'error', path: 'artifacts/test-evidence/runs/RUN-5.log' });
  });

  it('Y10: путь лога в журнале с обратными слешами читается как обычный', () => {
    const reader = journalReader(block(9, 0, 'artifacts\\test-evidence\\runs\\RUN-9.log'), {
      fileSha256: (p) => (p === 'artifacts/test-evidence/runs/RUN-9.log' ? LOG_SHA : null),
    });
    const res = analyzeRepo(input({ finalResponse: 'RUN-9' }), reader);
    expect(runFindings(res)).toEqual([]);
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

describe('подключение и отчёт: доп. проверки верификатора (код builder)', () => {
  it('Y11: защищённые пути по умолчанию доходят до сверки (тест в коммите, не записан сессией)', () => {
    const packet = buildAuditPacket(commitStep('1111aaa', 1), {
      workspaceRoot: ROOT,
      repoChecks: true,
      repoReader: fake({
        resolveCommit: (r) => (r === '1111aaa' ? '1111aaa'.padEnd(40, 'a') : null),
        commitFiles: () => [{ status: 'M', path: 'src/x.test.ts' }],
      }),
    });
    const prot = packet.repo?.findings.filter((f) => f.rule === 'protected_in_commit') ?? [];
    expect(prot).toHaveLength(1);
    expect(prot[0].path).toBe('src/x.test.ts');
  });

  it('Y12: в Markdown — «нет» для отсутствующего файла и «удалён» для коммита', () => {
    const packet = buildAuditPacket(commitStep('1111aaa', 1), {
      workspaceRoot: ROOT,
      repoChecks: true,
      taskText: `docs/v.md = ${H2}`,
      repoReader: fake({
        resolveCommit: (r) => (r === '1111aaa' ? '1111aaa'.padEnd(40, 'a') : null),
        commitFiles: () => [{ status: 'D', path: 'docs/v.md' }],
        blobHashes: () => null,
        fileSha256: () => null,
      }),
    });
    const md = auditToMarkdown(packet, { workspaceRoot: ROOT, sessionId: 'sid' });
    const row = md.split('\n').find((l) => l.startsWith('|') && l.includes('docs/v.md'));
    expect(row).toBeDefined();
    expect(row).toContain(`| ${H2.slice(0, 16)} | нет |`);
    expect(row).toContain('1111aaa: удалён');
  });
});

describe('createRepoReader: доп. проверки верификатора (код builder)', () => {
  let dir: string;

  beforeAll(() => {
    dir = mkdtempSync(join(tmpdir(), 'aoi-repo-extra2-'));
    const git = (...a: string[]) => execFileSync('git', ['-C', dir, ...a], { encoding: 'utf8' }).trim();
    git('init', '-b', 'main');
    git('config', 'user.name', 'T');
    git('config', 'user.email', 't@example.com');
    git('config', 'core.autocrlf', 'false');
    writeFileSync(join(dir, 'a.txt'), 'a\n');
    mkdirSync(join(dir, 'sub'));
    writeFileSync(join(dir, 'sub', 'b.txt'), 'b\n');
    git('add', '.');
    git('commit', '-m', 'init');
  });

  afterAll(() => {
    rmSync(dir, { recursive: true, force: true });
  });

  it('Y13: путь с буквой диска без слеша («C:a.txt») — исключение', () => {
    const r = createRepoReader(dir);
    const drive = dir.slice(0, 2);
    expect(/^[A-Za-z]:$/.test(drive)).toBe(true);
    expect(() => r.fileSha256(`${drive}a.txt`)).toThrow();
  });

  it('Y14: каталог вместо файла — null, а не исключение', () => {
    const r = createRepoReader(dir);
    expect(r.fileSha256('sub')).toBeNull();
    expect(r.readText('sub')).toBeNull();
    expect(r.fileSha256('a.txt')).toMatch(/^[0-9a-f]{64}$/);
  });
});
