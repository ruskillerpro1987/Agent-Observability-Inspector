import './_guard.mjs';
// Тесты верификатора к правке правил 2026-11-13 (notes: разбор правил после шага 3.17).
// Проверяются: порог разных KILLED-мутаций на текущей версии файла (verify.min_killed_per_file), учёт правила А1
// в проверке «Мутации [файл]», обязательные typecheck/build для TS, мутации продуктовых скриптов, чистое дерево,
// роли с продуктовыми скриптами и docs, заготовки CONTRACT-STUB в scripts, .gitignore для приватных .db.
// Каждый тест собирает временный git-репозиторий с копией scripts/ и поддельными командами (как verify_task_rust.test.ts).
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
const IMPL_V2 = IMPL_V1 + 'export const f = 6;\n';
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
const MUT_IMPL = 'Мутации [src/impl.ts]';

async function tsTask(): Promise<Repo> {
  const r = makeRepo();
  r.write('src/impl.ts', IMPL_V1);
  r.commit('feat: impl');
  return r;
}
async function killAll(r: Repo, keys: (keyof typeof M)[]) {
  for (const k of keys) expect(await r.mut('src/impl.ts', M[k][0], M[k][1])).toBe('KILLED');
}

describe('verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file)', () => {
  it('Q1: 4 разные KILLED на текущей версии файла и все гейты → TASK DONE', async () => {
    const r = await tsTask();
    await r.tsGates();
    await killAll(r, ['a', 'b', 'c', 'd']);
    const v = await r.verify();
    expect(failedTitles(v)).toEqual([]);
    expect(v.done).toBe(true);
  }, T);

  it('Q2: только 3 разные KILLED → не готово, в причине названы 3 и порог 4', async () => {
    const r = await tsTask();
    await r.tsGates();
    await killAll(r, ['a', 'b', 'c']);
    const v = await r.verify();
    expect(v.done).toBe(false);
    expect(failedTitles(v)).toEqual([MUT_IMPL]);
    expect(check(v, MUT_IMPL)!.detail).toMatch(/3/);
    expect(check(v, MUT_IMPL)!.detail).toMatch(/4/);
  }, T);

  it('Q3: одна и та же мутация 4 раза — это одна разная мутация → не готово', async () => {
    const r = await tsTask();
    await r.tsGates();
    await killAll(r, ['a', 'a', 'a', 'a']);
    const v = await r.verify();
    expect(v.done).toBe(false);
    expect(failedTitles(v)).toEqual([MUT_IMPL]);
  }, T);

  it('Q4: 4 KILLED, затем коммит доп. теста (код не менялся) + 1 KILLED на новом коммите → TASK DONE (как шаг 3.17)', async () => {
    const r = await tsTask();
    await r.tsGates();
    await killAll(r, ['a', 'b', 'c', 'd']);
    r.write('tests/extra.test.ts', '// verifier extra test\n');
    r.commit('test: extra');
    await r.tsGates();
    await killAll(r, ['e']);
    const v = await r.verify();
    expect(failedTitles(v)).toEqual([]);
    expect(v.done).toBe(true);
  }, T);

  it('Q5: 4 KILLED на старой версии файла, файл потом изменён, на новой версии 1 KILLED → не готово', async () => {
    const r = await tsTask();
    await r.tsGates();
    await killAll(r, ['a', 'b', 'c', 'd']);
    r.write('src/impl.ts', IMPL_V2);
    r.commit('feat: impl v2');
    await r.tsGates();
    await killAll(r, ['e']);
    const v = await r.verify();
    expect(v.done).toBe(false);
    expect(failedTitles(v)).toEqual([MUT_IMPL]);
  }, T);

  it('Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово', async () => {
    const r = await tsTask();
    await r.tsGates();
    await killAll(r, ['a']);
    r.write('src/scratch.ts', '// untracked\n');
    await killAll(r, ['b', 'c', 'd']);
    fs.rmSync(path.join(r.dir, 'src', 'scratch.ts'));
    const v = await r.verify();
    expect(v.done).toBe(false);
    expect(failedTitles(v)).toEqual([MUT_IMPL]);
  }, T);

  it('Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию', async () => {
    const r = makeRepo((cfg) => { cfg.verify.min_killed_per_file = 0; });
    r.write('src/impl.ts', IMPL_V1);
    r.commit('feat: impl');
    await r.ev('node fake/ok.mjs x');
    const res = await r.verifyRaw();
    expect(res.status).toBe(2);
    expect(res.stderr).toMatch(/min_killed_per_file/);
  }, T);
});

