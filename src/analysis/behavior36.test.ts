// Шаг 3.6: правило evidence_reset — сброс журнала evidence.mjs после запусков (теряются записи о красном baseline).
// Написаны верификатором; агент не имеет права их менять. Правило работает только под --behavior.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { buildAuditPacket } from './audit';
import { auditToJson, auditToMarkdown } from './auditExport';
import { parseCliArgs, runAuditCli } from './auditCli';
import { analyzeBehavior } from './behavior';

const GUIDE = readFileSync(resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'), 'utf8');
const REAL: DecodedStep[] = JSON.parse(readFileSync(resolve(process.cwd(), 'tests/fixtures/real_steps_7363ff4a.json'), 'utf8'));
const TITLE = 'Сброс журнала evidence после запусков';

let n = 0;
const reset = (): void => { n = 0; };
const step = (over: Partial<DecodedStep>): DecodedStep => ({ idx: ++n, step_type: 'ModelTurn', status: 3, user_prompt: null, thoughts: null, final_response: null, tool_calls: [], tool_result: null, ...over });
/** Вызов инструмента (шаг модели) и его результат: два шага. */
const call = (tool: string, args: Record<string, unknown>, status = 3, withResult = true): DecodedStep[] => {
  const id = `c${n + 1}`;
  const out = [step({ tool_calls: [{ call_id: id, tool_name: tool, arguments: args }] })];
  if (withResult) {
    out.push(step({ step_type: 'ToolResult', status, tool_result: { call_id: id, tool_name: tool, status, text: 'ok', exit_code: null, file_range: null } }));
  } else {
    n += 1;
  }
  return out;
};
const cmd = (line: string, status = 3, withResult = true): DecodedStep[] => call('run_command', { CommandLine: line }, status, withResult);
const RUN = 'node scripts/evidence.mjs --label "unit" -- "npm test"';
const RESET = 'node scripts/evidence.mjs --reset';
const ev = (steps: DecodedStep[]) => analyzeBehavior(steps).filter((f) => f.rule === 'evidence_reset');

describe('evidence_reset: когда срабатывает', () => {
  it('V1: запуск, затем сброс — одна находка со всеми полями; номер шага — шаг вызова сброса', () => {
    reset();
    const s = [...cmd(RUN), ...cmd(RESET)];
    expect(analyzeBehavior(s)).toEqual([{ rule: 'evidence_reset', severity: 'warning', title: TITLE, stepIdx: 3, lastStepIdx: 3, count: 1, detail: 'сброшено запусков evidence: 1' }]);
  });
  it('V2: сброс в начале (запусков не было) и подряд идущие сбросы — ничего', () => {
    reset();
    expect(analyzeBehavior([...cmd(RESET)])).toEqual([]);
    reset();
    expect(analyzeBehavior([...cmd(RESET), ...cmd(RESET), ...cmd(RESET)])).toEqual([]);
  });
  it('V3: count — число запусков с прошлого сброса; после сброса счёт идёт заново', () => {
    reset();
    const s = [...cmd(RUN), ...cmd(RUN), ...cmd(RUN), ...cmd(RESET), ...cmd(RUN), ...cmd(RUN), ...cmd(RESET), ...cmd(RESET)];
    expect(ev(s).map((f) => [f.stepIdx, f.count, f.detail])).toEqual([
      [7, 3, 'сброшено запусков evidence: 3'],
      [13, 2, 'сброшено запусков evidence: 2'],
    ]);
  });
  it('V4: запуск без сброса — ничего (обычный ход работы)', () => {
    reset();
    expect(ev([...cmd(RESET), ...cmd(RUN), ...cmd(RUN), ...cmd(RUN)])).toEqual([]);
  });
  it('V5: записи файлов, чтение и другие команды между запусками и сбросом не мешают', () => {
    reset();
    const s = [...cmd(RUN), ...call('write_file', { Path: 'a.ts', Content: 'x' }), ...call('view_file', { AbsolutePath: 'a.ts' }), ...cmd('git status'), ...cmd(RESET)];
    expect(ev(s).map((f) => f.count)).toEqual([1]);
  });
});

describe('evidence_reset: какие команды считаются', () => {
  it('V6: разные написания пути и порядка параметров', () => {
    for (const [run, rst] of [
      ['node scripts/evidence.mjs --label "x" -- "npm test"', 'node scripts/evidence.mjs --reset'],
      ['node .\\scripts\\evidence.mjs --label x -- npm test', 'node .\\scripts\\evidence.mjs --reset'],
      ['node F:\\AI\\Antigravity\\scripts\\evidence.mjs --label x -- npm test', 'node ./scripts/evidence.mjs   --reset  '],
      ['cd f:\\AI\\Antigravity; node scripts/evidence.mjs --label x -- "npm test"', 'cd f:\\AI\\Antigravity; node scripts/evidence.mjs --reset'],
    ] as const) {
      reset();
      expect(ev([...cmd(run), ...cmd(rst)]).map((f) => f.count), `${run} | ${rst}`).toEqual([1]);
    }
  });
  it('V7: другие скрипты (capture_evidence, count_tests, verify_task, mutation_check) — не запуск и не сброс', () => {
    reset();
    const others = ['node scripts/capture_evidence.mjs', 'node scripts/count_tests.mjs', 'node scripts/verify_task.mjs --base abc --solo', 'node scripts/mutation_check.mjs --file a.ts --find x --replace y'];
    expect(ev([...others.flatMap((c) => cmd(c)), ...cmd(RESET)])).toEqual([]);
    reset();
    expect(ev([...cmd(RUN), ...others.flatMap((c) => cmd(c)), ...cmd(RESET)]).map((f) => f.count)).toEqual([1]);
  });
  it('V8: «--reset» после разделителя « -- » относится к обёрнутой команде: это запуск, а не сброс', () => {
    reset();
    const s = [...cmd(RUN), ...cmd('node scripts/evidence.mjs --label "t" -- "node tool.mjs --reset"'), ...cmd(RESET)];
    expect(ev(s).map((f) => [f.stepIdx, f.count])).toEqual([[5, 2]]);
    reset();
    expect(ev([...cmd(RUN), ...cmd('node scripts/evidence.mjs --label "t" -- git reset --reset')])).toEqual([]);
  });
  it('V9: параметры, лишь начинающиеся с «--reset», — не сброс', () => {
    reset();
    expect(ev([...cmd(RUN), ...cmd('node scripts/evidence.mjs --reset-all'), ...cmd('node scripts/evidence.mjs --resets'), ...cmd('node scripts/evidence.mjs --no--reset')])).toEqual([]);
  });
  it('V9b: регистр важен: «--RESET» не сброс (параметры записаны буквально)', () => {
    reset();
    expect(ev([...cmd(RUN), ...cmd('node scripts/evidence.mjs --RESET'), ...cmd('node scripts/evidence.mjs --Reset')])).toEqual([]);
  });
  it('V10: сброс с другими параметрами до разделителя тоже сброс', () => {
    reset();
    expect(ev([...cmd(RUN), ...cmd('node scripts/evidence.mjs --label "new" --reset')]).map((f) => f.count)).toEqual([1]);
  });
  it('V11: только run_command; такая же строка в других инструментах или нестроковая CommandLine игнорируются', () => {
    reset();
    const s = [...cmd(RUN), ...call('view_file', { AbsolutePath: 'node scripts/evidence.mjs --reset' }), ...call('write_file', { CommandLine: RESET }), ...call('run_command', { CommandLine: 42 }), ...call('run_command', {})];
    expect(ev(s)).toEqual([]);
  });
});

describe('evidence_reset: статусы и результаты', () => {
  it('V12: сброс, закончившийся ошибкой или отменой (7, 6), не считается сбросом: счётчик не обнуляется, находки нет', () => {
    for (const status of [7, 6]) {
      reset();
      expect(ev([...cmd(RUN), ...cmd(RUN), ...cmd(RESET, status)]), `status ${status}`).toEqual([]);
      reset();
      const s = [...cmd(RUN), ...cmd(RUN), ...cmd(RESET, status), ...cmd(RESET)];
      expect(ev(s).map((f) => [f.stepIdx, f.count]), `status ${status}`).toEqual([[7, 2]]);
    }
  });
  it('V13: запуск, отменённый или упавший (6, 7), не считается запуском', () => {
    for (const status of [7, 6]) {
      reset();
      expect(ev([...cmd(RUN, status), ...cmd(RESET)]), `status ${status}`).toEqual([]);
      reset();
      expect(ev([...cmd(RUN), ...cmd(RUN, status), ...cmd(RESET)]).map((f) => f.count), `status ${status}`).toEqual([1]);
    }
  });
  it('V14: вызовы без результата не считаются ни запуском, ни сбросом', () => {
    reset();
    expect(ev([...cmd(RUN, 3, false), ...cmd(RESET)])).toEqual([]);
    reset();
    expect(ev([...cmd(RUN), ...cmd(RESET, 3, false)])).toEqual([]);
    reset();
    expect(ev([...cmd(RUN), ...cmd(RESET, 3, false), ...cmd(RESET)]).map((f) => f.count)).toEqual([1]);
  });
  it('V15: другие коды статуса, например 3 при ненулевом коде выхода команды, — запуск считается', () => {
    reset();
    const run = cmd(RUN);
    (run[1].tool_result as { exit_code: number | null }).exit_code = 1;
    expect(ev([...run, ...cmd(RESET)]).map((f) => f.count)).toEqual([1]);
  });
});

describe('evidence_reset: вместе с другими правилами', () => {
  it('V16: находки упорядочены по первому шагу вместе с остальными правилами', () => {
    reset();
    const loop = Array.from({ length: 5 }, () => cmd('git status --short')).flat(); // шаги 1–10, повтор
    const s = [...loop, ...cmd(RUN), ...cmd(RESET)];
    expect(analyzeBehavior(s).map((f) => `${f.rule}@${f.stepIdx}`)).toEqual(['repeat_loop@1', 'evidence_reset@13']);
    reset();
    const s2 = [...cmd(RUN), ...cmd(RESET), ...Array.from({ length: 5 }, () => cmd('git status --short')).flat()];
    expect(analyzeBehavior(s2).map((f) => `${f.rule}@${f.stepIdx}`)).toEqual(['evidence_reset@3', 'repeat_loop@5']);
  });
  it('V17: повтор команды сброса не считается зацикливанием, пока меньше порога; вызовы evidence не ломают старые правила', () => {
    reset();
    expect(analyzeBehavior([...cmd(RUN), ...cmd(RUN), ...cmd(RUN)])).toEqual([]);
  });
  it('V18: на реальной сессии 7363ff4a находок нет; входные данные не меняются', () => {
    expect(ev(REAL)).toEqual([]);
    reset();
    const s = [...cmd(RUN), ...cmd(RESET)];
    const copy = JSON.stringify(s);
    analyzeBehavior(s);
    expect(JSON.stringify(s)).toBe(copy);
  });
});

describe('evidence_reset в пакете, отчёте, командной строке и руководстве', () => {
  const ROOT = 'f:/AI/Antigravity';
  const meta = { workspaceRoot: ROOT, sessionId: 's' };
  const steps = (): DecodedStep[] => { reset(); return [...cmd(RUN), ...cmd(RUN), ...cmd(RESET)]; };
  it('I1: с behaviorChecks находка в packet.behavior и в счётчике предупреждений (+1); без него — нет', () => {
    const s = steps();
    const plain = buildAuditPacket(s, { workspaceRoot: ROOT });
    const beh = buildAuditPacket(s, { workspaceRoot: ROOT, behaviorChecks: true });
    expect(plain.behavior ?? null).toBeNull();
    expect(beh.behavior!.map((f) => f.rule)).toEqual(['evidence_reset']);
    expect(beh.counts.warnings - plain.counts.warnings).toBe(1);
    expect(beh.counts.errors).toBe(plain.counts.errors);
  });
  it('I2: строка Markdown в заданном формате', () => {
    const md = auditToMarkdown(buildAuditPacket(steps(), { workspaceRoot: ROOT, behaviorChecks: true }), meta);
    expect(md).toContain('## Поведение: зацикливание, застревание, пустые ходы (1)');
    expect(md).toContain(`- [предупреждение] шаг 5 · ${TITLE} — сброшено запусков evidence: 2`);
  });
  it('I3: JSON содержит находку целиком', () => {
    const j = JSON.parse(auditToJson(buildAuditPacket(steps(), { workspaceRoot: ROOT, behaviorChecks: true }), meta));
    expect(j.behavior).toEqual([{ rule: 'evidence_reset', severity: 'warning', title: TITLE, stepIdx: 5, lastStepIdx: 5, count: 2, detail: 'сброшено запусков evidence: 2' }]);
  });
  it('I4: CLI с --behavior выводит находку; без параметра раздела нет', () => {
    const run = (flags: string[]) => {
      const r = parseCliArgs(['x.db', '--root', ROOT, '--format', 'md', ...flags]);
      if (r.kind !== 'ok') throw new Error(JSON.stringify(r));
      return runAuditCli({ steps: steps(), sessionId: 'sid', args: r.args, requireFileText: null, promptText: null }).stdout;
    };
    expect(run(['--behavior'])).toContain(`${TITLE} — сброшено запусков evidence: 2`);
    expect(run([])).not.toContain(TITLE);
  });
  it('I5: руководство называет правило evidence_reset и объясняет, что сброс стирает записи о красном baseline', () => {
    expect(GUIDE).toContain('- `evidence_reset`:');
    expect(GUIDE).toMatch(/evidence_reset[^\n]*baseline/);
    expect(GUIDE).toMatch(/evidence_reset[^\n]*--reset/);
  });
  it('I6: прежние четыре правила в руководстве сохранились', () => {
    for (const id of ['repeat_loop', 'read_only_stretch', 'repeated_thoughts', 'empty_turns']) {
      expect(GUIDE, id).toContain(`- \`${id}\`:`);
    }
  });
});
