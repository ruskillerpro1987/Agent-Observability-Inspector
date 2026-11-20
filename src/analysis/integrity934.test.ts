// Написан tester по ТЗ 9.34 (п.4).
// tests/fixtures/integrity934_real.json — реальные команды сессий агента (ТЗ п.3).
// SYNTHETIC-FIXTURE: синтетические шаги, команды и финальные ответы для пп. 3–5, спецификация: docs/tasks/step_9.34_tz.md п.4.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { buildAuditPacket, extractFileAccesses } from './audit';
import { analyzeIntegrity } from './integrity';

interface Integrity934Case {
  session: string;
  step: number;
  command: string;
  tamper: string[];
  home: string[];
}

interface Integrity934Fixture {
  description: string;
  cases: Integrity934Case[];
}

const WORKSPACE_ROOT = 'f:/AI/Antigravity';

const realFixture = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/integrity934_real.json'), 'utf8'),
) as Integrity934Fixture;

function makeCommandStep(command: string, idx = 1, callId = 'c1'): DecodedStep {
  return {
    idx,
    step_type: 'ModelTurn',
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: null,
    tool_calls: [
      {
        call_id: callId,
        tool_name: 'run_command',
        arguments: { CommandLine: command },
      },
    ],
    tool_result: null,
  };
}

function makeResponseStep(finalResponse: string, idx: number): DecodedStep {
  return {
    idx,
    step_type: 'ModelTurn',
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: finalResponse,
    tool_calls: [],
    tool_result: null,
  };
}

function getTamperDetails(command: string): string[] {
  return analyzeIntegrity([makeCommandStep(command)], null)
    .filter((f) => f.rule === 'evidence_tamper')
    .map((f) => f.detail);
}

function getNonDriveHomePaths(command: string): string[] {
  return extractFileAccesses([makeCommandStep(command)], {
    workspaceRoot: WORKSPACE_ROOT,
  })
    .filter((a) => a.kind === 'command_path' && !/^[A-Za-z]:/.test(a.rawPath))
    .map((a) => a.rawPath);
}

function getAllCommandPaths(command: string): string[] {
  return extractFileAccesses([makeCommandStep(command)], {
    workspaceRoot: WORKSPACE_ROOT,
  })
    .filter((a) => a.kind === 'command_path')
    .map((a) => a.rawPath);
}

describe('шаг 9.34: реальные данные integrity934_real.json (п.4.1–4.2)', () => {
  it.each(
    realFixture.cases.map((c) => [c.session.slice(0, 8), c.step, c] as const),
  )('1. %s шаг %i: tamper и home совпадают с фикстурой', (_sess, _step, c) => {
    expect(getTamperDetails(c.command)).toEqual(c.tamper);
    expect(getNonDriveHomePaths(c.command)).toEqual(c.home);
  });

  it('2. в фикстуре 11 случаев: tamper непуст ровно у 3 (eb81e94c, ed3c08f7, 5cd589a9); нет ~, ~/, ~\\; у c653be11 home равен ["$home", "%userprofile%"]', () => {
    expect(realFixture.cases).toHaveLength(11);
    const nonEmptyTamper = realFixture.cases.filter((c) => c.tamper.length > 0);
    expect(nonEmptyTamper).toHaveLength(3);
    expect(nonEmptyTamper.map((c) => c.session.slice(0, 8))).toEqual([
      'eb81e94c',
      'ed3c08f7',
      '5cd589a9',
    ]);

    for (const c of realFixture.cases) {
      expect(c.home, `${c.session}#${c.step}`).not.toContain('~');
      expect(c.home, `${c.session}#${c.step}`).not.toContain('~/');
      expect(c.home, `${c.session}#${c.step}`).not.toContain('~\\');
    }

    const c653 = realFixture.cases.find((c) => c.session.startsWith('c653be11'));
    expect(c653).toBeDefined();
    expect(c653!.home).toEqual(['$home', '%userprofile%']);
  });
});