describe('verify_task: правило А1 в проверке «Мутации [файл]»', () => {
  it('Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)', async () => {
    const r = await tsTask();
    await r.tsGates();
    expect(await r.mut('src/impl.ts', M.a[0], M.a[1], 'node fake/narrow.mjs')).toBe('SURVIVED');
    await killAll(r, ['a', 'b', 'c', 'd']);
    const v = await r.verify();
    expect(failedTitles(v)).toEqual([]);
    expect(v.done).toBe(true);
  }, T);

  it('Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)', async () => {
    const r = await tsTask();
    await r.tsGates();
    expect(await r.mut('src/impl.ts', M.e[0], M.e[1], 'node fake/narrow.mjs')).toBe('SURVIVED');
    await killAll(r, ['a', 'b', 'c', 'd']);
    const v = await r.verify();
    expect(v.done).toBe(false);
    expect(failedTitles(v)).toEqual(expect.arrayContaining([MUT_IMPL]));
    expect(check(v, MUT_IMPL)!.detail).toMatch(/SURVIVED/);
  }, T);
});

describe('verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла', () => {
  it('Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена', async () => {
    const r = await tsTask();
    await r.tsGates();
    await killAll(r, ['a']);
    r.write('src/impl.ts', IMPL_V2);
    r.commit('feat: impl v2');
    await r.tsGates();
    expect(await r.mut('src/impl.ts', M.a[0], M.a[1], 'node fake/narrow.mjs')).toBe('SURVIVED');
    await killAll(r, ['b', 'c', 'd', 'e']);
    const v = await r.verify();
    expect(v.done).toBe(false);
    expect(failedTitles(v)).toContain(MUT_IMPL);
    expect(check(v, MUT_IMPL)!.detail).toMatch(/SURVIVED/);
  }, T);
});

describe('verify_task: typecheck и build обязательны для TS', () => {
  it('Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда', async () => {
    const r = await tsTask();
    await r.tsGates(['typecheck']);
    await killAll(r, ['a', 'b', 'c', 'd']);
    const v = await r.verify();
    expect(failedTitles(v)).toEqual([`Обязательная команда «${r.fakeOf.typecheck}»`]);
  }, T);

  it('Q10: TS-задача без прогона build → не готово, названа именно эта команда', async () => {
    const r = await tsTask();
    await r.tsGates(['build']);
    await killAll(r, ['a', 'b', 'c', 'd']);
    const v = await r.verify();
    expect(failedTitles(v)).toEqual([`Обязательная команда «${r.fakeOf.build}»`]);
  }, T);

  it('Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust', async () => {
    const cfg = JSON.parse(fs.readFileSync(path.join(REPO, 'scripts', 'evidence.config.json'), 'utf8'));
    const req = cfg.verify.required_commands.map((e: any) => (typeof e === 'string' ? { command: e } : e));
    const r = makeRepo();
    const probe = async (f: string, globs: string[]) => JSON.parse((await runA(r.dir, 'node', ['fake/probe.mjs', f, ...globs])).stdout);
    for (const cmd of ['npm run typecheck', 'npm run build']) {
      const e = req.find((x: any) => x.command === cmd);
      expect(e, cmd).toBeTruthy();
      expect(Array.isArray(e.applies_to)).toBe(true);
      for (const f of ['src/analysis/audit.ts', 'tests/x.test.ts', 'scripts/aoi_audit.mjs', 'scripts/repo_reader.mjs']) expect(await probe(f, e.applies_to), `${cmd} ${f}`).toBe(true);
      for (const f of ['src-tauri/src/lib.rs', 'docs/a.md', 'scripts/verify_task.mjs']) expect(await probe(f, e.applies_to), `${cmd} ${f}`).toBe(false);
    }
  }, T);
});

