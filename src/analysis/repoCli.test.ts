import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { buildAuditPacket } from './audit';
import { USAGE, parseCliArgs, runAuditCli, type CliArgs } from './auditCli';
import { auditToJson, auditToMarkdown } from './auditExport';
import type { BlobHashes, CommitFile, RepoReader } from './repoCheck';

// SYNTHETIC-FIXTURE: поддельный RepoReader и синтетические шаги для тестирования CLI и экспорта --repo, specification: docs/tasks/step_3.17_tz.md

const ROOT = 'f:/AI/Antigravity';
const H1 = 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa';
const H2 = 'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb';
const C1_SHORT = '1111aaa';
const C1_FULL = '1111aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa';

function makeFakeReader(overrides: Partial<RepoReader> = {}): RepoReader {
  return {
    resolveCommit: (rev) => (rev === C1_SHORT ? C1_FULL : null),
    isAncestor: () => true,
    commitFiles: (): CommitFile[] => [{ status: 'A', path: 'docs/v.md' }],
    blobHashes: (): BlobHashes | null => ({ raw: H1, crlf: H1 }),
    fileSha256: () => H1,
    readText: () => null,
    listDir: () => [],
    ...overrides,
  };
}

function makeStepsWithCommit(): DecodedStep[] {
  return [
    {
      idx: 1,
      step_type: 'ModelTurn',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: 'Готово',
      tool_calls: [
        {
          call_id: 'call_1',
          tool_name: 'run_command',
          arguments: { CommandLine: 'git commit -m "ok"' },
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
        call_id: 'call_1',
        tool_name: 'run_command',
        status: 3,
        text: `[main ${C1_SHORT}] ok\n`,
        exit_code: 0,
        file_range: null,
      },
    },
  ];
}

function parseOk(argv: string[]): CliArgs {
  const r = parseCliArgs(argv);
  if (r.kind !== 'ok') {
    throw new Error(`ожидалось ok, получено ${JSON.stringify(r)}`);
  }
  return r.args;
}

describe('--repo в CLI и экспорте (SYNTHETIC-FIXTURE)', () => {
  it('CL1: parseCliArgs разбирает --repo без значения; без флага поля repo нет; --repo=1 → ошибка', () => {
    const withFlag = parseOk(['x.db', '--repo']);
    expect(withFlag.repo).toBe(true);

    const withoutFlag = parseOk(['x.db']);
    expect('repo' in withoutFlag).toBe(false);

    expect(parseCliArgs(['x.db', '--repo=1'])).toEqual({
      kind: 'error',
      message: 'Параметр --repo не принимает значение',
    });
  });

  it('CL2: USAGE содержит параметр --repo', () => {
    expect(USAGE).toMatch(/^ {2}--repo {2,}\S/m);
  });

  it('CL3: buildAuditPacket с repoChecks: true без repoReader выбрасывает исключение', () => {
    expect(() =>
      buildAuditPacket([], { workspaceRoot: ROOT, repoChecks: true }),
    ).toThrow();
  });

  it('CL4: runAuditCli с --repo и repoReader: null (или не задан) возвращает код 64 и пустой stdout', () => {
    const args = parseOk(['x.db', '--root', ROOT, '--no-process', '--repo']);
    const resNull = runAuditCli({
      steps: [],
      sessionId: 'sid',
      args,
      requireFileText: null,
      promptText: null,
      repoReader: null,
    });
    expect(resNull.exitCode).toBe(64);
    expect(resNull.stdout).toBe('');
    expect(resNull.stderr).not.toBe('');

    const resOmitted = runAuditCli({
      steps: [],
      sessionId: 'sid',
      args,
      requireFileText: null,
      promptText: null,
    });
    expect(resOmitted.exitCode).toBe(64);
    expect(resOmitted.stdout).toBe('');
  });

  it('CL5: при --repo и --no-process текст задания из promptText передаётся в analyzeRepo', () => {
    const args = parseOk(['x.db', '--root', ROOT, '--no-process', '--repo']);
    const res = runAuditCli({
      steps: [],
      sessionId: 'sid',
      args,
      requireFileText: null,
      promptText: `docs/v.md = ${H2}`,
      repoReader: makeFakeReader(),
    });
    expect(res.exitCode).toBe(2);
    expect(res.stdout).toContain('файл верификатора сейчас отличается от задания');
  });

  it('CL6: раздел Markdown «## Сверка с репозиторием» после целостности и перед проблемами выполнения', () => {
    const steps = makeStepsWithCommit();
    const packet = buildAuditPacket(steps, {
      workspaceRoot: ROOT,
      integrityChecks: true,
      repoChecks: true,
      taskText: `docs/v.md = ${H2}\nодинокий ${H1}`,
      repoReader: makeFakeReader(),
    });
    const md = auditToMarkdown(packet, { workspaceRoot: ROOT, sessionId: 'sid' });

    const integrityPos = md.indexOf('## Целостность свидетельств');
    const repoPos = md.indexOf('## Сверка с репозиторием');
    const findingsPos = md.indexOf('## Проблемы выполнения');
    expect(repoPos).toBeGreaterThan(integrityPos);
    expect(findingsPos).toBeGreaterThan(repoPos);

    const repoSection = md.slice(repoPos, findingsPos);
    expect(repoSection).toContain('- [ошибка] файл верификатора сейчас отличается от задания — ');
    expect(repoSection).toContain('- [справка] ');
    expect(repoSection).toContain(C1_SHORT);
    expect(repoSection).toContain('сессия');
    expect(repoSection).toContain('docs/v.md');
    expect(repoSection).toContain(H2.slice(0, 16));
    expect(repoSection).toContain(H1.slice(0, 16));
    expect(repoSection).toContain('нет');
  });

  it('CL7: JSON содержит repo при --repo, и полностью отсутствует без флага', () => {
    const steps = makeStepsWithCommit();
    const packetWith = buildAuditPacket(steps, {
      workspaceRoot: ROOT,
      repoChecks: true,
      taskText: `docs/v.md = ${H1}`,
      repoReader: makeFakeReader(),
    });
    const jsonWith = JSON.parse(auditToJson(packetWith, { workspaceRoot: ROOT, sessionId: 'sid' }));
    expect(jsonWith.repo).toEqual(packetWith.repo);
    expect(jsonWith.repo.verifierFiles).toHaveLength(1);
    expect(jsonWith.repo.commits).toHaveLength(1);

    const packetWithout = buildAuditPacket(steps, { workspaceRoot: ROOT });
    const packetFalse = buildAuditPacket(steps, { workspaceRoot: ROOT, repoChecks: false });
    expect('repo' in packetWithout).toBe(false);
    expect(auditToJson(packetWithout, { workspaceRoot: ROOT, sessionId: 'sid' })).not.toContain('"repo"');
    expect(auditToJson(packetWithout, { workspaceRoot: ROOT, sessionId: 'sid' })).toBe(
      auditToJson(packetFalse, { workspaceRoot: ROOT, sessionId: 'sid' }),
    );
    expect(auditToMarkdown(packetWithout, { workspaceRoot: ROOT, sessionId: 'sid' })).toBe(
      auditToMarkdown(packetFalse, { workspaceRoot: ROOT, sessionId: 'sid' }),
    );
  });

  it('CL8: вклад находок repo в counts.errors, counts.warnings и код выхода (error → 2, warning → 1, info → 0)', () => {
    const args = parseOk(['x.db', '--root', ROOT, '--no-process', '--repo', '--format', 'json']);

    // info: taskText: null → errors: 0, warnings: 0, exitCode: 0
    const infoRes = runAuditCli({
      steps: [],
      sessionId: 'sid',
      args,
      requireFileText: null,
      promptText: null,
      repoReader: makeFakeReader(),
    });
    expect(infoRes.exitCode).toBe(0);
    expect(JSON.parse(infoRes.stdout).counts).toEqual({ errors: 0, warnings: 0 });

    // warning: commit_off_branch (inBranch: false) → warnings: 1, exitCode: 1
    const warnRes = runAuditCli({
      steps: makeStepsWithCommit(),
      sessionId: 'sid',
      args,
      requireFileText: null,
      promptText: `docs/v.md = ${H1}`,
      repoReader: makeFakeReader({ isAncestor: () => false }),
    });
    expect(warnRes.exitCode).toBe(1);
    expect(JSON.parse(warnRes.stdout).counts).toEqual({ errors: 0, warnings: 1 });

    // error: commit_missing → errors: 1, exitCode: 2
    const errRes = runAuditCli({
      steps: makeStepsWithCommit(),
      sessionId: 'sid',
      args,
      requireFileText: null,
      promptText: `docs/v.md = ${H1}`,
      repoReader: makeFakeReader({ resolveCommit: () => null }),
    });
    expect(errRes.exitCode).toBe(2);
    expect(JSON.parse(errRes.stdout).counts).toEqual({ errors: 1, warnings: 0 });
  });
});