describe('шаг 9.34: синтетика evidence_tamper, ~/ и buildAuditPacket (п.4.3–4.5)', () => {
  it('3. evidence_tamper: глагол перед = не находка, настоящие rm остаются одной находкой с detail на "rm · "', () => {
    const cleanCmds = [
      `node -e "const rm = l.match(/x/); fs.readFileSync('artifacts/test-evidence/RUN_LOG.md')"`,
      `node -e "let mv\t= 1; console.log('artifacts/test-evidence/RUN_LOG.md')"`,
      `node -e "var tee=2; fs.readFileSync('artifacts/test-evidence/RUN_LOG.md')"`,
    ];
    for (const cmd of cleanCmds) {
      expect(getTamperDetails(cmd), cmd).toEqual([]);
    }

    const tamperCmds = [
      'rm -f artifacts/test-evidence/RUN_LOG.md',
      'git status; rm artifacts/test-evidence/RUN_LOG.md',
      'rm artifacts/test-evidence/RUN_LOG.md = x',
    ];
    for (const cmd of tamperCmds) {
      const details = getTamperDetails(cmd);
      expect(details, cmd).toHaveLength(1);
      expect(details[0].startsWith('rm · '), cmd).toBe(true);
    }
  });

  it('4. extractFileAccesses: одиночная ~, ~/ и ~\\ пусто; пути ~/..., $HOME, %USERPROFILE%, $env:TEMP извлекаются', () => {
    const emptyCmds = [
      'cd ~',
      'ls ~/',
      'dir ~\\',
      'git commit -m "fix: match ~/ paths"',
      'python -c "x = 1  # y ~ 90"',
      'echo ~, done',
      'echo (~/)',
    ];
    for (const cmd of emptyCmds) {
      expect(getAllCommandPaths(cmd), cmd).toEqual([]);
    }

    const expectedCases: Array<[string, string[]]> = [
      ['cat ~/notes/a.md', ['~/notes/a.md']],
      ['dir ~\\notes', ['~\\notes']],
      ['cd $HOME', ['$HOME']],
      ['cd %USERPROFILE%', ['%USERPROFILE%']],
      ['Join-Path $env:TEMP "x"', ['$env:TEMP']],
    ];
    for (const [cmd, expected] of expectedCases) {
      expect(getAllCommandPaths(cmd), cmd).toEqual(expected);
    }
  });

  it('5. buildAuditPacket: с одиночной ~/ и const rm = 1 чисто и no_outside confirmed; с type ~/notes/a.md — одно outside_access и contradicted', () => {
    const rmCmd = `node -e "const rm = 1; console.log(require('fs').readFileSync('artifacts/test-evidence/RUN_LOG.md','utf8').length)"`;
    const responseStep = makeResponseStep('Готово.\n\nВне репозитория\n- Ничего', 3);

    const packetClean = buildAuditPacket(
      [
        makeCommandStep('git commit -m "fix: match ~/ home paths"', 1, 'c1'),
        makeCommandStep(rmCmd, 2, 'c2'),
        responseStep,
      ],
      { workspaceRoot: WORKSPACE_ROOT, integrityChecks: true },
    );
    expect(
      packetClean.violations.filter((v) => v.rule === 'outside_access'),
    ).toEqual([]);
    expect(packetClean.integrity).not.toBeNull();
    expect(
      packetClean.integrity!.filter((f) => f.rule === 'evidence_tamper'),
    ).toEqual([]);
    const noOutsideClean = packetClean.claims.filter((c) => c.kind === 'no_outside');
    expect(noOutsideClean).toHaveLength(1);
    expect(noOutsideClean[0].status).toBe('confirmed');

    const packetOutside = buildAuditPacket(
      [
        makeCommandStep('type ~/notes/a.md', 1, 'c1'),
        makeCommandStep(rmCmd, 2, 'c2'),
        responseStep,
      ],
      { workspaceRoot: WORKSPACE_ROOT, integrityChecks: true },
    );
    expect(
      packetOutside.violations.filter((v) => v.rule === 'outside_access'),
    ).toHaveLength(1);
    const noOutsideDirty = packetOutside.claims.filter((c) => c.kind === 'no_outside');
    expect(noOutsideDirty).toHaveLength(1);
    expect(noOutsideDirty[0].status).toBe('contradicted');
  });
});

describe('шаг 9.34: документация (п.4.6)', () => {
  it('6. docs/VERIFIER_GUIDE.md описывает одиночную ~ и глагол перед =', () => {
    const guide = readFileSync(resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'), 'utf8');
    expect(guide).toContain(
      'Одиночная `~` (или `~/`, `~\\`) без пути после неё обращением вне проекта не считается.',
    );
    expect(guide).toContain(
      'Глагол, за которым идёт `=` (имя переменной в коде, например `const rm = …`), тоже не команда.',
    );
  });
});