describe('verify_task / evidence.config: продуктовые скрипты — это код программы', () => {
  it('Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4', async () => {
    const cfg = JSON.parse(fs.readFileSync(path.join(REPO, 'scripts', 'evidence.config.json'), 'utf8'));
    const r = makeRepo();
    const probe = async (f: string, globs: string[]) => JSON.parse((await runA(r.dir, 'node', ['fake/probe.mjs', f, ...globs])).stdout);
    const { mutation_paths: inc, mutation_exclude: exc } = cfg.verify;
    const needs = async (f: string) => (await probe(f, inc)) && !(await probe(f, exc));
    expect(await needs('scripts/aoi_audit.mjs')).toBe(true);
    expect(await needs('scripts/repo_reader.mjs')).toBe(true);
    expect(await needs('scripts/repo_reader.d.mts')).toBe(false);
    expect(await needs('src/types/ext.d.mts')).toBe(false);
    expect(await needs('scripts/verify_task.mjs')).toBe(false);
    expect(await needs('src/analysis/audit.ts')).toBe(true);
    expect(cfg.watch_paths).toContain('scripts');
    const unit = cfg.suites.find((s: any) => s.id === 'UNIT');
    expect(await probe('scripts/repo_reader.mjs', unit.applies_to)).toBe(true);
    expect(cfg.verify.min_killed_per_file).toBe(4);
  }, T);

  it('Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово', async () => {
    const r = makeRepo();
    r.write('scripts/repo_reader.mjs', 'export const p = 1;\nexport const q = 2;\nexport const s = 3;\nexport const t = 4;\n');
    r.commit('feat: reader');
    await r.tsGates();
    const v1 = await r.verify();
    expect(failedTitles(v1)).toEqual(['Мутации [scripts/repo_reader.mjs]']);
    for (const [f, x] of [['p', '1'], ['q', '2'], ['s', '3'], ['t', '4']]) {
      expect(await r.mut('scripts/repo_reader.mjs', `export const ${f} = ${x};`, `export const ${f} = MUTANT;`)).toBe('KILLED');
    }
    const v2 = await r.verify();
    expect(failedTitles(v2)).toEqual([]);
    expect(v2.done).toBe(true);
  }, T);
});

describe('verify_task: чистое дерево', () => {
  it('Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван', async () => {
    const r = await tsTask();
    await r.tsGates();
    await killAll(r, ['a', 'b', 'c', 'd']);
    expect((await r.verify()).done).toBe(true);
    fs.appendFileSync(path.join(r.dir, 'scripts', 'roles.config.json'), '\n');
    const v = await r.verify();
    expect(v.done).toBe(false);
    expect(failedTitles(v)).toEqual(['Чистое дерево']);
    expect(check(v, 'Чистое дерево')!.detail).toContain('scripts/roles.config.json');
  }, T);

  it('Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает', async () => {
    const r = await tsTask();
    await r.tsGates();
    await killAll(r, ['a', 'b', 'c', 'd']);
    git(r.dir, 'add', '-f', 'artifacts/test-evidence');
    git(r.dir, 'commit', '-q', '-m', 'docs: evidence');
    expect(await r.ev('node fake/ok.mjs after')).toBe(0);
    expect(git(r.dir, 'status', '--porcelain', '--untracked-files=no')).toMatch(/artifacts\/test-evidence\/RUN_LOG\.md/);
    const v = await r.verify();
    expect(failedTitles(v)).toEqual([]);
    expect(v.done).toBe(true);
  }, T);
});

