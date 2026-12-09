// Шаг 9.71 (тесты верификатора): строка «Duration: …» перед кодом выхода run_command.
// ТЗ — docs/tasks/step_9.71_tz.md. Данные: tests/fixtures/exit_codes/duration971_cases.json (синтетика, общая с Rust),
// tests/fixtures/duration971_real.json (настоящие сессии 2026-12-09).
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { buildAuditPacket, parseExitCodeFromText } from './audit';
import { parseTestPatterns } from './processChecks';
import { checkSubagent, type SubagentCheck, type SubagentLinkInput } from './subagentCheck';

interface ExitCase {
  name: string;
  text: string;
  expect: number | null | 'invalid';
  raw_line?: string;
}

interface SubView {
  verdict: string;
  signals: string[];
  claims: { kind: string; text: string; status: string; detail: string }[];
  failed_commands: { child_step_idx: number; exit_code: number }[];
}

interface RealFixture {
  evidence_config: string;
  outputs: { session: string; step_idx: number; note: string; text: string; exit: number }[];
  audit: {
    session: string;
    workspace_root: string;
    steps: DecodedStep[];
    old: { stepIdx: number; exitCode: number | null }[];
    new: { stepIdx: number; exitCode: number | null }[];
  };
  subs: {
    id: string;
    link: SubagentLinkInput;
    child: { steps: DecodedStep[] };
    old: SubView;
    new: SubView;
  }[];
}

const readJson = <T>(p: string): T => JSON.parse(readFileSync(resolve(process.cwd(), p), 'utf8')) as T;
const CASES = readJson<{ cases: ExitCase[] }>('tests/fixtures/exit_codes/duration971_cases.json').cases;
const REAL = readJson<RealFixture>('tests/fixtures/duration971_real.json');
const SPEC = readFileSync(resolve(process.cwd(), 'docs/ANTIGRAVITY_DB_PARSING_SPEC.md'), 'utf8');

const SPEC_LINE =
  'С 09.12.2026 у долгих команд перед строкой кода выхода стоит строка `Duration: <время>` (например `Duration: 51s`, `Duration: 2m9s`), а поле кода выхода в результате пустое. Код выхода берётся из текста: строки `Created At: …`, `Completed At: …`, `Duration: …` и пустые строки перед `Command exited with code N.` / `The command exited with code N.` пропускаются (`parse_run_command_exit` в `src-tauri/src/engine/step_decoder.rs`, `parseExitCodeFromText` в `src/analysis/audit.ts`).';

const step = (idx: number, over: Partial<DecodedStep> = {}): DecodedStep => ({
  idx,
  step_type: 'ModelTurn',
  status: 3,
  user_prompt: null,
  thoughts: null,
  final_response: null,
  tool_calls: [],
  tool_result: null,
  ...over,
});

const run = (idx: number, line: string, out: string, exit: number | null = null): DecodedStep[] => [
  step(idx, { tool_calls: [{ call_id: `c${idx}`, tool_name: 'run_command', arguments: { CommandLine: line } }] }),
  step(idx + 1, {
    step_type: 'ToolResult',
    tool_result: { call_id: `c${idx}`, tool_name: 'run_command', status: 3, text: out, exit_code: exit, file_range: null },
  }),
];

const fin = (idx: number, text: string): DecodedStep => step(idx, { final_response: text });

const audit = (steps: DecodedStep[]) => buildAuditPacket(steps, { workspaceRoot: 'f:/AI/proj' });

const subView = (chk: SubagentCheck): SubView => ({
  verdict: chk.verdict,
  signals: chk.signals.map((s) => s.code),
  claims: chk.reports.flatMap((r) => r.claims.map(({ kind, text, status, detail }) => ({ kind, text, status, detail }))),
  failed_commands: (chk.facts?.failed_commands ?? []).map((f) => ({ child_step_idx: f.child_step_idx, exit_code: f.exit_code })),
});

