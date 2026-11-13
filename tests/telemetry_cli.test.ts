// Тесты интеграции телеметрии в консольный аудит (auditCli.ts и scripts/aoi_audit.mjs), шаг 5.2-A.
import './_guard.mjs';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import { parseCliArgs, runAuditCli, USAGE, type CliArgs } from '../src/analysis/auditCli';
import { formatTelemetryMarkdown } from '../src/analysis/telemetryReport';
import type { DecodedStep } from '../src/types/domain';
import type { SessionTelemetry } from '../src/types/telemetry';
import fixture from './fixtures/telemetry/telemetry_rows.json';

const SCRIPT = resolve(process.cwd(), 'scripts/aoi_audit.mjs');
const STEPS_PATH = resolve(process.cwd(), 'tests/fixtures/real_steps_7363ff4a.json');
const REAL_STEPS = JSON.parse(readFileSync(STEPS_PATH, 'utf8')) as DecodedStep[];
const ROOT = 'f:/AI/Antigravity';

const tmp = mkdtempSync(join(tmpdir(), 'aoi-tel-cli-'));
afterAll(() => rmSync(tmp, { recursive: true, force: true }));

const cli = (args: string[]) => {
  const r = spawnSync(process.execPath, [SCRIPT, ...args], {
    encoding: 'utf8',
    timeout: 60_000,
    maxBuffer: 1 << 28,
  });
  return { code: r.status, out: r.stdout, err: r.stderr };
};

const writeTmp = (name: string, text: string) => {
  const p = join(tmp, name);
  writeFileSync(p, text, 'utf8');
  return p;
};

function makeFixtureTelemetry(undecoded: SessionTelemetry['undecoded'] = []): SessionTelemetry {
  const db = fixture.fixture_db_7363ff4a;
  const row = fixture.gen_metadata[6];
  return {
    calls: [
      {
        gen_idx: row.origin.gen_metadata_idx,
        step_indices: [...row.expected.step_indices],
        model: {
          display_name: row.expected.display_name,
          response_model: row.expected.response_model,
          model_enum: row.expected.model_enum,
          label: row.expected.response_model,
        },
        usage: { ...row.expected.usage },
        context: { ...row.expected.context },
        time_to_first_token_ms: row.expected.time_to_first_token_ms,
        streaming_duration_ms: row.expected.streaming_duration_ms,
        retries: row.expected.retries,
        error: row.expected.error,
      },
    ],
    executions: db.executions.map((e) => ({
      exec_idx: e.exec_idx,
      termination_reason: e.termination_reason,
      termination_name: 'EXECUTOR_TERMINATION_REASON_NO_TOOL_CALL',
      generator_invocations: e.generator_invocations,
      last_step_idx: e.last_step_idx,
      execution_error: e.execution_error,
    })),
    models: db.models.map((m) => ({
      label: m.label,
      calls: m.calls,
      usage: { ...db.totals },
    })),
    totals: { ...db.totals },
    calls_with_usage: db.calls_with_usage,
    compactions: [],
    undecoded,
  };
}

function okArgs(argv: string[]): CliArgs {
  const res = parseCliArgs(argv);
  if (res.kind !== 'ok') {
    throw new Error(`Ожидалось ok, получено ${JSON.stringify(res)}`);
  }
  return res.args;
}

describe('CLI телеметрии: разбор аргументов и справка', () => {
  it('C1: --telemetry распознаётся как флаг без значения и указан в USAGE', () => {
    expect(USAGE).toContain('--telemetry');
    const withFlag = okArgs(['s.db', '--telemetry']);
    expect(withFlag.telemetry).toBe(true);

    const withoutFlag = okArgs(['s.db']);
    expect(withoutFlag.telemetry).toBeUndefined();

    const withVal = parseCliArgs(['s.db', '--telemetry=1']);
    expect(withVal.kind).toBe('error');
  });
});

