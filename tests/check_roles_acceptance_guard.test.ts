import './_guard.mjs';
// Проверка п.1.2 ТЗ: при require_marker_in: ["scripts/**"] маркер CONTRACT-STUB
// в самих скриптах приёмки (check_roles.mjs, verify_task.mjs) не считается нарушением,
// а в продуктовых скриптах (scripts/repo_reader.mjs) — считается.
import { describe, it, expect } from 'vitest';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const run = (cwd: string, cmd: string, args: string[]) =>
  spawnSync(cmd, args, { cwd, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });

const git = (cwd: string, ...args: string[]) => {
  const r = run(cwd, 'git', ['-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false', ...args]);
  if (r.status !== 0) throw new Error(`git ${args.join(' ')}: ${r.stderr}`);
  return r.stdout.trim();
};

function setupRepoWithScriptsMarker() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cr-guard-'));
  git(dir, 'init', '-q', '-b', 'main');
  fs.cpSync(path.join(REPO, 'scripts'), path.join(dir, 'scripts'), { recursive: true });
  const rolesPath = path.join(dir, 'scripts', 'roles.config.json');
  const rolesCfg = JSON.parse(fs.readFileSync(rolesPath, 'utf8'));
  rolesCfg.roles.orchestrator.allow.push('scripts/**');
  rolesCfg.roles.orchestrator.require_marker_in = ['src/**', 'scripts/**'];
  fs.writeFileSync(rolesPath, JSON.stringify(rolesCfg, null, 2));
  fs.writeFileSync(path.join(dir, 'README.md'), 'base\n');
  git(dir, 'add', '-A');
  git(dir, 'commit', '-q', '-m', 'base');
  const base = git(dir, 'rev-parse', 'HEAD');
  return { dir, base };
}

describe('check_roles: исключение скриптов приёмки при require_marker_in: scripts/**', () => {
  it('не считает CONTRACT-STUB в check_roles.mjs и verify_task.mjs нарушением на HEAD', () => {
    const { dir, base } = setupRepoWithScriptsMarker();
    try {
      fs.mkdirSync(path.join(dir, 'src'), { recursive: true });
      fs.writeFileSync(path.join(dir, 'src', 'a.ts'), 'export const a = 1;\n');
      git(dir, 'add', '-A');
      git(dir, 'commit', '-q', '-m', 'feat: a', '-m', 'Role: builder');

      const res = run(dir, 'node', ['scripts/check_roles.mjs', '--base', base, '--json']);
      expect(res.status).toBe(0);
      const parsed = JSON.parse(res.stdout);
      expect(parsed.ok).toBe(true);
      expect(parsed.violations).toEqual([]);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  it('ловит оставленный CONTRACT-STUB в продуктовом скрипте при том же require_marker_in', () => {
    const { dir, base } = setupRepoWithScriptsMarker();
    try {
      fs.writeFileSync(path.join(dir, 'scripts', 'repo_reader.mjs'), '// CONTRACT-STUB\nexport const x = 0;\n');
      git(dir, 'add', '-A');
      git(dir, 'commit', '-q', '-m', 'stub: reader', '-m', 'Role: orchestrator');

      const res = run(dir, 'node', ['scripts/check_roles.mjs', '--base', base, '--json']);
      expect(res.status).toBe(1);
      const parsed = JSON.parse(res.stdout);
      expect(parsed.ok).toBe(false);
      expect(parsed.violations.join('\n')).toMatch(/осталась заготовка CONTRACT-STUB: scripts\/repo_reader\.mjs/);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
});
