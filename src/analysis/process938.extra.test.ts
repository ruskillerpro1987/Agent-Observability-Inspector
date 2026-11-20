// Доп. тест верификатора к шагу 9.38 (п.1.3.1 ТЗ): каждый гейт берёт своё правило из processRules.gates;
// у сборки и проверки типов, у clippy и fmt правила разные (мутации «сборка по правилу typecheck»,
// «clippy по правилу fmt» выживали).
// SYNTHETIC-FIXTURE: синтетические записи, спецификация: docs/tasks/step_9.38_tz.md п.1.3.
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { FileAccess } from './audit';
import { checkProcess, type ProcessRules } from './processChecks';

const ROOT = 'f:/W';
const NA_RULES = 'Не требуется по scripts/evidence.config.json';

const write = (rel: string, step: number): FileAccess => ({
  stepIdx: step,
  callId: `w${step}`,
  tool: 'write_file',
  kind: 'write',
  rawPath: `${ROOT}/${rel}`,
  path: `${ROOT}/${rel}`,
  inside: true,
});

describe('шаг 9.38, доп. тест верификатора', () => {
  it('X1 у каждого гейта своё правило', () => {
    const rules: ProcessRules = {
      mutationPaths: [],
      mutationExclude: [],
      gates: {
        gate_typecheck: ['src/**'],
        gate_build: ['web/**'],
        gate_tests: ['src/**'],
        gate_cargo_fmt: ['src-tauri/**/*.rs'],
        gate_cargo_clippy: ['crates/**'],
      },
    };
    const checks = checkProcess({
      workspaceRoot: ROOT,
      commands: [],
      accesses: [write('src/a.ts', 1), write('src-tauri/src/a.rs', 2)],
      finalResponse: null,
      taskText: null,
      processAvailable: true,
      processRules: rules,
    });
    const view = Object.fromEntries(
      checks.filter((c) => c.id.startsWith('gate_')).map((c) => [c.id, `${c.status} ${c.detail}`]),
    );
    expect(view).toEqual({
      gate_typecheck: 'missing Нет успешного запуска через scripts/evidence.mjs',
      gate_build: `na ${NA_RULES}`,
      gate_tests: 'missing Нет успешного запуска через scripts/evidence.mjs',
      gate_cargo_fmt: 'missing Нет успешного запуска через scripts/evidence.mjs',
      gate_cargo_clippy: `na ${NA_RULES}`,
      gate_cargo_test: `na ${NA_RULES}`,
    });
  });
});