describe('CLI телеметрии: вывод, ошибки и коды выхода', () => {
  it('C2: --telemetry --format md включает раздел телеметрии (unit + aoi_audit.mjs)', () => {
    const telemetry = makeFixtureTelemetry();
    const res = runAuditCli({
      steps: REAL_STEPS,
      sessionId: '7363ff4a',
      args: okArgs(['s.db', '--telemetry']),
      requireFileText: null,
      promptText: null,
      telemetry,
    });
    expect(res.stdout).toContain('## Модели и токены');
    expect(res.stdout).toContain(formatTelemetryMarkdown(telemetry));

    const dtoFile = writeTmp(
      'dto_with_tel.json',
      JSON.stringify({ cascade_id: '7363ff4a', steps: REAL_STEPS, telemetry }),
    );
    const proc = cli(['--steps-json', dtoFile, '--telemetry']);
    expect(proc.code).toBe(2);
    expect(proc.err).toBe('');
    expect(proc.out).toContain('## Модели и токены');
    expect(proc.out).toContain(formatTelemetryMarkdown(telemetry));
  });

  it('C3: --telemetry --format json включает ключ telemetry без изменений', () => {
    const telemetry = makeFixtureTelemetry();
    const res = runAuditCli({
      steps: REAL_STEPS,
      sessionId: '7363ff4a',
      args: okArgs(['s.db', '--telemetry', '--format', 'json']),
      requireFileText: null,
      promptText: null,
      telemetry,
    });
    const parsedUnit = JSON.parse(res.stdout);
    expect(parsedUnit.telemetry).toEqual(telemetry);

    const dtoFile = writeTmp(
      'dto_json_tel.json',
      JSON.stringify({ cascade_id: '7363ff4a', steps: REAL_STEPS, telemetry }),
    );
    const proc = cli(['--steps-json', dtoFile, '--telemetry', '--format', 'json']);
    expect(proc.code).toBe(2);
    const parsedCli = JSON.parse(proc.out);
    expect(parsedCli.telemetry).toEqual(telemetry);
  });

  it('C4: без --telemetry вывод и коды выхода прежние даже при переданной telemetry и undecoded', () => {
    const telemetry = makeFixtureTelemetry([
      { table: 'gen_metadata', idx: 4, reason: 'bad wire type' },
    ]);

    const cleanMd = runAuditCli({
      steps: [],
      sessionId: 'empty',
      args: okArgs(['s.db', '--root', ROOT]),
      requireFileText: null,
      promptText: null,
      telemetry,
    });
    expect(cleanMd.exitCode).toBe(0);
    expect(cleanMd.stdout).not.toContain('## Модели и токены');

    const cleanJson = runAuditCli({
      steps: [],
      sessionId: 'empty',
      args: okArgs(['s.db', '--root', ROOT, '--format', 'json']),
      requireFileText: null,
      promptText: null,
      telemetry,
    });
    expect(cleanJson.exitCode).toBe(0);
    expect(JSON.parse(cleanJson.stdout)).not.toHaveProperty('telemetry');

    const dtoFile = writeTmp(
      'dto_no_flag.json',
      JSON.stringify({ cascade_id: 'empty', steps: [], telemetry }),
    );
    const proc = cli(['--steps-json', dtoFile, '--root', ROOT, '--format', 'json']);
    expect(proc.code).toBe(0);
    expect(JSON.parse(proc.out)).not.toHaveProperty('telemetry');
  });

  it('C5: --telemetry без данных телеметрии возвращает код 66 и сообщение со словом «телеметр»', () => {
    const unitMissing = runAuditCli({
      steps: REAL_STEPS,
      sessionId: 'sid',
      args: okArgs(['s.db', '--telemetry']),
      requireFileText: null,
      promptText: null,
      telemetry: null,
    });
    expect(unitMissing.exitCode).toBe(66);
    expect(unitMissing.stdout).toBe('');
    expect(unitMissing.stderr).toMatch(/телеметр/i);

    // Массив шагов без объекта telemetry
    const procArr = cli(['--steps-json', STEPS_PATH, '--telemetry']);
    expect(procArr.code).toBe(66);
    expect(procArr.out).toBe('');
    expect(procArr.err).toMatch(/телеметр/i);

    // Объект без поля telemetry
    const noTelObj = writeTmp(
      'dto_without_tel.json',
      JSON.stringify({ cascade_id: 'sid', steps: REAL_STEPS }),
    );
    const procObj = cli(['--steps-json', noTelObj, '--telemetry']);
    expect(procObj.code).toBe(66);
    expect(procObj.out).toBe('');
    expect(procObj.err).toMatch(/телеметр/i);
  });

  it('C6: --telemetry при непустом undecoded поднимает код выхода не ниже 1', () => {
    const telemetry = makeFixtureTelemetry([
      { table: 'gen_metadata', idx: 1, reason: 'NULL data' },
    ]);

    const unitRes = runAuditCli({
      steps: [],
      sessionId: 'empty',
      args: okArgs(['s.db', '--root', ROOT, '--telemetry']),
      requireFileText: null,
      promptText: null,
      telemetry,
    });
    expect(unitRes.exitCode).toBeGreaterThanOrEqual(1);
    expect(unitRes.stdout).toContain('Не разобрано строк телеметрии: 1');

    const dtoFile = writeTmp(
      'dto_undecoded.json',
      JSON.stringify({ cascade_id: 'empty', steps: [], telemetry }),
    );
    const proc = cli(['--steps-json', dtoFile, '--root', ROOT, '--telemetry']);
    expect(proc.code).toBeGreaterThanOrEqual(1);
    expect(proc.out).toContain('Не разобрано строк телеметрии: 1');
  });

  it('C7: текст ошибки разбора при исключении в runAuditCli зависит от --repo (п.2.4 ТЗ)', () => {
    const badSteps = writeTmp('bad_null_step.json', '[null]');

    const withoutRepo = cli(['--steps-json', badSteps, '--root', ROOT]);
    expect(withoutRepo.code).toBe(66);
    expect(withoutRepo.err).toContain('Ошибка разбора шагов сессии:');
    expect(withoutRepo.err).not.toContain('Ошибка при сверке с репозиторием:');

    const withRepo = cli(['--steps-json', badSteps, '--root', process.cwd(), '--repo']);
    expect(withRepo.code).toBe(66);
    expect(withRepo.err).toContain('Ошибка при сверке с репозиторием:');
  });
});
