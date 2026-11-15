import './_guard.mjs';
// Доп. тест верификатора к правке правил 2026-11-13: закрывает дыры, найденные мутациями по коду агента (ff94743):
// дробный/строковый порог min_killed_per_file должен давать ошибку использования; неотслеживаемые файлы не делают дерево «грязным».
// Харнесс — копия из verify_task_rules2.test.ts (временный git-репозиторий с копией scripts/ и поддельными командами).
//
//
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

// Поддельный npm test: падает, если в коде есть MUTANT (мутация поймана); «узкий» прогон не проверяет ничего.
const UNIT_FAKE = `import fs from 'node:fs';
const files = ['src/impl.ts', 'scripts/repo_reader.mjs'];
const text = files.map((f) => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '')).join('\\n');
if (text.includes('CONTRACT-STUB')) { console.log('      Tests  2 failed | 3 passed (5)'); process.exit(1); }
if (text.includes('MUTANT')) { console.log('      Tests  1 failed | 4 passed (5)'); process.exit(1); }
console.log('      Tests  5 passed (5)');
`;
const NARROW_FAKE = `console.log('      Tests  1 passed (1)');\n`;
const RUST_FAKE = `console.log('test result: ok. 7 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out');\n`;
const OK_FAKE = `console.log('ok ' + process.argv[2]);\n`;
const PROBE = `import { globMatch } from '../scripts/_evidence_lib.mjs';
const [file, ...globs] = process.argv.slice(2);
console.log(JSON.stringify(globMatch(file, globs)));
`;

const IMPL_V1 = 'export const a = 1;\nexport const b = 2;\nexport const c = 3;\nexport const d = 4;\nexport const e = 5;\n';
const M = {
  a: ['export const a = 1;', 'export const a = MUTANT;'],
  b: ['export const b = 2;', 'export const b = MUTANT;'],
  c: ['export const c = 3;', 'export const c = MUTANT;'],
  d: ['export const d = 4;', 'export const d = MUTANT;'],
  e: ['export const e = 5;', 'export const e = MUTANT;'],
} as const;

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
  const r = run(cwd, 'git', ['-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false', '-c', 'core.autocrlf=false', ...args]);
  if (r.status !== 0) throw new Error(`git ${args.join(' ')}: ${r.stderr}`);
  return r.stdout.trim();
};

interface Verdict { done: boolean; checks: { ok: boolean; title: string; detail: string }[]; warnings: string[] }
const slug = (cmd: string) => (/typecheck/.test(cmd) ? 'typecheck' : /run build/.test(cmd) ? 'build' : /fmt/.test(cmd) ? 'fmt' : /clippy/.test(cmd) ? 'clippy' : cmd.replace(/\W+/g, '_'));