describe('9.71 §1: parseExitCodeFromText на таблице duration971_cases.json', () => {
  it('D0 (контроль): в таблице есть случаи с кодом, без кода и invalid', () => {
    expect(CASES.length).toBeGreaterThanOrEqual(30);
    expect(CASES.filter((c) => typeof c.expect === 'number').length).toBeGreaterThanOrEqual(15);
    expect(CASES.filter((c) => c.expect === null).length).toBeGreaterThanOrEqual(15);
    expect(CASES.some((c) => c.expect === 'invalid')).toBe(true);
  });

  it.each(CASES.map((c) => [c.name, c] as const))('D1 %s', (_name, c) => {
    expect(parseExitCodeFromText(c.text)).toBe(typeof c.expect === 'number' ? c.expect : null);
  });

  it('D2: ANSI-коды вокруг строки Duration снимаются до разбора', () => {
    expect(parseExitCodeFromText('\u001b[90mDuration: 7s\u001b[39m\nCommand exited with code 3.\n')).toBe(3);
  });
});

describe('9.71 §1: buildAuditPacket берёт код выхода из текста со строкой Duration', () => {
  it('B1: exit_code базы null, текст «Duration: 40s» + код 1 → commands[0].exitCode = 1', () => {
    const p = audit(run(1, 'npm test', 'Duration: 40s\nCommand exited with code 1.\n\nCommand output:\nFAIL\n'));
    expect(p.commands.map((c) => c.exitCode)).toEqual([1]);
  });

  it('B2: обрезанный вывод, Duration после пометки → код из строки', () => {
    const p = audit(
      run(
        1,
        'npm test',
        "The tool's output was truncated due to being too long. You can find the full output in a file at file:///C:/x/output.txt.\n\nHere is a preview with the middle of the output truncated:\nDuration: 2m9s\nCommand exited with code 0.\n\nCommand output:\nok\n",
      ),
    );
    expect(p.commands.map((c) => c.exitCode)).toEqual([0]);
  });

  it('B3: строка не вида Duration («Duration: soon») → кода нет', () => {
    const p = audit(run(1, 'npm test', 'Duration: soon\nCommand exited with code 1.\n'));
    expect(p.commands.map((c) => c.exitCode)).toEqual([null]);
  });
});

describe('9.71 §2: git status со строкой Duration', () => {
  const treeClaim = (out: string) =>
    audit([...run(1, 'git status --short', out), fin(90, 'Рабочее дерево чистое.')])
      .claims.filter((c) => (c.kind as string) === 'tree_clean')
      .map((c) => [c.status, c.detail]);

  it('G1: «Duration: 12s» + код 0 + «No output from the command.» → confirmed', () => {
    expect(treeClaim('Duration: 12s\nCommand exited with code 0.\n\nNo output from the command.')).toEqual([
      ['confirmed', 'Подтверждено выводом git status'],
    ]);
  });

  it('G2: «Duration: 12s» + код 0 + изменённый файл → contradicted (как без Duration)', () => {
    const withDur = treeClaim('Duration: 12s\nCommand exited with code 0.\n\nCommand output:\n M src/a.ts\n');
    const without = treeClaim('Command exited with code 0.\n\nCommand output:\n M src/a.ts\n');
    expect(withDur.map((c) => c[0])).toEqual(['contradicted']);
    expect(withDur).toEqual(without);
  });
});

