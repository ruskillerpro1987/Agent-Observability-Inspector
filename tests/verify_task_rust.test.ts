// Тесты верификатора для TD-02: приёмка (verify_task) учитывает Rust — наборы с applies_to, мутации src-tauri, fmt/clippy, роли.
// Каждый тест собирает временный git-репозиторий с копией scripts/ и поддельными тест-командами, прогоняет настоящие
// evidence.mjs / mutation_check.mjs / capture_evidence.mjs / verify_task.mjs и читает вердикт из verify_task --json.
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

const UNIT_FAKE = `import fs from 'node:fs';
const f = 'src/impl.ts';
const t = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
if (t.includes('CONTRACT-STUB')) { console.log('      Tests  2 failed | 3 passed (5)'); process.exit(1); }
if (t.includes('MUTANT')) { console.log('      Tests  1 failed | 4 passed (5)'); process.exit(1); }
console.log('      Tests  5 passed (5)');
`;
const RUST_FAKE = `import fs from 'node:fs';
const f = 'src-tauri/src/lib.rs';
const t = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
if (t.includes('COMPILE_ERROR')) { console.log('error[E0425]: cannot find value\\nerror: could not compile \`app\`'); process.exit(101); }
if (t.includes('CONTRACT-STUB')) { console.log('test result: FAILED. 5 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out'); process.exit(101); }
if (t.includes('= 2;')) { console.log('test result: FAILED. 6 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out'); process.exit(101); }
console.log('test result: ok. 7 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out');
`;
const OK_FAKE = `console.log('ok ' + process.argv[2]);\n`;
const PROBE = `import { globMatch } from '../scripts/_evidence_lib.mjs';
const [file, ...globs] = process.argv.slice(2);
console.log(JSON.stringify(globMatch(file, globs)));
`;

const run = (cwd: string, cmd: string, args: string[], env: Record<string, string> = {}) =>
  spawnSync(cmd, args, { cwd, encoding: 'utf8', env: { ...process.env, ...env }, maxBuffer: 64 * 1024 * 1024 });
// Долгие запуски (evidence, мутации, verify) — асинхронно: синхронный spawnSync блокирует воркер vitest,
// и при долгой работе тот теряет связь с главным процессом («Timeout calling onTaskUpdate»).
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

interface Repo {
  dir: string;
  cfg: any;
  suiteCmd: (id: string) => string;
  required: string[];
  base: string;
  write: (rel: string, text: string) => void;
  commit: (msg: string, role?: string) => string;
  ev: (cmd: string) => Promise<number>;
  mut: (file: string, find: string, replace: string, cmd: string) => Promise<{ code: number; out: string }>;
  capture: () => Promise<number>;
  verify: (extra?: string[]) => Promise<{ done: boolean; checks: { ok: boolean; title: string; detail: string }[]; warnings: string[] }>;
}