function makeRepo(tweak?: (cfg: any) => void) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'vt-rules2-'));
  tempDirs.push(dir);
  const write = (rel: string, text: string) => {
    fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
    fs.writeFileSync(path.join(dir, rel), text);
  };
  git(dir, 'init', '-q', '-b', 'main');
  fs.cpSync(path.join(REPO, 'scripts'), path.join(dir, 'scripts'), { recursive: true });
  fs.copyFileSync(path.join(REPO, '.gitignore'), path.join(dir, '.gitignore'));
  const cfgPath = path.join(dir, 'scripts', 'evidence.config.json');
  const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
  tweak?.(cfg);
  for (const s of cfg.suites) {
    if (s.id === 'UNIT') s.command = 'node fake/unit.mjs';
    if (s.id === 'RUST') s.command = 'node fake/rust.mjs';
  }
  /** Настоящая команда → поддельная (node fake/ok.mjs <имя>), чтобы тесты называли команду по смыслу. */
  const fakeOf: Record<string, string> = {};
  const req = cfg.verify?.required_commands ?? [];
  req.forEach((e: any, i: number) => {
    const orig = typeof e === 'string' ? e : e.command;
    const fake = `node fake/ok.mjs ${slug(orig)}`;
    fakeOf[slug(orig)] = fake;
    if (typeof e === 'string') req[i] = fake;
    else e.command = fake;
  });
  fs.writeFileSync(cfgPath, JSON.stringify(cfg, null, 2));
  write('fake/unit.mjs', UNIT_FAKE);
  write('fake/narrow.mjs', NARROW_FAKE);
  write('fake/rust.mjs', RUST_FAKE);
  write('fake/ok.mjs', OK_FAKE);
  write('fake/probe.mjs', PROBE);
  write('README.md', 'base\n');
  git(dir, 'add', '-A');
  git(dir, 'commit', '-q', '-m', 'base');
  const base = git(dir, 'rev-parse', 'HEAD');
  const r = {
    dir, base, fakeOf,
    write,
    commit(msg: string, role?: string) {
      git(dir, 'add', '-A');
      git(dir, 'commit', '-q', '-m', msg, ...(role ? ['-m', `Role: ${role}`] : []));
      return git(dir, 'rev-parse', '--short', 'HEAD');
    },
    ev: async (cmd: string) => (await runA(dir, 'node', ['scripts/evidence.mjs', '--', cmd])).status,
    async mut(file: string, find: string, replace: string, cmd = 'node fake/unit.mjs') {
      const m = await runA(dir, 'node', ['scripts/mutation_check.mjs', '--file', file, '--find', find, '--replace', replace, '--', cmd]);
      const out = m.stdout + m.stderr;
      const verdict = (out.match(/MUT-\d+: (KILLED|SURVIVED|INVALID)/) || [])[1];
      if (!verdict) throw new Error(`mutation_check без вердикта: ${out}`);
      return verdict;
    },
    /** Гейты TS на текущем коммите: npm test, typecheck, build (поддельные), capture. */
    async tsGates(skip: string[] = []) {
      expect(await r.ev('node fake/unit.mjs')).toBe(0);
      for (const k of ['typecheck', 'build']) if (!skip.includes(k)) expect(await r.ev(fakeOf[k])).toBe(0);
      expect((await runA(dir, 'node', ['scripts/capture_evidence.mjs'])).status).toBe(0);
    },
    async verifyRaw(extra: string[] = ['--solo']) {
      return runA(dir, 'node', ['scripts/verify_task.mjs', '--base', base, '--json', ...extra], { EVIDENCE_RUN: '1' });
    },
    async verify(extra: string[] = ['--solo']): Promise<Verdict> {
      const res = await r.verifyRaw(extra);
      try {
        return JSON.parse(res.stdout);
      } catch {
        throw new Error(`verify_task не вернул JSON (exit ${res.status}): ${res.stdout}\n${res.stderr}`);
      }
    },
    async roles() {
      const res = await runA(dir, 'node', ['scripts/check_roles.mjs', '--base', base, '--json']);
      return JSON.parse(res.stdout) as { ok: boolean; violations: string[]; warnings: string[] };
    },
  };
  return r;
}
type Repo = ReturnType<typeof makeRepo>;

const failedTitles = (v: Verdict) => v.checks.filter((c) => !c.ok).map((c) => c.title);
const check = (v: Verdict, title: string) => v.checks.find((c) => c.title === title);

async function tsTask(): Promise<Repo> {
  const r = makeRepo();
  r.write('src/impl.ts', IMPL_V1);
  r.commit('feat: impl');
  return r;
}
async function killAll(r: Repo, keys: (keyof typeof M)[]) {
  for (const k of keys) expect(await r.mut('src/impl.ts', M[k][0], M[k][1])).toBe('KILLED');
}

describe('verify_task: доп. проверки порога и чистого дерева (мутации по коду агента)', () => {
  for (const bad of [2.5, '4']) {
    it(`X1: порог ${JSON.stringify(bad)} (не целое число) → ошибка использования (exit 2), в тексте имя ключа`, async () => {
      const r = makeRepo((cfg) => { cfg.verify.min_killed_per_file = bad; });
      r.write('src/impl.ts', IMPL_V1);
      r.commit('feat: impl');
      await r.ev('node fake/ok.mjs x');
      const res = await r.verifyRaw();
      expect(res.status).toBe(2);
      expect(res.stderr).toMatch(/min_killed_per_file/);
    }, T);
  }

  it('X2: неотслеживаемые файлы (черновик ТЗ в docs/tasks, заметка в корне) не мешают → TASK DONE, «Чистое дерево» пройдена', async () => {
    const r = await tsTask();
    await r.tsGates();
    await killAll(r, ['a', 'b', 'c', 'd']);
    r.write('docs/tasks/draft_tz.md', '# черновик, не закоммичен\n');
    r.write('notes.txt', 'untracked\n');
    expect(git(r.dir, 'status', '--porcelain')).toMatch(/\?\? /);
    const v = await r.verify();
    expect(check(v, 'Чистое дерево')?.ok).toBe(true);
    expect(failedTitles(v)).toEqual([]);
    expect(v.done).toBe(true);
  }, T);
});
