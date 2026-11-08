#!/usr/bin/env node
import { existsSync, readdirSync, rmSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

const argv = process.argv.slice(2);
const dirs = [];
let clean = false;

for (let i = 0; i < argv.length; i++) {
  const arg = argv[i];
  if (arg === '--clean') {
    clean = true;
  } else if (arg === '--dir') {
    if (i + 1 >= argv.length) {
      process.stderr.write('--dir требует путь\n');
      process.exit(1);
    }
    dirs.push(argv[++i]);
  } else {
    process.stderr.write(`Неизвестный аргумент: ${arg}\n`);
    process.exit(1);
  }
}

if (dirs.length === 0) {
  dirs.push('tests/fixtures');
}

const cwd = process.cwd();
const foundByRel = new Map();

function walk(dirPath) {
  if (!existsSync(dirPath)) return;
  const entries = readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = join(dirPath, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath);
    } else if (entry.isFile()) {
      const isWal = entry.name.endsWith('.db-wal');
      const isShm = entry.name.endsWith('.db-shm');
      if (!isWal && !isShm) continue;
      const dbPath = fullPath.slice(0, -4);
      if (!existsSync(dbPath) || !statSync(dbPath).isFile()) continue;
      const rel = relative(cwd, fullPath).replace(/\\/g, '/');
      const size = statSync(fullPath).size;
      foundByRel.set(rel, {
        rel,
        fullPath,
        dbPath,
        kind: isWal ? 'wal' : 'shm',
        size,
      });
    }
  }
}

for (const d of dirs) {
  walk(resolve(cwd, d));
}

const sidecars = [...foundByRel.values()].sort((a, b) => (a.rel < b.rel ? -1 : a.rel > b.rel ? 1 : 0));

if (sidecars.length === 0) {
  process.stdout.write('Спутников нет\n');
  process.exit(0);
}

for (const s of sidecars) {
  process.stdout.write(`sidecar: ${s.rel} (${s.size} B)\n`);
}

if (!clean) {
  process.stdout.write(`Найдено: ${sidecars.length}\n`);
  process.exit(3);
}

let deleted = 0;
let remaining = 0;

for (const s of sidecars) {
  if (s.kind === 'wal') {
    if (s.size === 0) {
      rmSync(s.fullPath);
      deleted++;
    } else {
      remaining++;
      process.stdout.write(`не удалён: ${s.rel} (непустой WAL)\n`);
    }
  } else {
    const walPath = `${s.dbPath}-wal`;
    const hasNonEmptyWal = existsSync(walPath) && statSync(walPath).size > 0;
    if (!hasNonEmptyWal) {
      rmSync(s.fullPath);
      deleted++;
    } else {
      remaining++;
      process.stdout.write(`не удалён: ${s.rel} (рядом непустой WAL)\n`);
    }
  }
}

process.stdout.write(`Удалено: ${deleted}\n`);
process.exit(remaining === 0 ? 0 : 4);