function makeRepo(tweak?: (cfg: any) => void): Repo {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'vt-rust-'));
  tempDirs.push(dir);
  const write = (rel: string, text: string) => {
    fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
    fs.writeFileSync(path.join(dir, rel), text);
  };
  git(dir, 'init', '-q', '-b', 'main');
  fs.cpSync(path.join(REPO, 'scripts'), path.join(dir, 'scripts'), { recursive: true });
  const cfg = JSON.parse(fs.readFileSync(path.join(dir, 'scripts', 'evidence.config.json'), 'utf8'));
  // Эти тесты проверяют наборы, роли и fmt/clippy: порог мутаций и TS-команды (typecheck/build) — в verify_task_rules2.test.ts.
  cfg.verify.min_killed_per_file = 1;
  cfg.verify.required_commands = (cfg.verify.required_commands ?? []).filter((e: any) => /^cargo /.test(typeof e === 'string' ? e : e.command));
  tweak?.(cfg);
  for (const s of cfg.suites) {
    if (s.id === 'UNIT') s.command = 'node fake/unit.mjs';
    if (s.id === 'RUST') s.command = 'node fake/rust.mjs';
  }
  const req = cfg.verify?.required_commands ?? [];
  req.forEach((e: any, i: number) => {
    if (typeof e === 'string') req[i] = `node fake/ok.mjs ${i}`;
    else e.command = `node fake/ok.mjs ${i}`;
  });
  fs.writeFileSync(path.join(dir, 'scripts', 'evidence.config.json'), JSON.stringify(cfg, null, 2));
  write('fake/unit.mjs', UNIT_FAKE);
  write('fake/rust.mjs', RUST_FAKE);
  write('fake/ok.mjs', OK_FAKE);
  write('fake/probe.mjs', PROBE);
  write('README.md', 'base\n');
  git(dir, 'add', '-A');
  git(dir, 'commit', '-q', '-m', 'base');
  const base = git(dir, 'rev-parse', 'HEAD');
  const required = req.map((e: any) => (typeof e === 'string' ? e : e.command));
  return {
    dir, cfg, base, required,
    suiteCmd: (id) => cfg.suites.find((s: any) => s.id === id).command,
    write,
    commit(msg, role) {
      git(dir, 'add', '-A');
      git(dir, 'commit', '-q', '-m', msg, ...(role ? ['--trailer', `Role: ${role}`] : []));
      return git(dir, 'rev-parse', '--short', 'HEAD');
    },
    ev: async (cmd) => (await runA(dir, 'node', ['scripts/evidence.mjs', '--', cmd])).status,
    async mut(file, find, replace, cmd) {
      const r = await runA(dir, 'node', ['scripts/mutation_check.mjs', '--file', file, '--find', find, '--replace', replace, '--', cmd]);
      return { code: r.status, out: r.stdout + r.stderr };
    },
    capture: async () => (await runA(dir, 'node', ['scripts/capture_evidence.mjs'])).status,
    async verify(extra = ['--solo']) {
      if (!fs.existsSync(path.join(dir, 'artifacts', 'test-evidence', 'RUN_LOG.md'))) await runA(dir, 'node', ['scripts/evidence.mjs', '--', 'node fake/ok.mjs 99']);
      const r = await runA(dir, 'node', ['scripts/verify_task.mjs', '--base', base, '--json', ...extra], { EVIDENCE_RUN: '1' });
      try {
        return JSON.parse(r.stdout);
      } catch {
        throw new Error(`verify_task не вернул JSON: ${r.stdout}\n${r.stderr}`);
      }
    },
  };
}

const LIB_REAL = 'pub const V: i32 = 1;\n';
const IMPL_REAL = 'export const v = 1;\n';
const MUT_RUST = ['pub const V: i32 = 1;', 'pub const V: i32 = 2;'] as const;
const MUT_RUST_ALIVE = ['pub const V: i32 = 1;', 'pub const V: i32 = 3;'] as const;
const MUT_TS = ['export const v = 1;', 'export const v = MUTANT;'] as const;

interface Plan { cargo?: boolean; npm?: boolean; fmt?: boolean; clippy?: boolean; capture?: boolean; mutRust?: readonly [string, string] | null; mutTs?: boolean }

/** Выполняет доказательства на последнем коммите по плану. */
async function evidence(r: Repo, p: Plan) {
  if (p.cargo) expect(await r.ev(r.suiteCmd('RUST'))).toBe(0);
  if (p.npm) expect(await r.ev(r.suiteCmd('UNIT'))).toBe(0);
  if (p.fmt) expect(await r.ev(r.required[0])).toBe(0);
  if (p.clippy) expect(await r.ev(r.required[1])).toBe(0);
  if (p.mutRust) {
    const m = await r.mut('src-tauri/src/lib.rs', p.mutRust[0], p.mutRust[1], r.suiteCmd('RUST'));
    expect(m.out).toMatch(/MUT-\d+: (KILLED|SURVIVED)/);
  }
  if (p.mutTs) {
    const m = await r.mut('src/impl.ts', MUT_TS[0], MUT_TS[1], r.suiteCmd('UNIT'));
    expect(m.out).toMatch(/KILLED/);
  }
  if (p.capture) expect(await r.capture()).toBe(0);
}

const titles = (v: { checks: { title: string }[] }) => v.checks.map((c) => c.title);
const failedTitles = (v: { checks: { ok: boolean; title: string }[] }) => v.checks.filter((c) => !c.ok).map((c) => c.title);
const FULL_RUST: Plan = { cargo: true, fmt: true, clippy: true, mutRust: MUT_RUST, capture: true };

