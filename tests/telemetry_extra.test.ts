// Доп. тесты верификатора к шагу 5.2-A (телеметрия). Написаны верификатором; агент не имеет права их менять.
// X1: каждое итоговое число токенов (в том числе запись в кэш, в настоящих базах всегда 0) попадает в отчёт.
// X2: путь через .db: aoi_audit.mjs берёт telemetry из вывода aoi_dump. Вместо собранного aoi_dump —
//     node (AOI_DUMP_BIN = process.execPath) и «.db»-файл, который сам является скриптом и печатает JSON.
import './_guard.mjs';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import { formatTelemetryMarkdown } from '../src/analysis/telemetryReport';
import type { DecodedStep } from '../src/types/domain';
import type { SessionTelemetry } from '../src/types/telemetry';

const SCRIPT = resolve(process.cwd(), 'scripts/aoi_audit.mjs');
const REAL_STEPS = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/real_steps_7363ff4a.json'), 'utf8'),
) as DecodedStep[];

const tmp = mkdtempSync(join(tmpdir(), 'aoi-tel-extra-'));
afterAll(() => rmSync(tmp, { recursive: true, force: true }));

// SYNTHETIC-FIXTURE: уникальные числа, чтобы совпадение с другими местами отчёта было невозможно; спецификация: ТЗ п.2.2.
function telemetry(): SessionTelemetry {
  const usage = {
    input_tokens: 1111111,
    output_tokens: 4444444,
    cache_read_tokens: 2222222,
    cache_write_tokens: 3333333,
    thinking_output_tokens: 5555555,
    response_output_tokens: 6666666,
  };
  return {
    calls: [
      {
        gen_idx: 0,
        step_indices: [1],
        model: { display_name: null, response_model: 'model-x', model_enum: 1, label: 'model-x' },
        usage,
        context: { estimated_tokens_used: 7777777, max_context_tokens: 8888888, truncation_reason: 0 },
        time_to_first_token_ms: 1,
        streaming_duration_ms: 1,
        retries: 0,
        error: null,
      },
    ],
    executions: [],
    models: [{ label: 'model-x', calls: 1, usage }],
    totals: usage,
    calls_with_usage: 1,
    compactions: [],
    undecoded: [],
  };
}

describe('Доп. тесты верификатора: телеметрия 5.2-A', () => {
  it('X1: все шесть итоговых чисел токенов есть в отчёте', () => {
    const md = formatTelemetryMarkdown(telemetry());
    for (const n of ['1111111', '2222222', '3333333', '4444444', '5555555', '6666666', '7777777', '8888888']) {
      expect(md).toContain(n);
    }
  });

  it('X2: файл .db → aoi_dump → telemetry попадает в отчёт md и json', () => {
    const tel = telemetry();
    const dtoPath = join(tmp, 'dto.json');
    writeFileSync(dtoPath, JSON.stringify({ cascade_id: 'x', steps: REAL_STEPS, telemetry: tel }), 'utf8');
    const fakeDb = join(tmp, 'session.db');
    writeFileSync(
      fakeDb,
      `process.stdout.write(require('fs').readFileSync(${JSON.stringify(dtoPath)}, 'utf8'));\n`,
      'utf8',
    );
    const env = { ...process.env, AOI_DUMP_BIN: process.execPath };
    const run = (args: string[]) =>
      spawnSync(process.execPath, [SCRIPT, fakeDb, ...args], { encoding: 'utf8', env, timeout: 60_000, maxBuffer: 1 << 28 });

    const json = run(['--telemetry', '--format', 'json']);
    expect(json.stderr).toBe('');
    expect(JSON.parse(json.stdout).telemetry).toEqual(tel);

    const md = run(['--telemetry']);
    expect(md.stdout).toContain(formatTelemetryMarkdown(tel));

    const plain = run(['--format', 'json']);
    expect(JSON.parse(plain.stdout)).not.toHaveProperty('telemetry');
  });
});
