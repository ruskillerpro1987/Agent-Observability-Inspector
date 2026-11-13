#!/usr/bin/env node
import { spawn } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { readdir, stat } from 'node:fs/promises';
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

const { handleMcpLine } = await import(
  pathToFileURL(resolve(ROOT_DIR, 'src/analysis/mcpServer.ts')).href
);

const pkg = JSON.parse(readFileSync(resolve(ROOT_DIR, 'package.json'), 'utf8'));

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

async function main() {
  const deps = {
    version: String(pkg.version),
    defaultSessionsDir: join(homedir(), '.gemini', 'antigravity', 'conversations'),
    runAudit,
    listDir,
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