function rustOnlyTask(): Repo {
  const r = makeRepo();
  r.write('src-tauri/src/lib.rs', LIB_REAL);
  r.commit('rust change');
  return r;
}

describe('verify_task: Rust-задача (только src-tauri)', () => {
  it('R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях', async () => {
    const r = rustOnlyTask();
    await evidence(r, FULL_RUST);
    const v = await r.verify();
    expect(failedTitles(v)).toEqual([]);
    expect(v.done).toBe(true);
    expect(titles(v)).toContain('Зелёный гейт [RUST]');
    expect(titles(v)).toContain('Capture [RUST_RESULTS.md]');
    expect(titles(v)).toContain('Мутации [src-tauri/src/lib.rs]');
    expect(titles(v).filter((t) => t.includes('[UNIT]') || t.includes('UNIT_RESULTS'))).toEqual([]);
    expect(v.warnings.join('\n')).toMatch(/набор UNIT не применим/);
  }, T);

  it('R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST', async () => {
    const r = rustOnlyTask();
    await evidence(r, { fmt: true, clippy: true });
    const v = await r.verify();
    expect(v.done).toBe(false);
    expect(failedTitles(v)).toContain('Зелёный гейт [RUST]');
  }, T);

  it('R3: Rust-файл изменён, мутаций нет → не готово, назван файл', async () => {
    const r = rustOnlyTask();
    await evidence(r, { cargo: true, fmt: true, clippy: true, capture: true });
    const v = await r.verify();
    expect(v.done).toBe(false);
    expect(failedTitles(v)).toEqual(['Мутации [src-tauri/src/lib.rs]']);
  }, T);

  it('R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED', async () => {
    const r = rustOnlyTask();
    await evidence(r, { ...FULL_RUST, mutRust: MUT_RUST_ALIVE });
    const v = await r.verify();
    expect(v.done).toBe(false);
    const bad = v.checks.filter((c) => !c.ok);
    expect(bad.map((c) => c.title)).toContain('Мутации [src-tauri/src/lib.rs]');
    expect(bad.map((c) => c.detail).join('\n')).toMatch(/SURVIVED/);
  }, T);

  it('R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан', async () => {
    const r = rustOnlyTask();
    await evidence(r, { ...FULL_RUST, clippy: false });
    const v = await r.verify();
    expect(v.done).toBe(false);
    expect(failedTitles(v)).toEqual([`Обязательная команда «${r.required[1]}»`]);
    expect(v.checks.find((c) => c.title === `Обязательная команда «${r.required[0]}»`)?.ok).toBe(true);
  }, T);

  it('R6: нет прогона cargo fmt --check → не готово, названа эта команда', async () => {
    const r = rustOnlyTask();
    await evidence(r, { ...FULL_RUST, fmt: false });
    const v = await r.verify();
    expect(failedTitles(v)).toEqual([`Обязательная команда «${r.required[0]}»`]);
  }, T);

  it('R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy', async () => {
    const r = makeRepo();
    r.write('src-tauri/tests/t_test.rs', '// tests\n');
    r.commit('rust tests only');
    await evidence(r, { cargo: true, fmt: true, clippy: true, capture: true });
    const v = await r.verify();
    expect(failedTitles(v)).toEqual([]);
    expect(v.done).toBe(true);
    expect(titles(v).some((t) => t.startsWith('Мутации'))).toBe(false);
    expect(v.warnings.join('\n')).toMatch(/мутаций нет/);
  }, T);

  it('R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются', async () => {
    const r = makeRepo();
    r.write('src-tauri/Cargo.toml', '[package]\nname = "app"\n');
    r.commit('cargo toml');
    await evidence(r, { cargo: true, capture: true });
    const v = await r.verify();
    expect(failedTitles(v)).toEqual([]);
    expect(titles(v).some((t) => t.startsWith('Обязательная команда'))).toBe(false);
    expect(v.warnings.join('\n')).toMatch(/обязательная команда «.+» не применима/);
  }, T);
});