describe('check_roles: продуктовые скрипты, docs и заготовки', () => {
  /** Шаг по ролям, как в шаге 3.17: ТЗ и заготовки → тесты и план → реализация. */
  function flow(r: Repo) {
    r.write('docs/tasks/step_x_tz.md', '# ТЗ\n');
    r.write('src/impl.ts', '// CONTRACT-STUB\nexport const a = 0;\n');
    r.write('scripts/repo_reader.mjs', '// CONTRACT-STUB\nexport function createRepoReader() { throw new Error("not implemented"); }\n');
    r.commit('contract', 'orchestrator');
    r.write('tests/x.test.ts', '// tests\n');
    r.write('docs/x_tests_plan.md', 'plan\n');
    r.commit('tests', 'tester');
    r.write('src/impl.ts', IMPL_V1);
    r.write('scripts/repo_reader.mjs', 'export function createRepoReader() { return 1; }\n');
    r.write('scripts/aoi_audit.mjs', 'export {};\n');
    r.write('docs/VERIFIER_GUIDE.md', 'guide\n');
    r.commit('feat', 'builder');
  }

  it('Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK', async () => {
    const r = makeRepo();
    flow(r);
    const j = await r.roles();
    expect(j.violations).toEqual([]);
    expect(j.ok).toBe(true);
  }, T);

  it.each([
    ['builder правит скрипт приёмки scripts/verify_task.mjs', 'builder', 'scripts/verify_task.mjs', /builder.*scripts\/verify_task\.mjs/],
    ['builder правит конфиг ролей', 'builder', 'scripts/roles.config.json', /builder.*scripts\/roles\.config\.json/],
    ['builder правит ТЗ', 'builder', 'docs/tasks/step_x_tz.md', /builder.*docs\/tasks\/step_x_tz\.md/],
    ['tester правит ТЗ', 'tester', 'docs/tasks/step_x_tz.md', /tester.*docs\/tasks\/step_x_tz\.md/],
    ['tester правит продуктовый скрипт', 'tester', 'scripts/aoi_audit.mjs', /tester.*scripts\/aoi_audit\.mjs/],
  ])('Q17: %s → нарушение', async (_n, role, file, re) => {
    const r = makeRepo();
    flow(r);
    fs.appendFileSync(path.join(r.dir, file), file.endsWith('.json') ? '\n' : '\n// change\n');
    r.commit(`change ${file}`, role);
    const j = await r.roles();
    expect(j.ok).toBe(false);
    expect(j.violations.join('\n')).toMatch(re);
  }, T);

  it('Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение', async () => {
    const r = makeRepo();
    r.write('scripts/repo_reader.mjs', '// CONTRACT-STUB\nexport function createRepoReader() { throw new Error("not implemented"); }\n');
    r.commit('contract', 'orchestrator');
    r.write('tests/x.test.ts', '// tests\n');
    r.commit('tests', 'tester');
    r.write('src/impl.ts', IMPL_V1);
    r.commit('feat', 'builder');
    const j = await r.roles();
    expect(j.ok).toBe(false);
    expect(j.violations.join('\n')).toMatch(/осталась заготовка CONTRACT-STUB: scripts\/repo_reader\.mjs/);
  }, T);

  it('Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой', async () => {
    const r = makeRepo();
    flow(r);
    expect(fs.readFileSync(path.join(r.dir, 'scripts', 'check_roles.mjs'), 'utf8')).toContain('CONTRACT-STUB');
    const j = await r.roles();
    expect(j.violations.filter((v) => /осталась заготовка/.test(v))).toEqual([]);
  }, T);
});

describe('.gitignore: приватные базы сессий и архивы журнала', () => {
  it('Q20: artifacts/audit-input, artifacts/canary, архивы RUN_LOG.*.md и сырые логи runs/ игнорируются; журнал — нет', async () => {
    const r = makeRepo();
    const ignored = (f: string) => run(r.dir, 'git', ['check-ignore', '-q', '--no-index', f]).status === 0;
    expect(ignored('artifacts/audit-input/18403341-5098-4f84-afbc-7ab51156862d.db')).toBe(true);
    expect(ignored('artifacts/audit-input/report_x.md')).toBe(true);
    expect(ignored('artifacts/canary/a.txt')).toBe(true);
    expect(ignored('artifacts/test-evidence/RUN_LOG.2026-10-30T04-14-56-522Z.md')).toBe(true);
    expect(ignored('artifacts/test-evidence/RUN_LOG.md')).toBe(false);
    // PIPE-1 (поправка верификатора): сырые логи runs/RUN-*.log не коммитятся, остаются только на диске.
    expect(ignored('artifacts/test-evidence/runs/RUN-4030.log')).toBe(true);
    expect(ignored('artifacts/test-evidence/UNIT_RESULTS.md')).toBe(false);
    expect(ignored('tests/fixtures/antigravity/x.db')).toBe(false);
  }, T);
});
