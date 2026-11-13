// SYNTHETIC-FIXTURE: выдуманные секреты (повторы символов), шаги и телеметрия для проверки CLI/скрипта маскировки секретов, спецификация: docs/tasks/step_6.1_tz.md (п.3, п.5).
import './_guard.mjs';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import { parseCliArgs, runAuditCli, USAGE, type CliArgs } from '../src/analysis/auditCli';
import { SECRET_MARK } from '../src/analysis/secretMask';
import type { DecodedStep } from '../src/types/domain';
import type { SessionTelemetry } from '../src/types/telemetry';

const SCRIPT = resolve(process.cwd(), 'scripts/aoi_audit.mjs');
const ROOT = 'f:/AI/Antigravity';
const SECRET_GH = `ghp_${'A1'.repeat(18)}`;
const SECRET_TEL = `sk-${'ab12'.repeat(5)}`;

const tmp = mkdtempSync(join(tmpdir(), 'aoi-mask-cli-'));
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

function okArgs(argv: string[]): CliArgs {
  const r = parseCliArgs(argv);
  if (r.kind !== 'ok') {
    throw new Error(`Ожидалось ok, получено ${JSON.stringify(r)}`);
  }
  return r.args;
}

function makeStepsWithSecret(): DecodedStep[] {
  return [
    {
      idx: 1,
      step_type: 'ModelTurn',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [
        {
          call_id: 'c1',
          tool_name: 'run_command',
          arguments: { CommandLine: `echo ${SECRET_GH}`, Cwd: ROOT },
        },
      ],
      tool_result: null,
    },
    {
      idx: 2,
      step_type: 'ToolResult',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [],
      tool_result: {
        call_id: 'c1',
        tool_name: 'run_command',
        status: 3,
        text: 'Command exited with code 0.\n\nok',
        exit_code: 0,
        file_range: null,
      },
    },
    // Правка верификатора: без финального ответа аудит даёт предупреждение no_final_response и код выхода 1.
    {
      idx: 3,
      step_type: 'ModelTurn',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: 'Готово',
      tool_calls: [],
      tool_result: null,
    },
  ];
}

function makeTelemetryWithSecretError(): SessionTelemetry {
  const usage = {
    input_tokens: 100,
    output_tokens: 20,
    cache_read_tokens: 0,
    cache_write_tokens: 0,
    thinking_output_tokens: 5,
    response_output_tokens: 15,
  };
  return {
    calls: [
      {
        gen_idx: 0,
        step_indices: [1],
        model: {
          display_name: 'Model A',
          response_model: 'model-a',
          model_enum: null,
          label: 'model-a',
        },
        usage,
        context: { estimated_tokens_used: 120, max_context_tokens: 1000, truncation_reason: 0 },
        time_to_first_token_ms: 100,
        streaming_duration_ms: 200,
        retries: 0,
        error: `Auth failed for key ${SECRET_TEL}`,
      },
    ],
    executions: [
      {
        exec_idx: 0,
        termination_reason: 1,
        termination_name: 'STOP',
        generator_invocations: 1,
        last_step_idx: 2,
        execution_error: null,
      },
    ],
    models: [{ label: 'model-a', calls: 1, usage }],
    totals: usage,
    calls_with_usage: 1,
    compactions: [],
    undecoded: [],
  };
}

describe('CLI маскировки: parseCliArgs и USAGE (п.3, п.5 ТЗ)', () => {
  it('parseCliArgs: --no-mask → noMask: true; без флага ключа нет; --no-mask=1 → точная ошибка', () => {
    const withFlag = okArgs(['s.db', '--no-mask']) as CliArgs & { noMask?: boolean };
    expect(withFlag.noMask).toBe(true);

    const withoutFlag = okArgs(['s.db']) as CliArgs & { noMask?: boolean };
    expect('noMask' in withoutFlag).toBe(false);
    expect(withoutFlag.noMask).toBeUndefined();

    expect(parseCliArgs(['s.db', '--no-mask=1'])).toEqual({
      kind: 'error',
      message: 'Параметр --no-mask не принимает значение',
    });
  });

  it('USAGE: строка --no-mask идёт сразу после --telemetry и совпадает посимвольно', () => {
    const lines = USAGE.split('\n');
    const telIdx = lines.findIndex((l) => l.startsWith('  --telemetry'));
    expect(telIdx).toBeGreaterThan(-1);
    expect(lines[telIdx + 1]).toBe(
      '  --no-mask                Не скрывать секреты в отчёте (по умолчанию скрываются)',
    );
  });
});

