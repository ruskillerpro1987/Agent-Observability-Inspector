import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { isAbsolute, relative, resolve } from 'node:path';

const GIT_MAX_BUFFER = 64 * 1024 * 1024;

function normalizeDirPath(p) {
  const norm = resolve(p).replace(/\\/g, '/').replace(/\/+$/, '');
  return process.platform === 'win32' ? norm.toLowerCase() : norm;
}

function formatGitError(args, res) {
  const cmd = `git ${args.join(' ')}`;
  if (res.error) {
    return `${cmd}: ${res.error.message}`;
  }
  const errText = Buffer.isBuffer(res.stderr)
    ? res.stderr.toString('utf8').trim()
    : (res.stderr ?? '').trim();
  return `${cmd} (код ${res.status})${errText ? `: ${errText}` : ''}`;
}

function sha256Hex(buf) {
  return createHash('sha256').update(buf).digest('hex').toLowerCase();
}

function toCrlfBuffer(buf) {
  let lfCount = 0;
  for (let i = 0; i < buf.length; i++) {
    if (buf[i] === 0x0a) {
      lfCount += 1;
    }
  }
  if (lfCount === 0) {
    return buf;
  }
  const out = Buffer.allocUnsafe(buf.length + lfCount);
  let j = 0;
  for (let i = 0; i < buf.length; i++) {
    if (buf[i] === 0x0a) {
      out[j++] = 0x0d;
      out[j++] = 0x0a;
    } else {
      out[j++] = buf[i];
    }
  }
  return out;
}