describe('verify_task: TS-задача не требует Rust', () => {
  it('T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются', async () => {
    const r = makeRepo();
    r.write('src/impl.ts', IMPL_REAL);
    r.commit('ts change');
    await evidence(r, { npm: true, mutTs: true, capture: true });
    const v = await r.verify();
    expect(failedTitles(v)).toEqual([]);
    expect(v.done).toBe(true);
    expect(titles(v)).toContain('Зелёный гейт [UNIT]');
    expect(titles(v).filter((t) => t.includes('RUST') || t.startsWith('Обязательная команда'))).toEqual([]);
    expect(v.warnings.join('\n')).toMatch(/набор RUST не применим/);
  }, T);

  it('T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)', async () => {
    const r = makeRepo();
    r.write('src/impl.ts', IMPL_REAL);
    r.commit('ts change');
    await evidence(r, { mutTs: false });
    const v = await r.verify();
    expect(v.done).toBe(false);
    expect(failedTitles(v)).toContain('Зелёный гейт [UNIT]');
  }, T);
});

describe('verify_task: смешанная задача и откат', () => {
  const mixed = () => {
    const r = makeRepo();
    r.write('src/impl.ts', IMPL_REAL);
    r.write('src-tauri/src/lib.rs', LIB_REAL);
    r.commit('mixed change');
    return r;
  };

  it('M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам', async () => {
    const r = mixed();
    await evidence(r, { ...FULL_RUST, mutRust: MUT_RUST, npm: true, mutTs: true, capture: false });
    expect(await r.capture()).toBe(0);
    const v = await r.verify();
    expect(failedTitles(v)).toEqual([]);
    expect(v.done).toBe(true);
    expect(titles(v)).toEqual(expect.arrayContaining(['Зелёный гейт [UNIT]', 'Зелёный гейт [RUST]', 'Мутации [src/impl.ts]', 'Мутации [src-tauri/src/lib.rs]']));
  }, T);

  it('M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан', async () => {
    const r = mixed();
    await evidence(r, { ...FULL_RUST, capture: false });
    const v = await r.verify();
    expect(v.done).toBe(false);
    expect(failedTitles(v)).toContain('Зелёный гейт [UNIT]');
    expect(v.checks.find((c) => c.title === 'Зелёный гейт [RUST]')?.ok).toBe(true);
  }, T);

  it('M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы', async () => {
    const r = makeRepo();
    r.write('scripts/extra.mjs', 'export {};\n');
    r.commit('scripts only');
    const v = await r.verify();
    expect(titles(v)).toEqual(expect.arrayContaining(['Зелёный гейт [UNIT]', 'Зелёный гейт [RUST]']));
    expect(v.done).toBe(false);
  }, T);
});

describe('verify_task: правила применимости (applies_to) и обязательные команды', () => {
  it('A1: набор без applies_to обязателен всегда, даже если его файлы не менялись', async () => {
    const r = makeRepo((cfg) => { delete cfg.suites.find((s: any) => s.id === 'RUST').applies_to; });
    r.write('src/impl.ts', IMPL_REAL);
    r.commit('ts change');
    await evidence(r, { npm: true, mutTs: true, capture: true });
    const v = await r.verify();
    expect(titles(v)).toContain('Зелёный гейт [RUST]');
    expect(v.checks.find((c) => c.title === 'Зелёный гейт [RUST]')?.ok).toBe(true); // capture прогнал оба набора на F
    expect(v.warnings.join('\n')).not.toMatch(/набор RUST не применим/);
  }, T);

  it('A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово', async () => {
    const tweak = (cfg: any) => {
      cfg.verify.required_commands.push('npm run lint');
      cfg.build_command = 'node fake/ok.mjs build';
    };
    const r = makeRepo(tweak);
    r.write('src/impl.ts', IMPL_REAL);
    r.commit('ts change');
    await evidence(r, { npm: true, mutTs: true, capture: true });
    const v1 = await r.verify();
    expect(v1.done).toBe(false);
    const lint = r.required[r.required.length - 1];
    expect(failedTitles(v1).sort()).toEqual([`Обязательная команда «${lint}»`, 'Обязательная команда «node fake/ok.mjs build»'].sort());
    expect(await r.ev(lint)).toBe(0);
    expect(await r.ev('node fake/ok.mjs build')).toBe(0);
    const v2 = await r.verify();
    expect(failedTitles(v2)).toEqual([]);
    expect(v2.done).toBe(true);
  }, T);

  it.each([
    ['сначала Rust, потом TS', ['src-tauri/src/lib.rs', 'src/impl.ts']],
    ['сначала TS, потом Rust', ['src/impl.ts', 'src-tauri/src/lib.rs']],
  ])('A3: изменения в разных коммитах (%s) → требуются оба набора', async (_n, order) => {
    const r = makeRepo();
    for (const f of order) {
      r.write(f, f.endsWith('.rs') ? LIB_REAL : IMPL_REAL);
      r.commit(`change ${f}`);
    }
    const v = await r.verify();
    expect(titles(v)).toEqual(expect.arrayContaining(['Зелёный гейт [UNIT]', 'Зелёный гейт [RUST]']));
    expect(v.warnings.join('\n')).not.toMatch(/набор (UNIT|RUST) не применим/);
  }, T);
});

