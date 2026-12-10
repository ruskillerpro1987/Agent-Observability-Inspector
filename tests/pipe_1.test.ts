// PIPE-1: настройки конвейера — vite.config.* у роли tester; журналы прогонов runs/RUN-*.log не коммитятся.
// Написан верификатором; агент не имеет права его менять.
// Красный до правки (vite.config.* нет ни у одной роли, !runs/*.log в .gitignore, 8480 журналов в индексе),
// зелёный после.
import './_guard.mjs';
import { describe, it, expect } from 'vitest';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const run = (cwd: string, cmd: string, args: string[]) =>
  spawnSync(cmd, args, { cwd, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });

const git = (cwd: string, ...args: string[]) => {
  const r = run(cwd, 'git', ['-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false', ...args]);
  if (r.status !== 0) throw new Error(`git ${args.join(' ')}: ${r.stderr}`);
  return r.stdout.trim();
};

// Временный репо со скриптами и roles.config.json проекта; коммит с файлом file от роли role.
function checkRolesFor(role: string, file: string) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pipe1-'));
  try {
    git(dir, 'init', '-q', '-b', 'main');
    fs.cpSync(path.join(REPO, 'scripts'), path.join(dir, 'scripts'), { recursive: true });
    fs.writeFileSync(path.join(dir, 'README.md'), 'base\n');
    git(dir, 'add', '-A');
    git(dir, 'commit', '-q', '-m', 'base');
    const base = git(dir, 'rev-parse', 'HEAD');
    fs.writeFileSync(path.join(dir, file), 'export default {};\n');
    git(dir, 'add', '-A');
    git(dir, 'commit', '-q', '-m', `chore: ${file}`, '-m', `Role: ${role}`);
    const res = run(dir, 'node', ['scripts/check_roles.mjs', '--base', base, '--json']);
    const parsed = JSON.parse(res.stdout);
    return { status: res.status, ok: parsed.ok as boolean, violations: parsed.violations as string[] };
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

// true — путь игнорируется правилами .gitignore (без учёта индекса).
const ignored = (rel: string) => {
  const r = run(REPO, 'git', ['check-ignore', '--no-index', '-q', rel]);
  if (r.status !== 0 && r.status !== 1) throw new Error(`git check-ignore ${rel}: ${r.stderr}`);
  return r.status === 0;
};

const RULE_FILES = ['PROJECT_RULES.md', '.agents/rules/test-evidence.md', '.agents/skills/evidence-protocol/SKILL.md'];
const NEW_SENTENCE =
  'Сырые логи `artifacts/test-evidence/runs/RUN-*.log` не коммитятся: они остаются только на диске (`.gitignore`), а в коммит идут `RUN_LOG.md` с хешами и `*_RESULTS.md`.';

describe('PIPE-1: vite.config.* — роль tester', () => {
  it('P1: tester может менять vite.config.ts и vite.config.mts', () => {
    for (const f of ['vite.config.ts', 'vite.config.mts']) {
      const r = checkRolesFor('tester', f);
      expect(r.violations).toEqual([]);
      expect(r.ok).toBe(true);
      expect(r.status).toBe(0);
    }
  });

  it('P2: builder не может менять vite.config.ts — запрет, а не «вне разрешённых путей»', () => {
    const r = checkRolesFor('builder', 'vite.config.ts');
    expect(r.status).toBe(1);
    expect(r.ok).toBe(false);
    expect(r.violations.join('\n')).toMatch(/роль builder не может менять vite\.config\.ts \(запрещено\)/);
  });
});

describe('PIPE-1: журналы прогонов не коммитятся', () => {
  it('P3: .gitignore игнорирует runs/RUN-*.log, но не RUN_LOG.md, *_RESULTS.md и логи фикстур', () => {
    expect(ignored('artifacts/test-evidence/runs/RUN-999999.log')).toBe(true);
    expect(ignored('artifacts/test-evidence/runs/RUN-2244.log')).toBe(true);
    expect(ignored('artifacts/test-evidence/RUN_LOG.md')).toBe(false);
    expect(ignored('artifacts/test-evidence/UNIT_RESULTS.md')).toBe(false);
    expect(ignored('tests/fixtures/pipe1/sample.log')).toBe(false);
  });

  it('P4: в индексе нет ни одного файла из runs/, а RUN_LOG.md и *_RESULTS.md остаются', () => {
    const runs = git(REPO, 'ls-files', '--', 'artifacts/test-evidence/runs');
    expect(runs).toBe('');
    const kept = git(REPO, 'ls-files', '--', 'artifacts/test-evidence/RUN_LOG.md', 'artifacts/test-evidence/UNIT_RESULTS.md', 'artifacts/test-evidence/RUST_RESULTS.md')
      .split('\n').filter(Boolean);
    expect(kept.sort()).toEqual([
      'artifacts/test-evidence/RUN_LOG.md',
      'artifacts/test-evidence/RUST_RESULTS.md',
      'artifacts/test-evidence/UNIT_RESULTS.md',
    ]);
  });

  it('P5: журналы RL1 (RUN-2244, RUN-3661) остались на диске', () => {
    for (const id of ['RUN-2244', 'RUN-3661']) {
      const p = path.join(REPO, 'artifacts', 'test-evidence', 'runs', `${id}.log`);
      expect(fs.existsSync(p)).toBe(true);
      expect(fs.statSync(p).size).toBeGreaterThan(0);
    }
  });

  it('P6: правила не велят добавлять runs/RUN-*.log в коммит; в PROJECT_RULES.md — новое предложение', () => {
    // В командах git add из .agents журналов runs/ больше нет.
    for (const rel of RULE_FILES.slice(1)) {
      const lines = fs.readFileSync(path.join(REPO, rel), 'utf8').split(/\r?\n/);
      const bad = lines.filter((l) => /runs\/RUN-/.test(l) && /git add/.test(l));
      expect({ rel, bad }).toEqual({ rel, bad: [] });
    }
    // В PROJECT_RULES.md старого требования нет, новое — дословно.
    const rules = fs.readFileSync(path.join(REPO, RULE_FILES[0]), 'utf8');
    expect(rules).not.toMatch(/добавляются в каждый docs-коммит/);
    expect(rules).toContain(NEW_SENTENCE);
  });
});