export function createRepoReader(root) {
  if (typeof root !== 'string' || root.trim() === '') {
    throw new Error(`не корень git-репозитория: ${String(root)}`);
  }

  const resolvedRoot = resolve(root);
  const topArgs = ['-C', resolvedRoot, '--no-optional-locks', 'rev-parse', '--show-toplevel'];
  const topRes = spawnSync('git', topArgs, {
    encoding: 'utf8',
    maxBuffer: GIT_MAX_BUFFER,
  });

  if (topRes.error || topRes.status !== 0) {
    throw new Error(`не корень git-репозитория: ${root}`);
  }

  const topLevel = topRes.stdout.trim();
  if (normalizeDirPath(topLevel) !== normalizeDirPath(resolvedRoot)) {
    throw new Error(`не корень git-репозитория: ${root}`);
  }

  function resolveSafePath(relPath) {
    if (typeof relPath !== 'string' || relPath.trim() === '') {
      throw new Error(`Пустой путь: ${String(relPath)}`);
    }
    if (
      isAbsolute(relPath) ||
      /^[A-Za-z]:/.test(relPath) ||
      relPath.startsWith('/') ||
      relPath.startsWith('\\')
    ) {
      throw new Error(`Абсолютный путь запрещён: ${relPath}`);
    }
    const full = resolve(resolvedRoot, relPath);
    const rel = relative(resolvedRoot, full);
    if (rel === '..' || rel.startsWith('..\\') || rel.startsWith('../') || isAbsolute(rel)) {
      throw new Error(`Путь выходит за пределы корня: ${relPath}`);
    }
    return full;
  }

  const commitFilesCache = new Map();
  const blobCache = new Map();
  const batchedCommits = new Set();

  function batchCommitBlobs(commit) {
    if (batchedCommits.has(commit)) {
      return;
    }
    batchedCommits.add(commit);
    const files = commitFilesCache.get(commit);
    if (!files || files.length === 0 || files.length > 50) {
      return;
    }
    const queries = [];
    for (const f of files) {
      const gitPath = f.path.replace(/\\/g, '/').replace(/^\.\//, '');
      const cacheKey = `${commit}\0${gitPath}`;
      if (f.status === 'D') {
        blobCache.set(cacheKey, null);
      } else if (!blobCache.has(cacheKey)) {
        queries.push({ gitPath, cacheKey, spec: `${commit}:${gitPath}` });
      }
    }
    if (queries.length === 0) {
      return;
    }
    const input = queries.map((q) => `${q.spec}\n`).join('');
    const res = spawnSync(
      'git',
      ['-C', resolvedRoot, '--no-optional-locks', 'cat-file', '--batch'],
      { input, maxBuffer: GIT_MAX_BUFFER },
    );
    if (res.error || res.status !== 0 || !Buffer.isBuffer(res.stdout)) {
      return;
    }
    const buf = res.stdout;
    let pos = 0;
    for (const q of queries) {
      if (pos >= buf.length) {
        break;
      }
      const nlIdx = buf.indexOf(0x0a, pos);
      if (nlIdx === -1) {
        break;
      }
      const header = buf.subarray(pos, nlIdx).toString('utf8');
      pos = nlIdx + 1;
      if (header.endsWith(' missing') || header.endsWith(' ambiguous')) {
        blobCache.set(q.cacheKey, null);
        continue;
      }
      const m = /^[0-9a-f]{40} (\S+) (\d+)$/.exec(header);
      if (!m) {
        break;
      }
      const objType = m[1];
      const size = Number(m[2]);
      if (pos + size > buf.length) {
        break;
      }
      if (objType === 'blob') {
        const blobBuf = buf.subarray(pos, pos + size);
        blobCache.set(q.cacheKey, {
          raw: sha256Hex(blobBuf),
          crlf: sha256Hex(toCrlfBuffer(blobBuf)),
        });
      } else {
        blobCache.set(q.cacheKey, null);
      }
      pos += size + 1;
    }
  }

  return {
    resolveCommit(rev) {
      if (typeof rev !== 'string') {
        return null;
      }
      const trimmed = rev.trim();
      if (trimmed === '' || trimmed.startsWith('-') || /\s/.test(trimmed)) {
        return null;
      }
      const res = spawnSync(
        'git',
        ['-C', resolvedRoot, '--no-optional-locks', 'rev-parse', '--verify', '--quiet', `${trimmed}^{commit}`],
        { encoding: 'utf8', maxBuffer: GIT_MAX_BUFFER },
      );
      if (res.error) {
        throw new Error(formatGitError(['rev-parse', '--verify', '--quiet', `${trimmed}^{commit}`], res));
      }
      if (res.status === 0) {
        const out = res.stdout.trim();
        return /^[0-9a-f]{40}$/i.test(out) ? out.toLowerCase() : null;
      }
      if (res.status === 1) {
        return null;
      }
      const stderr = (res.stderr ?? '').trim();
      if (res.status === 128 && /ambiguous|not a valid|Needed a single revision|unknown revision/i.test(stderr)) {
        return null;
      }
      throw new Error(formatGitError(['rev-parse', '--verify', '--quiet', `${trimmed}^{commit}`], res));
    },

    isAncestor(commit, ref) {
      if (typeof commit !== 'string' || typeof ref !== 'string' || ref.trim() === '' || ref.startsWith('-')) {
        return null;
      }
      const ancRes = spawnSync(
        'git',
        ['-C', resolvedRoot, '--no-optional-locks', 'merge-base', '--is-ancestor', commit, ref],
        { encoding: 'utf8', maxBuffer: GIT_MAX_BUFFER },
      );
      if (ancRes.error) {
        throw new Error(formatGitError(['merge-base', '--is-ancestor', commit, ref], ancRes));
      }
      if (ancRes.status === 0) {
        return true;
      }
      if (ancRes.status === 1) {
        return false;
      }

      const refRes = spawnSync(
        'git',
        ['-C', resolvedRoot, '--no-optional-locks', 'rev-parse', '--verify', '--quiet', ref],
        { encoding: 'utf8', maxBuffer: GIT_MAX_BUFFER },
      );
      if (refRes.error) {
        throw new Error(formatGitError(['rev-parse', '--verify', '--quiet', ref], refRes));
      }
      if (refRes.status !== 0) {
        if (refRes.status === 1 || refRes.status === 128) {
          return null;
        }
        throw new Error(formatGitError(['rev-parse', '--verify', '--quiet', ref], refRes));
      }

      throw new Error(formatGitError(['merge-base', '--is-ancestor', commit, ref], ancRes));
    },

    commitFiles(commit) {
      if (commitFilesCache.has(commit)) {
        return commitFilesCache.get(commit);
      }
      const res = spawnSync(
        'git',
        [
          '-C',
          resolvedRoot,
          '--no-optional-locks',
          'show',
          '--no-renames',
          '--name-status',
          '--format=',
          '-z',
          commit,
        ],
        { encoding: 'utf8', maxBuffer: GIT_MAX_BUFFER },
      );
      if (res.error || res.status !== 0) {
        throw new Error(
          formatGitError(['show', '--no-renames', '--name-status', '--format=', '-z', commit], res),
        );
      }
      const parts = res.stdout.split('\0').filter((s) => s !== '');
      const files = [];
      for (let i = 0; i + 1 < parts.length; i += 2) {
        const status = parts[i].trim();
        const filePath = parts[i + 1].replace(/\\/g, '/');
        files.push({ status, path: filePath });
      }
      commitFilesCache.set(commit, files);
      return files;
    },

    blobHashes(commit, path) {
      const gitPath = String(path).replace(/\\/g, '/').replace(/^\.\//, '');
      const cacheKey = `${commit}\0${gitPath}`;
      if (blobCache.has(cacheKey)) {
        return blobCache.get(cacheKey);
      }
      if (commitFilesCache.has(commit)) {
        batchCommitBlobs(commit);
        if (blobCache.has(cacheKey)) {
          return blobCache.get(cacheKey);
        }
      }
      const spec = `${commit}:${gitPath}`;
      const res = spawnSync(
        'git',
        ['-C', resolvedRoot, '--no-optional-locks', 'show', spec],
        { maxBuffer: GIT_MAX_BUFFER },
      );
      if (res.error) {
        throw new Error(formatGitError(['show', spec], res));
      }
      if (res.status !== 0) {
        const stderr = Buffer.isBuffer(res.stderr) ? res.stderr.toString('utf8') : String(res.stderr ?? '');
        if (/does not exist in|exists on disk, but not in|Invalid object name/i.test(stderr)) {
          blobCache.set(cacheKey, null);
          return null;
        }
        throw new Error(formatGitError(['show', spec], res));
      }
      const buf = Buffer.isBuffer(res.stdout) ? res.stdout : Buffer.from(res.stdout ?? '');
      const val = {
        raw: sha256Hex(buf),
        crlf: sha256Hex(toCrlfBuffer(buf)),
      };
      blobCache.set(cacheKey, val);
      return val;
    },

    fileSha256(path) {
      const full = resolveSafePath(path);
      try {
        const st = statSync(full);
        if (!st.isFile()) {
          return null;
        }
        return sha256Hex(readFileSync(full));
      } catch (e) {
        if (e && (e.code === 'ENOENT' || e.code === 'ENOTDIR')) {
          return null;
        }
        throw e;
      }
    },

    readText(path) {
      const full = resolveSafePath(path);
      try {
        const st = statSync(full);
        if (!st.isFile()) {
          return null;
        }
        return readFileSync(full, 'utf8');
      } catch (e) {
        if (e && (e.code === 'ENOENT' || e.code === 'ENOTDIR')) {
          return null;
        }
        throw e;
      }
    },

    listDir(path) {
      const full = resolveSafePath(path);
      try {
        const st = statSync(full);
        if (!st.isDirectory()) {
          return null;
        }
        return readdirSync(full).sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
      } catch (e) {
        if (e && (e.code === 'ENOENT' || e.code === 'ENOTDIR')) {
          return null;
        }
        throw e;
      }
    },
  };
}
