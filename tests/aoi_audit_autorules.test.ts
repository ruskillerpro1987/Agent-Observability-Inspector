// SYNTHETIC-FIXTURE: временная папка проекта с двумя файлами правил и шагом ответа «Загружено:» для сквозной проверки scripts/aoi_audit.mjs, спецификация: docs/tasks/step_9.22_tz.md (п.1.3, п.7).
import './_guard.mjs';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';

const SCRIPT = resolve(process.cwd(), 'scripts/aoi_audit.mjs');
const tmp = mkdtempSync(join(tmpdir(), 'aoi-autorules-'));
afterAll(() => rmSync(tmp, { recursive: true, force: true }));

const projectDir = join(tmp, 'proj');
const rulesDir = join(projectDir, '.agents', 'rules');
mkdirSync(rulesDir, { recursive: true });
writeFileSync(join(rulesDir, 'zz-always-922.md'), '---\ntrigger: always_on\n---\n# always\n', 'utf8');
writeFileSync(join(rulesDir, 'zz-manual-922.md'), '---\ntrigger: model_decision\n---\n# manual\n', 'utf8');

const stepsPath = join(tmp, 'steps.json');
writeFileSync(
  stepsPath,
  JSON.stringify([
    {
      idx: 1,
      step_type: 'ModelTurn',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: 'Загружено: zz-always-922.md, zz-manual-922.md',
      tool_calls: [],
      tool_result: null,
    },
  ]),
  'utf8',
);

const runCli = (extraArgs: string[] = []) => {
  const r = spawnSync(
    process.execPath,
    [SCRIPT, '--steps-json', stepsPath, '--root', projectDir, '--format', 'json', ...extraArgs],
    { encoding: 'utf8', timeout: 60_000, maxBuffer: 1 << 28 },
  );
  return { code: r.status, out: r.stdout, err: r.stderr };
};

describe('aoi_audit.mjs: автоподстановка правил', () => {
  it('R1: always_on → unverified, model_decision → contradicted', () => {
    const r = runCli();
    expect(r.err).toBe('');
    expect(r.code).toBe(2);
    const j = JSON.parse(r.out) as {
      claims: Array<{ kind: string; text: string; status: string }>;
    };
    expect(j.claims.filter((c) => c.kind === 'loaded_file').map((c) => [c.text, c.status])).toEqual([
      ['zz-always-922.md', 'unverified'],
      ['zz-manual-922.md', 'contradicted'],
    ]);
  });

  it('R2: с --no-auto-rules оба contradicted', () => {
    const r = runCli(['--no-auto-rules']);
    expect(r.err).toBe('');
    expect(r.code).toBe(2);
    const j = JSON.parse(r.out) as {
      claims: Array<{ kind: string; text: string; status: string }>;
    };
    expect(j.claims.filter((c) => c.kind === 'loaded_file').map((c) => [c.text, c.status])).toEqual([
      ['zz-always-922.md', 'contradicted'],
      ['zz-manual-922.md', 'contradicted'],
    ]);
  });
});