describe('verify_task: роли и красный гейт для Rust', () => {
  async function roleFlow(opts: { builderTouchesTests?: boolean; redCompileError?: boolean } = {}) {
    const r = makeRepo();
    r.write('src-tauri/src/lib.rs', opts.redCompileError ? '// CONTRACT-STUB COMPILE_ERROR\n' : '// CONTRACT-STUB\n');
    r.commit('stub', 'orchestrator');
    r.write('src-tauri/tests/t_test.rs', '// tests\n');
    r.commit('tests', 'tester');
    await r.ev(r.suiteCmd('RUST')); // красный прогон на коммите tester
    r.write('src-tauri/src/lib.rs', LIB_REAL);
    if (opts.builderTouchesTests) r.write('src-tauri/tests/t_test.rs', '// weakened\n');
    r.commit('impl', 'builder');
    await evidence(r, FULL_RUST);
    return r;
  }

  it('P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test', async () => {
    const r = await roleFlow();
    const v = await r.verify([]);
    expect(failedTitles(v)).toEqual([]);
    expect(v.done).toBe(true);
    expect(titles(v)).toEqual(expect.arrayContaining(['Роли (check_roles)', 'Красный гейт [RUST]', 'Зелёный гейт [RUST]']));
    expect(titles(v).some((t) => t.includes('[UNIT]'))).toBe(false);
  }, T);

  it('P2: builder правит src-tauri/tests → нарушение ролей', async () => {
    const r = await roleFlow({ builderTouchesTests: true });
    const v = await r.verify([]);
    expect(v.done).toBe(false);
    const roles = v.checks.find((c) => c.title === 'Роли (check_roles)')!;
    expect(roles.ok).toBe(false);
    expect(roles.detail).toMatch(/builder.*src-tauri\/tests\/t_test\.rs/);
  }, T);

  it('P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден', async () => {
    const r = makeRepo();
    r.write('src-tauri/src/lib.rs', '// CONTRACT-STUB\n');
    r.commit('stub', 'orchestrator');
    r.write('src-tauri/tests/t_test.rs', '// tests\n');
    r.commit('tests', 'tester');
    r.write('src-tauri/src/lib.rs', LIB_REAL);
    r.commit('impl', 'builder');
    await evidence(r, FULL_RUST);
    const v = await r.verify([]);
    expect(v.done).toBe(false);
    expect(failedTitles(v)).toEqual(['Красный гейт [RUST]']);
  }, T);

  it('P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден', async () => {
    const r = await roleFlow({ redCompileError: true });
    const v = await r.verify([]);
    expect(v.done).toBe(false);
    expect(failedTitles(v)).toContain('Красный гейт [RUST]');
  }, T);

  it('P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей', async () => {
    const r = makeRepo();
    r.write('src-tauri/src/lib.rs', '// CONTRACT-STUB\n');
    r.commit('stub', 'orchestrator');
    r.write('src-tauri/tests/t_test.rs', '// tests\n');
    r.commit('tests', 'tester');
    r.write('src-tauri/src/other.rs', '// CONTRACT-STUB leftover\n');
    r.commit('impl', 'builder');
    const roles = await runA(r.dir, 'node', ['scripts/check_roles.mjs', '--base', r.base, '--json']);
    const j = JSON.parse(roles.stdout);
    expect(j.ok).toBe(false);
    expect(j.violations.join('\n')).toMatch(/осталась заготовка CONTRACT-STUB: src-tauri\/src\/(lib|other)\.rs/);
  }, T);
});

