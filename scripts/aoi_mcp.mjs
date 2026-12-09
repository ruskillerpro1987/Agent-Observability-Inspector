#!/usr/bin/env node
import { execFileSync, spawn } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { readdir, readFile, stat } from 'node:fs/promises';
import { registerHooks } from 'node:module';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { createInterface } from 'node:readline';
import { fileURLToPath, pathToFileURL } from 'node:url';

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (
      (specifier.startsWith('./') || specifier.startsWith('../')) &&
      context.parentURL &&
      !specifier.endsWith('.ts') &&
      !specifier.endsWith('.js') &&
      !specifier.endsWith('.mjs')
    ) {
      const parentPath = fileURLToPath(context.parentURL);
      const candidate = resolve(dirname(parentPath), `${specifier}.ts`);
      if (existsSync(candidate)) {
        return nextResolve(pathToFileURL(candidate).href, context);
      }
    }
    return nextResolve(specifier, context);
  },
});

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = resolve(__dirname, '..');
const AUDIT_SCRIPT = resolve(ROOT_DIR, 'scripts/aoi_audit.mjs');
const AUDIT_TIMEOUT_MS = 600_000;
const DUMP_TIMEOUT_MS = 120_000;

const { handleMcpLine } = await import(
  pathToFileURL(resolve(ROOT_DIR, 'src/analysis/mcpServer.ts')).href
);

const pkg = JSON.parse(readFileSync(resolve(ROOT_DIR, 'package.json'), 'utf8'));

function gitCommit() {
  try {
    const out = execFileSync('git', ['rev-parse', 'HEAD'], {
      cwd: ROOT_DIR,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return /^[0-9a-f]{40}$/.test(out) ? out : null;
  } catch {
    return null;
  }
}

function runAudit(argv) {
  return new Promise((resolvePromise, rejectPromise) => {
    const child = spawn(process.execPath, [AUDIT_SCRIPT, ...argv], {
      cwd: process.cwd(),
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let stdout = '';
    let stderr = '';
    let timedOut = false;
    let settled = false;

    const timer = setTimeout(() => {
      timedOut = true;
      child.kill();
    }, AUDIT_TIMEOUT_MS);

    child.stdout.setEncoding('utf8');
    child.stderr.setEncoding('utf8');
    child.stdout.on('data', (chunk) => {
      stdout += chunk;
    });
    child.stderr.on('data', (chunk) => {
      stderr += chunk;
    });
    child.on('error', (err) => {
      clearTimeout(timer);
      if (!settled) {
        settled = true;
        rejectPromise(err);
      }
    });
    child.on('close', (code) => {
      clearTimeout(timer);
      if (!settled) {
        settled = true;
        resolvePromise({
          exitCode: timedOut ? null : code,
          stdout,
          stderr,
        });
      }
    });
  });
}

async function listDir(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const out = [];
  for (const entry of entries) {
    const entryPath = join(dir, entry.name);
    const info = await stat(entryPath);
    out.push({
      name: entry.name,
      path: entryPath,
      isFile: info.isFile(),
      sizeBytes: info.size,
      modifiedMs: info.mtimeMs,
    });
  }
  return out;
}

async function fileExists(filePath) {
  try {
    const info = await stat(filePath);
    return info.isFile();
  } catch (err) {
    if (err && typeof err === 'object' && err.code === 'ENOENT') {
      return false;
    }
    throw err;
  }
}

async function readText(filePath) {
  try {
    return await readFile(filePath, 'utf8');
  } catch (err) {
    if (err && typeof err === 'object' && err.code === 'ENOENT') {
      return null;
    }
    throw err;
  }
}

function resolveDumpCommand(sessionFilePath) {
  const exeExt = process.platform === 'win32' ? '.exe' : '';
  const candidates = [
    process.env.AOI_DUMP_BIN,
    resolve(ROOT_DIR, `src-tauri/target/release/aoi_dump${exeExt}`),
    resolve(ROOT_DIR, `src-tauri/target/debug/aoi_dump${exeExt}`),
  ].filter((p) => typeof p === 'string' && p.trim() !== '');

  const binPath = candidates.find((p) => existsSync(p));
  if (binPath) {
    return { command: binPath, args: [sessionFilePath], cwd: process.cwd() };
  }

  return {
    command: 'cargo',
    args: [
      'run',
      '--quiet',
      '--manifest-path',
      resolve(ROOT_DIR, 'src-tauri/Cargo.toml'),
      '--bin',
      'aoi_dump',
      '--',
      sessionFilePath,
    ],
    cwd: ROOT_DIR,
  };
}

function readSession(sessionFilePath) {
  const { command, args, cwd } = resolveDumpCommand(sessionFilePath);
  return new Promise((resolvePromise, rejectPromise) => {
    const child = spawn(command, args, {
      cwd,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let stdout = '';
    let stderr = '';
    let timedOut = false;
    let settled = false;

    const timer = setTimeout(() => {
      timedOut = true;
      child.kill();
    }, DUMP_TIMEOUT_MS);

    child.stdout.setEncoding('utf8');
    child.stderr.setEncoding('utf8');
    child.stdout.on('data', (chunk) => {
      stdout += chunk;
    });
    child.stderr.on('data', (chunk) => {
      stderr += chunk;
    });
    child.on('error', (err) => {
      clearTimeout(timer);
      if (!settled) {
        settled = true;
        rejectPromise(err);
      }
    });
    child.on('close', (code) => {
      clearTimeout(timer);
      if (settled) {
        return;
      }
      settled = true;
      if (timedOut) {
        rejectPromise(new Error('aoi_dump не ответил за 120 с'));
        return;
      }
      if (code !== 0) {
        const errTrim = stderr.trim();
        rejectPromise(new Error(errTrim !== '' ? errTrim : `aoi_dump: код выхода ${code}`));
        return;
      }
      try {
        resolvePromise(JSON.parse(stdout));
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        rejectPromise(new Error(`вывод aoi_dump не JSON: ${msg}`));
      }
    });
  });
}

async function main() {
  const deps = {
    version: String(pkg.version),
    defaultSessionsDir: join(homedir(), '.gemini', 'antigravity', 'conversations'),
    runAudit,
    listDir,
    sessionReader: { fileExists, readSession, readText },
    commit: gitCommit(),
    homeDir: homedir(),
    now: () => new Date(),
  };

  process.stdin.setEncoding('utf8');
  const rl = createInterface({
    input: process.stdin,
    crlfDelay: Infinity,
  });

  for await (const line of rl) {
    const reply = await handleMcpLine(line, deps);
    if (reply !== null) {
      process.stdout.write(`${reply}\n`);
    }
  }

  process.exitCode = 0;
}

await main();