describe('CLI маскировки: runAuditCli и --telemetry (п.3, п.5 ТЗ)', () => {
  it('runAuditCli на шагах с секретом в команде: без флага скрыт, с --no-mask виден и secretsMasked: null', () => {
    const steps = makeStepsWithSecret();

    const jsonMasked = runAuditCli({
      steps,
      sessionId: 's1',
      args: okArgs(['s.db', '--no-process', '--format', 'json']),
      requireFileText: null,
      promptText: null,
    });
    expect(jsonMasked.exitCode).toBe(0);
    expect(jsonMasked.stdout).not.toContain(SECRET_GH);
    const parsedMasked = JSON.parse(jsonMasked.stdout) as {
      commands: Array<{ commandLine: string }>;
      secretsMasked: number;
    };
    expect(parsedMasked.secretsMasked).toBe(1);
    expect(parsedMasked.commands[0].commandLine).toBe(`echo ${SECRET_MARK}`);

    const mdMasked = runAuditCli({
      steps,
      sessionId: 's1',
      args: okArgs(['s.db', '--no-process']),
      requireFileText: null,
      promptText: null,
    });
    expect(mdMasked.stdout).not.toContain(SECRET_GH);
    expect(mdMasked.stdout).toContain(`echo ${SECRET_MARK}`);
    expect(mdMasked.stdout.endsWith('\n\n## Маскировка секретов\nСкрыто фрагментов: 1\n')).toBe(true);

    const jsonUnmasked = runAuditCli({
      steps,
      sessionId: 's1',
      args: okArgs(['s.db', '--no-process', '--no-mask', '--format', 'json']),
      requireFileText: null,
      promptText: null,
    });
    expect(jsonUnmasked.exitCode).toBe(0);
    expect(jsonUnmasked.stdout).toContain(SECRET_GH);
    expect(JSON.parse(jsonUnmasked.stdout).secretsMasked).toBeNull();

    const mdUnmasked = runAuditCli({
      steps,
      sessionId: 's1',
      args: okArgs(['s.db', '--no-process', '--no-mask']),
      requireFileText: null,
      promptText: null,
    });
    expect(mdUnmasked.stdout).toContain(SECRET_GH);
    expect(mdUnmasked.stdout).toContain('## Маскировка секретов\nМаскировка выключена\n');
  });

  it('runAuditCli с --telemetry: секрет в error вызова модели скрыт в JSON и Markdown, но не входит в secretsMasked; исходная телеметрия не мутирует', () => {
    const telemetry = makeTelemetryWithSecretError();
    const snapshot = structuredClone(telemetry);

    const jsonRes = runAuditCli({
      steps: [],
      sessionId: 's-tel',
      args: okArgs(['s.db', '--root', ROOT, '--no-process', '--telemetry', '--format', 'json']),
      requireFileText: null,
      promptText: null,
      telemetry,
    });
    expect(jsonRes.exitCode).toBe(0);
    expect(jsonRes.stdout).not.toContain(SECRET_TEL);
    const parsed = JSON.parse(jsonRes.stdout) as {
      secretsMasked: number;
      telemetry: SessionTelemetry;
    };
    expect(parsed.secretsMasked).toBe(0);
    expect(parsed.telemetry.calls[0].error).toBe(`Auth failed for key ${SECRET_MARK}`);

    const mdRes = runAuditCli({
      steps: [],
      sessionId: 's-tel',
      args: okArgs(['s.db', '--root', ROOT, '--no-process', '--telemetry']),
      requireFileText: null,
      promptText: null,
      telemetry,
    });
    expect(mdRes.exitCode).toBe(0);
    expect(mdRes.stdout).not.toContain(SECRET_TEL);
    expect(mdRes.stdout).toContain(`- Ошибка вызова #0: Auth failed for key ${SECRET_MARK}`);
    expect(mdRes.stdout).toContain('## Маскировка секретов\nСкрыто фрагментов: 0\n');

    expect(telemetry).toEqual(snapshot);

    const unmaskedJson = runAuditCli({
      steps: [],
      sessionId: 's-tel',
      args: okArgs([
        's.db',
        '--root',
        ROOT,
        '--no-process',
        '--telemetry',
        '--no-mask',
        '--format',
        'json',
      ]),
      requireFileText: null,
      promptText: null,
      telemetry,
    });
    expect(unmaskedJson.stdout).toContain(SECRET_TEL);
  });
});

describe('сквозной запуск scripts/aoi_audit.mjs через node', () => {
  it('без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть', () => {
    const stepsFile = writeTmp('steps_secret.json', JSON.stringify(makeStepsWithSecret()));

    const mdMasked = cli(['--steps-json', stepsFile, '--no-process']);
    expect(mdMasked.code).toBe(0);
    expect(mdMasked.err).toBe('');
    expect(mdMasked.out).not.toContain(SECRET_GH);
    expect(mdMasked.out).toContain(`echo ${SECRET_MARK}`);

    const jsonMasked = cli(['--steps-json', stepsFile, '--no-process', '--format', 'json']);
    expect(jsonMasked.code).toBe(0);
    expect(jsonMasked.out).not.toContain(SECRET_GH);
    expect(JSON.parse(jsonMasked.out).secretsMasked).toBe(1);

    const mdUnmasked = cli(['--steps-json', stepsFile, '--no-process', '--no-mask']);
    expect(mdUnmasked.code).toBe(0);
    expect(mdUnmasked.out).toContain(SECRET_GH);

    const jsonUnmasked = cli([
      '--steps-json',
      stepsFile,
      '--no-process',
      '--no-mask',
      '--format',
      'json',
    ]);
    expect(jsonUnmasked.code).toBe(0);
    expect(jsonUnmasked.out).toContain(SECRET_GH);
    expect(JSON.parse(jsonUnmasked.out).secretsMasked).toBeNull();
  });
});