describe('evidence.config.json проекта: настроен для Rust', () => {
  const cfg = JSON.parse(fs.readFileSync(path.join(REPO, 'scripts', 'evidence.config.json'), 'utf8'));
  let shared: Repo | null = null;
  const probe = async (file: string, globs: string[]) => {
    shared ??= makeRepo();
    return JSON.parse((await runA(shared.dir, 'node', ['fake/probe.mjs', file, ...globs])).stdout) as boolean;
  };

  it('C1: есть набор RUST с командой cargo test по src-tauri/Cargo.toml, отдельным файлом результатов и applies_to src-tauri/**', async () => {
    const rust = cfg.suites.find((s: any) => s.id === 'RUST');
    expect(rust).toBeTruthy();
    expect(rust.command).toBe('cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast');
    expect(rust.file).toBe('RUST_RESULTS.md');
    expect(rust.min_tests).toBeGreaterThanOrEqual(1);
    expect(rust.applies_to).toEqual(['src-tauri/**']);
  }, T);

  it('C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri', async () => {
    const unit = cfg.suites.find((s: any) => s.id === 'UNIT');
    expect(unit.command).toBe('npm test');
    expect(unit.file).toBe('UNIT_RESULTS.md');
    expect(await probe('src/App.tsx', unit.applies_to)).toBe(true);
    expect(await probe('tests/x.test.ts', unit.applies_to)).toBe(true);
    expect(await probe('package.json', unit.applies_to)).toBe(true);
    expect(await probe('src-tauri/src/lib.rs', unit.applies_to)).toBe(false);
  }, T);

  it('C3: наблюдаемые пути включают src-tauri/src и src-tauri/tests (иначе новые Rust-файлы не считаются «грязным» деревом)', async () => {
    expect(cfg.watch_paths).toEqual(expect.arrayContaining(['src', 'tests', 'src-tauri/src', 'src-tauri/tests']));
  }, T);

  it('C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны', async () => {
    const { mutation_paths: inc, mutation_exclude: exc } = cfg.verify;
    expect(await probe('src-tauri/src/lib.rs', inc)).toBe(true);
    expect(await probe('src-tauri/src/engine/db_reader.rs', inc)).toBe(true);
    expect(await probe('src/analysis/audit.ts', inc)).toBe(true);
    expect(await probe('src-tauri/tests/step_decoder_test.rs', exc)).toBe(true);
    expect(await probe('src-tauri/tests/common/mod.rs', exc)).toBe(true);
    expect(await probe('src/analysis/audit.test.ts', exc)).toBe(true);
    expect(await probe('src-tauri/src/lib.rs', exc)).toBe(false);
    expect(await probe('src/analysis/audit.ts', exc)).toBe(false);
  }, T);

  it('C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS', async () => {
    const req = cfg.verify.required_commands.map((e: any) => (typeof e === 'string' ? { command: e } : e));
    const fmt = req.find((e: any) => /^cargo fmt\b/.test(e.command));
    const clippy = req.find((e: any) => /^cargo clippy\b/.test(e.command));
    expect(fmt?.command).toBe('cargo fmt --manifest-path src-tauri/Cargo.toml --check');
    expect(clippy?.command).toBe('cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings');
    for (const e of [fmt, clippy]) {
      expect(await probe('src-tauri/src/lib.rs', e.applies_to)).toBe(true);
      expect(await probe('src/App.tsx', e.applies_to)).toBe(false);
    }
  }, T);

  it('C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты', async () => {
    const roles = JSON.parse(fs.readFileSync(path.join(REPO, 'scripts', 'roles.config.json'), 'utf8')).roles;
    const m = (globs: string[], f: string) => probe(f, globs);
    expect(await m(roles.tester.allow, 'src-tauri/tests/x_test.rs')).toBe(true);
    expect(await m(roles.builder.allow, 'src-tauri/src/lib.rs')).toBe(true);
    expect(await m(roles.builder.deny, 'src-tauri/tests/x_test.rs')).toBe(true);
    expect(await m(roles.orchestrator.require_marker_in, 'src-tauri/src/lib.rs')).toBe(true);
    expect(await m(roles.orchestrator.deny, 'src-tauri/tests/x_test.rs')).toBe(true);
  }, T);
});
