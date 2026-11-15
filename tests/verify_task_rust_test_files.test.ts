import './_guard.mjs';
// Тесты верификатора: файлы Rust-тестов внутри src-tauri/src с именем *_tests.rs не требуют мутаций
// (mutation_exclude в scripts/evidence.config.json), а обычные исходники рядом с ними — требуют.
// Повод: шаг 4.1 (timetravel_tests.rs, timetravel_extra_tests.rs приходилось освобождать трейлером).
// Каждый тест собирает временный git-репозиторий с копией scripts/ (вместе с настоящим evidence.config.json)
// и поддельными тест-командами, вердикт читается из verify_task --json (как verify_task_rust.test.ts).
import { describe, it, expect, afterAll } from 'vitest';
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Временные репозитории тестов удаляются после файла, чтобы не копились в %TEMP%.
const tempDirs: string[] = [];
afterAll(() => {
  for (const dir of tempDirs) fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
});

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const T = 180_000;

const RUST_FAKE = `console.log('test result: ok. 7 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out');\n`;
const UNIT_FAKE = `console.log('      Tests  5 passed (5)');\n`;
const OK_FAKE = `console.log('ok ' + process.argv[2]);\n`;

const run = (cwd: string, cmd: string, args: string[]) =>
  spawnSync(cmd, args, { cwd, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const runA = (cwd: string, cmd: string, args: string[], env: Record<string, string> = {}) =>
  new Promise<{ status: number; stdout: string; stderr: string }>((resolve) => {
    const p = spawn(cmd, args, { cwd, env: { ...process.env, ...env } });
    let stdout = '';
    let stderr = '';
    p.stdout.on('data', (d) => { stdout += d; });
    p.stderr.on('data', (d) => { stderr += d; });
    p.on('error', (e) => resolve({ status: -1, stdout, stderr: stderr + String(e) }));
    p.on('close', (code) => resolve({ status: code ?? -1, stdout, stderr }));
  });
const git = (cwd: string, ...args: string[]) => {
  const r = run(cwd, 'git', ['-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false', ...args]);
  if (r.status !== 0) throw new Error(`git ${args.join(' ')}: ${r.stderr}`);
  return r.stdout.trim();
};

interface Verdict { done: boolean; checks: { ok: boolean; title: string; detail: string }[]; warnings: string[] }

/** Репозиторий, где задача меняет только файл `rel`; все доказательства, кроме мутаций, есть. */
async function verifyTaskChanging(rel: string, text: string): Promise<Verdict> {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'vt-rtests-'));
  tempDirs.push(dir);
  const write = (p: string, t: string) => {
    fs.mkdirSync(path.dirname(path.join(dir, p)), { recursive: true });
    fs.writeFileSync(path.join(dir, p), t);
  };
  git(dir, 'init', '-q', '-b', 'main');
  fs.cpSync(path.join(REPO, 'scripts'), path.join(dir, 'scripts'), { recursive: true });
  const cfgPath = path.join(dir, 'scripts', 'evidence.config.json');
  const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
  for (const s of cfg.suites) {
    if (s.id === 'UNIT') s.command = 'node fake/unit.mjs';
    if (s.id === 'RUST') s.command = 'node fake/rust.mjs';
  }
  const req = cfg.verify?.required_commands ?? [];
  req.forEach((e: any, i: number) => {
    if (typeof e === 'string') req[i] = `node fake/ok.mjs ${i}`;
    else e.command = `node fake/ok.mjs ${i}`;
  });
  fs.writeFileSync(cfgPath, JSON.stringify(cfg, null, 2));
  write('fake/rust.mjs', RUST_FAKE);
  write('fake/unit.mjs', UNIT_FAKE);
  write('fake/ok.mjs', OK_FAKE);
  write('README.md', 'base\n');
  git(dir, 'add', '-A');
  git(dir, 'commit', '-q', '-m', 'base');
  const base = git(dir, 'rev-parse', 'HEAD');

  write(rel, text);
  git(dir, 'add', '-A');
  git(dir, 'commit', '-q', '-m', 'change');

  const ev = async (cmd: string) => (await runA(dir, 'node', ['scripts/evidence.mjs', '--', cmd])).status;
  expect(await ev('node fake/rust.mjs')).toBe(0);
  for (const e of req) expect(await ev(typeof e === 'string' ? e : e.command)).toBe(0);
  expect((await runA(dir, 'node', ['scripts/capture_evidence.mjs'])).status).toBe(0);

  const r = await runA(dir, 'node', ['scripts/verify_task.mjs', '--base', base, '--json', '--solo'], { EVIDENCE_RUN: '1' });
  try {
    return JSON.parse(r.stdout);
  } catch {
    throw new Error(`verify_task не вернул JSON: ${r.stdout}\n${r.stderr}`);
  }
}

const failedTitles = (v: Verdict) => v.checks.filter((c) => !c.ok).map((c) => c.title);
const mutationTitles = (v: Verdict) => v.checks.map((c) => c.title).filter((t) => t.startsWith('Мутации'));

describe('verify_task: Rust-тесты *_tests.rs внутри src-tauri/src', () => {
  it('Y1: изменён только src-tauri/src/m/x_tests.rs → мутации не требуются, TASK DONE', async () => {
    const v = await verifyTaskChanging('src-tauri/src/m/x_tests.rs', '// tests\n');
    expect(failedTitles(v)).toEqual([]);
    expect(v.done).toBe(true);
    expect(mutationTitles(v)).toEqual([]);
  }, T);

  it('Y2: изменён исходник src-tauri/src/m/x.rs без мутаций → не готово, назван файл', async () => {
    const v = await verifyTaskChanging('src-tauri/src/m/x.rs', 'pub const V: i32 = 1;\n');
    expect(v.done).toBe(false);
    expect(failedTitles(v)).toEqual(['Мутации [src-tauri/src/m/x.rs]']);
  }, T);

  it('Y3: файл src-tauri/src/m/tests.rs (без суффикса _tests) остаётся исходником → мутации требуются', async () => {
    const v = await verifyTaskChanging('src-tauri/src/m/tests.rs', 'pub const V: i32 = 1;\n');
    expect(v.done).toBe(false);
    expect(failedTitles(v)).toEqual(['Мутации [src-tauri/src/m/tests.rs]']);
  }, T);
});
