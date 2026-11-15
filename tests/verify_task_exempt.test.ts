import './_guard.mjs';
// Тесты верификатора: освобождение от мутаций (Mutation-Exempt + Role: auditor) с НЕСКОЛЬКИМИ строками
// Mutation-Exempt в одном коммите. Повод: шаг 4.1, коммит 946f024 (три строки) — verify_task терял
// Role: auditor и две последние строки, потому что разделитель значений трейлера (%x1E) совпадал с
// разделителем коммитов в выводе git log. Каждый тест собирает временный git-репозиторий с копией
// scripts/ и поддельными тест-командами и читает вердикт из verify_task --json (как verify_task_rust.test.ts).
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

const RUST_FAKE = `import fs from 'node:fs';
const t = fs.readFileSync('src-tauri/src/lib.rs', 'utf8');
if (t.includes('= 2;')) { console.log('test result: FAILED. 6 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out'); process.exit(101); }
console.log('test result: ok. 7 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out');
`;
const OK_FAKE = `console.log('ok ' + process.argv[2]);\n`;
const UNIT_FAKE = `console.log('      Tests  5 passed (5)');\n`;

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

const LIB = 'src-tauri/src/lib.rs';
const MOD = 'src-tauri/src/m/mod.rs';
const REEXP = 'src-tauri/src/m/reexports.rs';

/** Временный репозиторий: коммит с кодом (lib.rs с логикой + mod.rs и reexports.rs без логики),
 *  все доказательства на нём (cargo test, fmt, clippy, KILLED-мутация lib.rs, capture). */
async function taskWithNonLogicFiles() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'vt-exempt-'));
  tempDirs.push(dir);
  const write = (rel: string, text: string) => {
    fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
    fs.writeFileSync(path.join(dir, rel), text);
  };
  git(dir, 'init', '-q', '-b', 'main');
  fs.cpSync(path.join(REPO, 'scripts'), path.join(dir, 'scripts'), { recursive: true });
  const cfgPath = path.join(dir, 'scripts', 'evidence.config.json');
  const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
  // Здесь проверяется только Mutation-Exempt: порог мутаций — в verify_task_rules2.test.ts.
  cfg.verify.min_killed_per_file = 1;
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
  write('fake/ok.mjs', OK_FAKE);
  write('fake/unit.mjs', UNIT_FAKE);
  write('README.md', 'base\n');
  git(dir, 'add', '-A');
  git(dir, 'commit', '-q', '-m', 'base');
  const base = git(dir, 'rev-parse', 'HEAD');

  write(LIB, 'pub const V: i32 = 1;\n');
  write(MOD, 'pub mod x;\n');
  write(REEXP, 'pub use super::x::*;\n');
  git(dir, 'add', '-A');
  git(dir, 'commit', '-q', '-m', 'feat: code');

  const ev = async (cmd: string) => (await runA(dir, 'node', ['scripts/evidence.mjs', '--', cmd])).status;
  expect(await ev('node fake/rust.mjs')).toBe(0);
  for (const e of req) expect(await ev(typeof e === 'string' ? e : e.command)).toBe(0);
  const m = await runA(dir, 'node', ['scripts/mutation_check.mjs', '--file', LIB, '--find', 'pub const V: i32 = 1;',
    '--replace', 'pub const V: i32 = 2;', '--', 'node fake/rust.mjs']);
  expect(m.stdout + m.stderr).toMatch(/KILLED/);
  expect((await runA(dir, 'node', ['scripts/capture_evidence.mjs'])).status).toBe(0);

  return {
    /** Пустой коммит освобождения: заголовок, затем последний абзац из строк trailers (одним -m). */
    exempt(trailers: string[]) {
      git(dir, 'commit', '-q', '--allow-empty', '-m', 'audit: exempt non-logic files', '-m', trailers.join('\n'));
    },
    async verify(): Promise<Verdict> {
      const r = await runA(dir, 'node', ['scripts/verify_task.mjs', '--base', base, '--json', '--solo'], { EVIDENCE_RUN: '1' });
      try {
        return JSON.parse(r.stdout);
      } catch {
        throw new Error(`verify_task не вернул JSON: ${r.stdout}\n${r.stderr}`);
      }
    },
  };
}

const failedTitles = (v: Verdict) => v.checks.filter((c) => !c.ok).map((c) => c.title);
const ex = (file: string) => `Mutation-Exempt: ${file} — нет логики, только объявления`;

describe('verify_task: несколько строк Mutation-Exempt в одном коммите аудитора', () => {
  it('X1: две строки + Role: auditor → оба файла освобождены, TASK DONE', async () => {
    const t = await taskWithNonLogicFiles();
    t.exempt([ex(MOD), ex(REEXP), 'Role: auditor']);
    const v = await t.verify();
    expect(failedTitles(v)).toEqual([]);
    expect(v.done).toBe(true);
    const w = v.warnings.join('\n');
    expect(w).toContain(`мутации для ${MOD} не требуются по трейлеру Mutation-Exempt`);
    expect(w).toContain(`мутации для ${REEXP} не требуются по трейлеру Mutation-Exempt`);
  }, T);

  it('X2: три строки (как 946f024: освобождён и файл с KILLED-мутацией) → TASK DONE, ни одна строка не потеряна', async () => {
    const t = await taskWithNonLogicFiles();
    t.exempt([ex(LIB), ex(MOD), ex(REEXP), 'Role: auditor']);
    const v = await t.verify();
    expect(failedTitles(v)).toEqual([]);
    expect(v.done).toBe(true);
    const w = v.warnings.join('\n');
    for (const f of [LIB, MOD, REEXP]) expect(w).toContain(`мутации для ${f} не требуются по трейлеру Mutation-Exempt`);
  }, T);

  it('X3: те же две строки без Role: auditor → освобождение недействительно, оба файла названы', async () => {
    const t = await taskWithNonLogicFiles();
    t.exempt([ex(MOD), ex(REEXP)]);
    const v = await t.verify();
    expect(v.done).toBe(false);
    expect(failedTitles(v)).toEqual(expect.arrayContaining([`Мутации [${MOD}]`, `Мутации [${REEXP}]`]));
  }, T);

  it('X4: одна строка + Role: auditor → освобождён только названный файл, второй без мутаций — провал', async () => {
    const t = await taskWithNonLogicFiles();
    t.exempt([ex(MOD), 'Role: auditor']);
    const v = await t.verify();
    expect(v.done).toBe(false);
    expect(failedTitles(v)).toEqual([`Мутации [${REEXP}]`]);
  }, T);
});