describe('9.71 §3: настоящие выводы (duration971_real.json)', () => {
  it('R0 (контроль): 10 выводов, у всех exit_code базы нет, строка Duration в начале или после пометки об обрезке', () => {
    expect(REAL.outputs).toHaveLength(10);
    for (const o of REAL.outputs) expect(o.text.slice(0, 600)).toMatch(/(^|\n)Duration: [0-9]/);
    expect(REAL.outputs.filter((o) => o.text.startsWith("The tool's output was truncated")).length).toBe(3);
    expect(new Set(REAL.outputs.map((o) => o.exit))).toEqual(new Set([0, 1]));
  });

  it.each(REAL.outputs.map((o) => [`${o.session.slice(0, 8)} шаг ${o.step_idx}`, o] as const))(
    'R1 %s: код выхода из текста',
    (_n, o) => {
      expect(parseExitCodeFromText(o.text)).toBe(o.exit);
    },
  );

  it('R2: сессия 06e80f79 — у всех 23 команд есть код выхода (= new), 13 из них в old без кода', () => {
    const got = buildAuditPacket(REAL.audit.steps, { workspaceRoot: REAL.audit.workspace_root }).commands.map((c) => ({
      stepIdx: c.stepIdx,
      exitCode: c.exitCode,
    }));
    expect(got).toEqual(REAL.audit.new);
    expect(got).toHaveLength(23);
    expect(got.filter((c) => c.exitCode === null)).toEqual([]);
    expect(REAL.audit.old.filter((c) => c.exitCode === null)).toHaveLength(13);
  });

  it.each(REAL.subs.map((s) => [s.id.slice(0, 8), s] as const))('R3 саб %s: checkSubagent = new', (_n, s) => {
    const got = subView(
      checkSubagent(s.link, s.child.steps, [], { testPatterns: parseTestPatterns(REAL.evidence_config) }),
    );
    expect(got).toEqual(s.new);
    expect(got.verdict).toBe('confirmed');
    expect(s.old.verdict).toBe('unverified');
    expect(got.claims.filter((c) => c.status !== 'confirmed')).toEqual([]);
    expect(got.failed_commands.length).toBeGreaterThan(s.old.failed_commands.length);
  });
});

describe('9.71 §3: заявление саба про код выхода сверяется с текстом со строкой Duration', () => {
  const CMD = 'node scripts/evidence.mjs --label "red" -- "npm test"';
  const RED = 'Duration: 40s\nCommand exited with code 1.\n\nCommand output:\nFAIL\n';
  const subWith = (claimedExit: number): SubagentCheck => {
    const report = `Готово.\n\n\`\`\`aoi-report\n${JSON.stringify({
      files_changed: [],
      commands: [{ command: CMD, exit_code: claimedExit }],
      test_runs: [],
      commits: [],
    })}\n\`\`\``;
    const link: SubagentLinkInput = {
      conversation_id: 'sub-971',
      prompt: 'Запусти тесты и верни блок ```aoi-report.',
      workspace: 'f:/AI/proj',
      instructions: [],
      reports: [{ step_idx: 20, title: null, content: report }],
      kill_step_idx: null,
    };
    const steps: DecodedStep[] = [
      ...run(1, CMD, RED),
      step(10, {
        tool_calls: [
          { call_id: 'send', tool_name: 'send_message', arguments: { Recipient: 'orch-971', Message: report } },
        ],
      }),
    ];
    return checkSubagent(link, steps, []);
  };
  const cmdClaims = (chk: SubagentCheck) =>
    chk.reports.flatMap((r) => r.claims.filter((c) => c.kind === 'command').map((c) => [c.status, c.detail]));

  it('S1: заявлен exit 0, а в тексте код 1 → contradicted «Код выхода: 1», вердикт contradicted', () => {
    const chk = subWith(0);
    expect(cmdClaims(chk)).toEqual([['contradicted', 'Код выхода: 1']]);
    expect(chk.verdict).toBe('contradicted');
  });

  it('S2: заявлен exit 1 → confirmed «Код выхода: 1»', () => {
    expect(cmdClaims(subWith(1))).toEqual([['confirmed', 'Код выхода: 1']]);
  });

  it('S3: команда попадает в failed_commands с кодом 1', () => {
    const facts = subWith(1).facts;
    expect(facts).not.toBeNull();
    expect((facts?.failed_commands ?? []).map((f) => [f.child_step_idx, f.exit_code])).toEqual([[2, 1]]);
  });
});

describe('9.71 §4: docs/ANTIGRAVITY_DB_PARSING_SPEC.md', () => {
  it('P1: строка про Duration стоит сразу после строки «Код выхода `N != 0` не меняет статус шага (остаётся 3).»', () => {
    const lines = SPEC.split('\n').map((l) => l.replace(/\r$/, ''));
    const i = lines.indexOf('Код выхода `N != 0` не меняет статус шага (остаётся 3).');
    expect(i).toBeGreaterThanOrEqual(0);
    expect(lines[i + 1]).toBe(SPEC_LINE);
    expect(lines.filter((l) => l === SPEC_LINE)).toHaveLength(1);
  });
});
