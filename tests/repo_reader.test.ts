import './_guard.mjs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createRepoReader } from '../scripts/repo_reader.mjs';

function git(cwd: string, args: string[], input?: string): string {
  return execFileSync('git', ['-C', cwd, ...args], {
    encoding: 'utf8',
    input,
  }).trim();
}

function sha256Hex(buf: Buffer | string): string {
  return createHash('sha256').update(buf).digest('hex').toLowerCase();
}

function snapshotGitDir(dir: string, prefix = ''): [string, number, number][] {
  const entries = readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
  const out: [string, number, number][] = [];
  for (const e of entries) {
    const full = join(dir, e.name);
    const rel = prefix ? `${prefix}/${e.name}` : e.name;
    if (e.isDirectory()) {
      out.push(...snapshotGitDir(full, rel));
    } else {
      const st = statSync(full);
      out.push([rel, st.size, st.mtimeMs]);
    }
  }
  return out;
}

describe('createRepoReader: чтение реального git во временной папке', () => {
  let tmpBase: string;
  let repoDir: string;
  let nonGitDir: string;
  let rootCommit: string;
  let emptyCommit: string;
  let secondCommit: string;
  let sideCommit: string;
  let ambiguousPrefix: string;

  beforeAll(() => {
    tmpBase = mkdtempSync(join(tmpdir(), 'aoi-repo-reader-'));
    repoDir = join(tmpBase, 'repo');
    nonGitDir = join(tmpBase, 'not-git');
    mkdirSync(repoDir, { recursive: true });
    mkdirSync(nonGitDir, { recursive: true });

    git(repoDir, ['init', '-b', 'main']);
    git(repoDir, ['config', 'user.name', 'Test User']);
    git(repoDir, ['config', 'user.email', 'test@example.com']);
    git(repoDir, ['config', 'core.autocrlf', 'false']);

    // Корневой коммит: LF-файл, CRLF-файл, файл для удаления и файл для переименования
    mkdirSync(join(repoDir, 'sub'), { recursive: true });
    writeFileSync(join(repoDir, 'lf.txt'), 'line1\nline2\n', 'utf8');
    writeFileSync(join(repoDir, 'crlf.txt'), Buffer.from('win1\r\nwin2\r\n', 'utf8'));
    writeFileSync(join(repoDir, 'to_delete.txt'), 'bye\n', 'utf8');
    writeFileSync(join(repoDir, 'sub/old_name.txt'), 'identical content\nline two\n', 'utf8');
    git(repoDir, ['add', '.']);
    git(repoDir, ['commit', '-m', 'root commit']);
    rootCommit = git(repoDir, ['rev-parse', 'HEAD']);

    // Пустой коммит
    git(repoDir, ['commit', '--allow-empty', '-m', 'empty commit']);
    emptyCommit = git(repoDir, ['rev-parse', 'HEAD']);

    // Коммит с добавлением, изменением, удалением и перемещением с тем же содержимым
    writeFileSync(join(repoDir, 'lf.txt'), 'line1\nchanged\n', 'utf8');
    writeFileSync(join(repoDir, 'added.txt'), 'new file\n', 'utf8');
    rmSync(join(repoDir, 'to_delete.txt'));
    git(repoDir, ['mv', 'sub/old_name.txt', 'sub/new_name.txt']);
    git(repoDir, ['add', '-A']);
    git(repoDir, ['commit', '-m', 'second commit']);
    secondCommit = git(repoDir, ['rev-parse', 'HEAD']);

    // Ссылка origin/main отстаёт на emptyCommit
    git(repoDir, ['update-ref', 'refs/remotes/origin/main', emptyCommit]);

    // Боковая ветка от rootCommit
    git(repoDir, ['checkout', '-b', 'feature', rootCommit]);
    writeFileSync(join(repoDir, 'feat.txt'), 'feature\n', 'utf8');
    git(repoDir, ['add', 'feat.txt']);
    git(repoDir, ['commit', '-m', 'side commit']);
    sideCommit = git(repoDir, ['rev-parse', 'HEAD']);
    git(repoDir, ['checkout', 'main']);

    // Два коммита с одинаковым 4-символьным префиксом для проверки неоднозначности
    const treeSha = git(repoDir, ['rev-parse', `${rootCommit}^{tree}`]);
    const seen = new Map<string, string>();
    let pair: [string, string] | null = null;
    for (let i = 0; i < 5000; i++) {
      const body = `tree ${treeSha}\nauthor T <t@e.com> 1700000000 +0000\ncommitter T <t@e.com> 1700000000 +0000\n\nambig-${i}\n`;
      const raw = Buffer.concat([Buffer.from(`commit ${Buffer.byteLength(body)}\0`), Buffer.from(body)]);
      const hash = createHash('sha1').update(raw).digest('hex');
      const p4 = hash.slice(0, 4);
      const prev = seen.get(p4);
      if (prev) {
        pair = [prev, body];
        ambiguousPrefix = p4;
        break;
      }
      seen.set(p4, body);
    }
    if (!pair) {
      throw new Error('Не удалось подобрать коллизию 4-значного префикса');
    }
    execFileSync('git', ['-C', repoDir, 'hash-object', '-t', 'commit', '-w', '--stdin'], { input: pair[0] });
    execFileSync('git', ['-C', repoDir, 'hash-object', '-t', 'commit', '-w', '--stdin'], { input: pair[1] });
  });

  afterAll(() => {
    rmSync(tmpBase, { recursive: true, force: true });
  });

  it('RR1: отклоняет не-репозиторий и подкаталог с понятным текстом, принимает нормализованный корень', () => {
    expect(() => createRepoReader(nonGitDir)).toThrow(/не корень git-репозитория/i);
    expect(() => createRepoReader(join(repoDir, 'sub'))).toThrow(/не корень git-репозитория/i);

    const readerForward = createRepoReader(`${repoDir.replace(/\\/g, '/')}/`);
    expect(readerForward.resolveCommit(rootCommit)).toBe(rootCommit);
  });

  it('RR2: resolveCommit — полный хеш, уникальный префикс, несуществующий, <4 знаков, неоднозначный 4-значный префикс', () => {
    const reader = createRepoReader(repoDir);
    expect(reader.resolveCommit(rootCommit)).toBe(rootCommit);
    expect(reader.resolveCommit(secondCommit.slice(0, 8))).toBe(secondCommit);
    expect(reader.resolveCommit('0000000000')).toBeNull();
    expect(reader.resolveCommit(rootCommit.slice(0, 3))).toBeNull();
    expect(reader.resolveCommit(ambiguousPrefix)).toBeNull();
  });

  it('RR3: isAncestor — ветки, ответвления, refs/remotes/origin/main и несуществующая ссылка', () => {
    const reader = createRepoReader(repoDir);
    expect(reader.isAncestor(rootCommit, 'refs/heads/main')).toBe(true);
    expect(reader.isAncestor(secondCommit, 'refs/heads/main')).toBe(true);
    expect(reader.isAncestor(sideCommit, 'refs/heads/main')).toBe(false);
    expect(reader.isAncestor(sideCommit, 'refs/heads/feature')).toBe(true);
    expect(reader.isAncestor(emptyCommit, 'refs/remotes/origin/main')).toBe(true);
    expect(reader.isAncestor(secondCommit, 'refs/remotes/origin/main')).toBe(false);
    expect(reader.isAncestor(rootCommit, 'refs/heads/no-such-branch')).toBeNull();
    expect(reader.isAncestor(rootCommit, 'refs/remotes/origin/no-such')).toBeNull();
  });

  it('RR4: commitFiles — корневой (A), пустой ([]), изменения и переименование без R (--no-renames)', () => {
    const reader = createRepoReader(repoDir);
    const rootFiles = reader.commitFiles(rootCommit);
    expect(rootFiles.every((f) => f.status === 'A')).toBe(true);
    expect(rootFiles.map((f) => f.path).sort()).toEqual([
      'crlf.txt',
      'lf.txt',
      'sub/old_name.txt',
      'to_delete.txt',
    ]);

    expect(reader.commitFiles(emptyCommit)).toEqual([]);

    const secondFiles = reader.commitFiles(secondCommit);
    expect(secondFiles).toContainEqual({ status: 'A', path: 'added.txt' });
    expect(secondFiles).toContainEqual({ status: 'M', path: 'lf.txt' });
    expect(secondFiles).toContainEqual({ status: 'D', path: 'to_delete.txt' });
    expect(secondFiles).toContainEqual({ status: 'D', path: 'sub/old_name.txt' });
    expect(secondFiles).toContainEqual({ status: 'A', path: 'sub/new_name.txt' });
    expect(secondFiles.some((f) => f.status.startsWith('R'))).toBe(false);
  });

  it('RR5: blobHashes — raw и crlf для LF, сохранение сырых CRLF-байтов, null при отсутствии файла', () => {
    const reader = createRepoReader(repoDir);
    expect(reader.blobHashes(rootCommit, 'lf.txt')).toEqual({
      raw: sha256Hex('line1\nline2\n'),
      crlf: sha256Hex('line1\r\nline2\r\n'),
    });

    const crlfRes = reader.blobHashes(rootCommit, 'crlf.txt');
    expect(crlfRes?.raw).toBe(sha256Hex(Buffer.from('win1\r\nwin2\r\n', 'utf8')));

    expect(reader.blobHashes(rootCommit, 'no-such.txt')).toBeNull();
    expect(reader.blobHashes(secondCommit, 'to_delete.txt')).toBeNull();
  });

  it('RR6: fileSha256, readText, listDir — корректные пути, null при отсутствии, исключение при выходе за корень', () => {
    const reader = createRepoReader(repoDir);
    expect(reader.fileSha256('added.txt')).toBe(sha256Hex('new file\n'));
    expect(reader.fileSha256('missing.txt')).toBeNull();

    expect(reader.readText('added.txt')).toBe('new file\n');
    expect(reader.readText('missing.txt')).toBeNull();

    expect(reader.listDir('sub')).toEqual(['new_name.txt']);
    expect(reader.listDir('no-such-dir')).toBeNull();

    expect(() => reader.fileSha256('../not-git')).toThrow();
    expect(() => reader.readText('sub/../../not-git')).toThrow();
    expect(() => reader.listDir(nonGitDir)).toThrow();
  });

  it('RR7: чтение не изменяет каталог .git (файлы, размеры, mtime)', () => {
    const gitDir = join(repoDir, '.git');
    const before = snapshotGitDir(gitDir);

    const reader = createRepoReader(repoDir);
    reader.resolveCommit(secondCommit.slice(0, 7));
    reader.isAncestor(secondCommit, 'refs/heads/main');
    reader.isAncestor(secondCommit, 'refs/remotes/origin/main');
    reader.commitFiles(rootCommit);
    reader.commitFiles(secondCommit);
    reader.blobHashes(rootCommit, 'lf.txt');
    reader.blobHashes(rootCommit, 'crlf.txt');
    reader.fileSha256('added.txt');
    reader.readText('added.txt');
    reader.listDir('sub');

    const after = snapshotGitDir(gitDir);
    expect(after).toEqual(before);
  });

  it('RR8: исходник scripts/repo_reader.mjs вызывает git только через spawnSync с --no-optional-locks и разрешёнными подкомандами', () => {
    const src = readFileSync(resolve(process.cwd(), 'scripts/repo_reader.mjs'), 'utf8');
    const calls = [...src.matchAll(/spawnSync\s*\(\s*['"]git['"]\s*,\s*(\[[\s\S]*?\])\s*[,)]/g)];
    expect(calls.length).toBeGreaterThan(0);

    const allowedSub = new Set(['rev-parse', 'merge-base', 'show', 'cat-file']);
    const forbiddenLiteral = /['"`](status|add|fetch|checkout|gc|commit|push|pull|reset|clean|rebase|merge)['"`]/;

    for (const m of calls) {
      const argArray = m[1];
      expect(argArray).toContain('--no-optional-locks');
      expect(argArray).not.toMatch(forbiddenLiteral);
    }
    expect(src).not.toMatch(forbiddenLiteral);

    const subMatches = [...src.matchAll(/['"](rev-parse|merge-base|show|cat-file)['"]/g)];
    expect(subMatches.length).toBeGreaterThan(0);
    for (const sm of subMatches) {
      expect(allowedSub.has(sm[1])).toBe(true);
    }
  });
});
