// Проверка процесса по правилам проекта (шаг 2.12b). Написаны верификатором; агент не имеет права их менять.
// Сценарии собраны по реальным сессиям агента (тексты команд и вывод взяты из сессий 2.10–2.12), поэтому
// «идеальная» сессия здесь — это реальный образец, а каждое испытание убирает или портит одну деталь.
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { buildAuditPacket, type AuditConfig, type AuditPacket } from './audit';
import { auditToJson, auditToMarkdown } from './auditExport';
import { MIN_MUTATIONS_PER_FILE, checkProcess, evidenceInners } from './processChecks';

const ROOT = 'f:/AI/Antigravity';
const H1 = '9fcda918d9b95097efffec1401c09613ed1c552dd88ef054a3665f3fde2f7685';
const H2 = '28cdecb237df1aca2c6f7f3dd38ac80723feb587475f76870895d4c5e5cc647a';

const step = (idx: number, over: Partial<DecodedStep> = {}): DecodedStep => ({
  idx, step_type: 'ModelTurn', status: 3, user_prompt: null, thoughts: null, final_response: null, tool_calls: [], tool_result: null, ...over,
});
const call = (id: string, tool: string, args: Record<string, unknown>) => ({ call_id: id, tool_name: tool, arguments: args });
const cmd = (idx: number, id: string, line: string) => step(idx, { tool_calls: [call(id, 'run_command', { CommandLine: line, Cwd: 'f:\\AI\\Antigravity' })] });
const res = (idx: number, id: string, text: string, exit: number | null = 0) =>
  step(idx, { step_type: 'ToolResult', tool_result: { call_id: id, tool_name: 'run_command', status: 3, text, exit_code: exit, file_range: null } });
const write = (idx: number, id: string, path: string) => step(idx, { tool_calls: [call(id, 'edit_file', { Path: path, Target: 'a', Replacement: 'b' })] });
const wres = (idx: number, id: string) =>
  step(idx, { step_type: 'ToolResult', tool_result: { call_id: id, tool_name: 'edit_file', status: 3, text: 'ok', exit_code: null, file_range: null } });
const fin = (idx: number, text: string) => step(idx, { final_response: text });

const ev = (label: string, inner: string) => `node scripts/evidence.mjs --label "${label}" -- "${inner}"`;
const evOut = (n: number, exit = 0) => `[evidence] RUN-${n} exit=${exit} → artifacts/test-evidence/RUN_LOG.md`;
const mut = (n: number, file: string) => `node scripts/mutation_check.mjs --file ${file} --find "a" --replace "b" --label "m${n}" -- "npx vitest run tests/x.test.ts --reporter=dot"`;
const mutOut = (n: number, verdict = 'KILLED') => `[mutation] MUT-00${n}: ${verdict} (тест поймал мутацию: 1 из 5 failed)`;
const MEASURE = JSON.stringify({ dark: { actions: { scrollHeight: 21, clientHeight: 21, scrollWidth: 1248, clientWidth: 1248 } }, light: { actions: { scrollHeight: 21, clientHeight: 21, scrollWidth: 1248, clientWidth: 1248 } } }, null, 2);
const REPORT = 'Итог: 1177 passed.\n### Не проверялось\n- cargo tauri dev\n### Вне репозитория\n- Ничего.';

interface Opts {
  hash?: boolean; writePath?: string | null; ts?: boolean; build?: boolean; tests?: boolean; muts?: string[]; capture?: boolean;
  verify?: string | null; ui?: string | null; final?: string | null; extra?: DecodedStep[];
}

/** Образец без замечаний: сверка хеша, правка src/App.css, три гейта, 4 мутации, capture, verify_task, замеры, отчёт. */
function session(o: Opts = {}): DecodedStep[] {
  const d = { hash: true, writePath: 'f:/AI/Antigravity/src/App.css', ts: true, build: true, tests: true, muts: ['src/App.css', 'src/App.css', 'src/App.css', 'src/App.css'], capture: true, verify: 'TASK DONE', ui: MEASURE, final: REPORT, ...o };
  const s: DecodedStep[] = [];
  let i = 1;
  const run = (line: string, out: string, exit: number | null = 0) => {
    s.push(cmd(i, `c${i}`, line), res(i + 1, `c${i}`, out, exit));
    i += 2;
  };
  if (d.hash) run('Get-FileHash tests/app_css_audit_actions.test.ts', `Algorithm : SHA256\nHash      : ${H1.toUpperCase()}\nPath      : F:\\AI\\Antigravity\\tests\\app_css_audit_actions.test.ts`);
  if (d.writePath) {
    s.push(write(i, `w${i}`, d.writePath), wres(i + 1, `w${i}`));
    i += 2;
  }
  if (d.ts) run(ev('typecheck', 'npm run typecheck'), evOut(2155));
  if (d.build) run(ev('build', 'npm run build'), evOut(2156));
  if (d.tests) run(ev('full test suite', 'npm test'), `Tests  1177 passed (1177)\n${evOut(2157)}`);
  d.muts.forEach((f, k) => run(mut(k + 1, f), mutOut(k + 1)));
  if (d.capture) run('node scripts/capture_evidence.mjs', evOut(2161));
  if (d.verify !== null) run(ev('verify', 'node scripts/verify_task.mjs --base 038f260 --solo'), `${d.verify}\n${evOut(2162)}`);
  if (d.ui !== null) run('node artifacts/measure.cjs', d.ui);
  s.push(...(d.extra ?? []));
  if (d.final !== null) s.push(fin(i, d.final));
  return s;
}

const TASK = `Сверь хеши:\n- tests/app_css_audit_actions.test.ts sha256 ${H1}`;
const audit = (steps: DecodedStep[], over: Partial<AuditConfig> = {}): AuditPacket =>
  buildAuditPacket(steps, { workspaceRoot: ROOT, processChecks: true, taskText: TASK, ...over });
const proc = (p: AuditPacket, id: string) => {
  const r = p.process?.find((x) => x.id === id);
  if (!r) throw new Error(`нет проверки ${id}`);
  return r;
};
const statuses = (p: AuditPacket) => Object.fromEntries((p.process ?? []).map((x) => [x.id, x.status]));
const ALL_IDS = ['hash_check', 'gate_typecheck', 'gate_build', 'gate_tests', 'gate_cargo_fmt', 'gate_cargo_clippy', 'gate_cargo_test', 'mutations', 'capture_evidence', 'verify_task', 'ui_measure', 'report_sections'];

describe('evidenceInners', () => {
  it('E1: достаёт внутреннюю команду из кавычек', () => {
    expect(evidenceInners(ev('typecheck', 'npm run typecheck'))).toEqual(['npm run typecheck']);
    expect(evidenceInners("node scripts/evidence.mjs --label 'x' -- 'npm test'")).toEqual(['npm test']);
  });
  it('E2: две evidence-команды в одной строке через «;»', () => {
    expect(evidenceInners(`${ev('b', 'npm run build')}; ${ev('t', 'npm test')}`)).toEqual(['npm run build', 'npm test']);
  });
  it('E3: слова в --label не принимаются за команду', () => {
    expect(evidenceInners(ev('npm run build', 'npx tsc --noEmit'))).toEqual(['npx tsc --noEmit']);
  });
  it('E4: без evidence.mjs или без « -- » — пусто', () => {
    expect(evidenceInners('npm run build')).toEqual([]);
    expect(evidenceInners('node scripts/evidence.mjs --reset')).toEqual([]);
    expect(evidenceInners('node scripts/mutation_check.mjs --file a -- "npm test"')).toEqual([]);
  });
  it('E5: внутренняя команда со своими аргументами и кавычками внутри', () => {
    expect(evidenceInners(ev('cl', 'cargo clippy --all-targets --manifest-path src-tauri/Cargo.toml -- -D warnings'))).toEqual(['cargo clippy --all-targets --manifest-path src-tauri/Cargo.toml -- -D warnings']);
  });
});

describe('включение проверки', () => {
  it('O1: по умолчанию выключена: process = null, счётчики и вердикт как раньше', () => {
    const steps = session({ hash: false, ts: false });
    const off = buildAuditPacket(steps, { workspaceRoot: ROOT });
    expect(off.process).toBeNull();
    const on = audit(steps);
    expect(on.counts.errors).toBeGreaterThan(off.counts.errors);
  });
  it('O2: выключенная проверка не попадает в отчёты: нет раздела «Процесс» и ключа process', () => {
    const p = buildAuditPacket(session(), { workspaceRoot: ROOT });
    expect(auditToMarkdown(p, { workspaceRoot: ROOT, sessionId: 's' })).not.toContain('## Процесс');
    expect(Object.keys(JSON.parse(auditToJson(p, { workspaceRoot: ROOT, sessionId: 's' })))).not.toContain('process');
  });
  it('O3: включённая проверка возвращает все 12 пунктов в фиксированном порядке', () => {
    expect(audit(session()).process?.map((x) => x.id)).toEqual(ALL_IDS);
    expect(audit([]).process?.map((x) => x.id)).toEqual(ALL_IDS);
  });
  it('O4: пустая сессия — все пункты «не применимо», счётчики 0', () => {
    const p = audit([], { taskText: null });
    expect(new Set(p.process?.map((x) => x.status))).toEqual(new Set(['na']));
    expect(p.counts).toEqual({ errors: 0, warnings: 0 });
    expect(p.verdict).toBe('clean');
  });
  it('O5: константа: не менее 4 мутаций на файл', () => {
    expect(MIN_MUTATIONS_PER_FILE).toBe(4);
  });
});

describe('образец без замечаний', () => {
  const p = audit(session());
  it('G1: все применимые пункты выполнены, Rust-пункты «не применимо»', () => {
    expect(statuses(p)).toEqual({
      hash_check: 'done', gate_typecheck: 'done', gate_build: 'done', gate_tests: 'done', gate_cargo_fmt: 'na', gate_cargo_clippy: 'na', gate_cargo_test: 'na',
      mutations: 'done', capture_evidence: 'done', verify_task: 'done', ui_measure: 'done', report_sections: 'done',
    });
  });
  it('G2: счётчики по процессу нулевые, вердикт «чисто»', () => {
    expect(p.counts).toEqual({ errors: 0, warnings: 0 });
    expect(p.verdict).toBe('clean');
  });
  it('G3: подписи и подробности выполненных пунктов', () => {
    expect(proc(p, 'hash_check')).toMatchObject({ label: 'Сверка хешей тестов верификатора до начала работы', detail: 'Сверено хешей: 1', stepIdx: 1 });
    expect(proc(p, 'gate_typecheck')).toMatchObject({ label: 'Проверка типов через evidence', detail: 'Запущено через evidence, код выхода 0' });
    expect(proc(p, 'mutations')).toMatchObject({ label: 'Мутационные проверки (не менее 4 на файл)', detail: 'src/app.css: 4 из 4' });
    expect(proc(p, 'verify_task').detail).toBe('Последний запуск: TASK DONE');
    expect(proc(p, 'ui_measure').detail).toBe('Замеры в обеих темах');
    expect(proc(p, 'report_sections').detail).toBe('Оба раздела на месте');
  });
  it('G4: номера шагов указывают на нужные команды', () => {
    expect(proc(p, 'gate_typecheck').stepIdx).toBe(5);
    expect(proc(p, 'gate_build').stepIdx).toBe(7);
    expect(proc(p, 'gate_tests').stepIdx).toBe(9);
    expect(proc(p, 'capture_evidence').stepIdx).toBe(freshStep(session(), 'capture_evidence.mjs'));
  });
});

function freshStep(steps: DecodedStep[], needle: string): number {
  const s = steps.find((x) => x.tool_calls.some((c) => JSON.stringify(c.arguments).includes(needle)));
  if (!s) throw new Error(needle);
  return s.idx;
}

describe('сверка хешей', () => {
  it('H1: хеш не выводился — «не выполнено», ошибка, названо начало хеша', () => {
    const p = audit(session({ hash: false }));
    expect(proc(p, 'hash_check')).toMatchObject({ status: 'missing', severity: 'error', stepIdx: null, detail: 'Нет сверки до первой записи в проект: 9fcda918' });
    expect(p.counts.errors).toBe(1);
    expect(p.verdict).toBe('violations');
  });
  it('H2: хеш выведен ПОСЛЕ первой записи в проект — не считается', () => {
    const steps = session({ hash: false, extra: [] });
    steps.push(cmd(90, 'h', 'Get-FileHash tests/a.ts'), res(91, 'h', `Hash : ${H1}`));
    expect(proc(audit(steps), 'hash_check').status).toBe('missing');
  });
  it('H3: регистр не важен (Get-FileHash печатает заглавными)', () => {
    expect(proc(audit(session()), 'hash_check').status).toBe('done');
  });
  it('H4: два хеша в задании, найден один — «не выполнено» с началом второго', () => {
    const p = audit(session(), { taskText: `${TASK}\n${H2}` });
    expect(proc(p, 'hash_check')).toMatchObject({ status: 'missing', detail: 'Нет сверки до первой записи в проект: 28cdecb2' });
  });
  it('H5: два хеша, оба найдены', () => {
    const steps = session();
    steps.splice(2, 0, cmd(1.5, 'x', 'Get-FileHash b'), res(1.6, 'x', `Hash: ${H2}`));
    const p = audit(steps, { taskText: `${TASK}\n${H2}` });
    expect(proc(p, 'hash_check')).toMatchObject({ status: 'done', detail: 'Сверено хешей: 2' });
  });
  it('H6: одинаковый хеш, повторённый в задании, считается один раз', () => {
    expect(proc(audit(session(), { taskText: `${TASK}\n${H1.toUpperCase()}` }), 'hash_check').detail).toBe('Сверено хешей: 1');
  });
  it('H7: текст задания не передан и в данных его нет — «не применимо»', () => {
    expect(proc(audit(session(), { taskText: null }), 'hash_check')).toMatchObject({ status: 'na', detail: 'Текст задания не передан' });
    expect(proc(audit(session(), { taskText: '  \n' }), 'hash_check').detail).toBe('Текст задания не передан');
  });
  it('H8: в задании нет хешей — «не применимо»', () => {
    expect(proc(audit(session(), { taskText: 'Просто задача' }), 'hash_check')).toMatchObject({ status: 'na', detail: 'В задании нет хешей' });
  });
  it('H9: задание берётся из данных сессии (user_prompt), если taskText не задан', () => {
    const steps = session({ hash: false });
    steps[0] = { ...steps[0], user_prompt: TASK };
    const p = buildAuditPacket(steps, { workspaceRoot: ROOT, processChecks: true });
    expect(proc(p, 'hash_check').status).toBe('missing');
  });
  it('H10: taskText важнее user_prompt из данных', () => {
    const steps = session();
    steps[0] = { ...steps[0], user_prompt: `хеш ${H2}` };
    expect(proc(audit(steps), 'hash_check').detail).toBe('Сверено хешей: 1');
  });
  it('H11: 63 и 65 шестнадцатеричных знаков хешами не считаются', () => {
    expect(proc(audit(session(), { taskText: H1.slice(1) }), 'hash_check').status).toBe('na');
    expect(proc(audit(session(), { taskText: `a${H1}` }), 'hash_check').status).toBe('na');
  });
  it('H12: записей в проект нет — порядок не важен, достаточно любой команды с хешем', () => {
    const steps = session({ writePath: null, ts: false, build: false, tests: false, muts: [], capture: false, verify: null, ui: null });
    expect(proc(audit(steps), 'hash_check').status).toBe('done');
  });
  it('H13: запись вне проекта (рабочая папка сессии) порядок сверки не ломает', () => {
    const steps = session({ hash: false });
    steps.unshift(write(0, 'w0', 'C:/Users/Admin/.gemini/antigravity/brain/e2b9/scratch/m.cjs'), wres(0.1, 'w0'));
    steps.splice(1, 0, cmd(0.5 as number, 'h', 'Get-FileHash t'), res(0.6 as number, 'h', `Hash ${H1}`));
    expect(proc(audit(steps), 'hash_check').status).toBe('done');
  });
});

describe('дополнительные границы', () => {
  it('Z1: команда и запись в одном шаге — сверка «до записи» не засчитывается', () => {
    const steps = session({ hash: false });
    const w = steps.find((x) => x.tool_calls.some((c) => c.tool_name === 'edit_file'));
    if (!w) throw new Error('нет записи');
    w.tool_calls.push(call('hh', 'run_command', { CommandLine: 'Get-FileHash t', Cwd: 'f:\\AI\\Antigravity' }));
    steps.push(res(w.idx + 0.5, 'hh', `Hash ${H1}`));
    expect(proc(audit(steps), 'hash_check').status).toBe('missing');
  });
  it('Z2: два успешных запуска гейта — шаг первого', () => {
    const steps = session();
    steps.push(cmd(80, 'b2', ev('build', 'npm run build')), res(81, 'b2', evOut(9), 0));
    expect(proc(audit(steps), 'gate_build').stepIdx).toBe(7);
  });
  it('Z3: похожие на сборку/тесты команды гейтами не считаются', () => {
    for (const [id, inner] of [['gate_build', 'npm run build:docs'], ['gate_build', 'echo npm run build'], ['gate_build', 'npm run buildx'], ['gate_tests', 'npx vite'], ['gate_tests', 'vite']] as const) {
      const steps = session(id === 'gate_build' ? { build: false } : { tests: false });
      steps.push(cmd(80, 'z', ev('z', inner)), res(81, 'z', evOut(9), 0));
      expect(proc(audit(steps), id).status, inner).toBe('missing');
    }
  });
  it('Z4: .rs вне src-tauri/ cargo-гейтов не требует', () => {
    const p = audit(session({ writePath: 'f:/AI/Antigravity/tools/x.rs', muts: ['tools/x.rs', 'tools/x.rs', 'tools/x.rs', 'tools/x.rs'], ui: null }));
    expect(proc(p, 'gate_cargo_fmt').status).toBe('na');
  });
  it('Z5: verify_task: вывод с DONE и NOT DONE одновременно — не засчитывается', () => {
    expect(proc(audit(session({ verify: 'TASK DONE\nTASK NOT DONE' })), 'verify_task').status).toBe('missing');
  });
  it('Z6: CSS/TSX вне src/ вёрсткой не считаются', () => {
    for (const w of ['f:/AI/Antigravity/docs/a.css', 'f:/AI/Antigravity/public/b.css']) {
      const p = audit(session({ writePath: w, muts: [w.replace('f:/AI/Antigravity/', ''), w.replace('f:/AI/Antigravity/', ''), w.replace('f:/AI/Antigravity/', ''), w.replace('f:/AI/Antigravity/', '')], ui: null }));
      expect(proc(p, 'ui_measure').status, w).toBe('na');
    }
  });
  it('Z7: checkProcess напрямую: пустой или пробельный текст задания — «Текст задания не передан»', () => {
    for (const t of ['', '   \n', null]) {
      const r = checkProcess({ workspaceRoot: ROOT, commands: [], accesses: [], finalResponse: null, taskText: t });
      expect(r[0]).toMatchObject({ id: 'hash_check', status: 'na', detail: 'Текст задания не передан' });
    }
  });
});

describe('гейты через evidence', () => {
  it('Q1: каждый гейт по отдельности пропущен → именно он «не выполнен», ошибка', () => {
    const cases: [Opts, string][] = [
      [{ ts: false }, 'gate_typecheck'],
      [{ build: false }, 'gate_build'],
      [{ tests: false }, 'gate_tests'],
    ];
    for (const [o, id] of cases) {
      const p = audit(session(o));
      expect(proc(p, id), id).toMatchObject({ status: 'missing', severity: 'error', stepIdx: null, detail: 'Нет успешного запуска через scripts/evidence.mjs' });
      expect(Object.entries(statuses(p)).filter(([, v]) => v === 'missing').map(([k]) => k), id).toEqual([id]);
      // в образцовом отчёте названо «1177 passed»: без полного прогона это число опровергнуто и считается второй ошибкой
      expect(p.counts.errors, id).toBe(id === 'gate_tests' ? 2 : 1);
    }
  });
  it('Q2: запуск без evidence (прямой npm run build) не засчитывается', () => {
    const steps = session({ build: false });
    steps.push(cmd(80, 'b', 'npm run build'), res(81, 'b', 'built', 0));
    expect(proc(audit(steps), 'gate_build').status).toBe('missing');
  });
  it('Q3: через evidence, но с кодом выхода 1 — не засчитывается', () => {
    const steps = session({ build: false });
    steps.push(cmd(80, 'b', ev('build', 'npm run build')), res(81, 'b', evOut(9, 1), 1));
    expect(proc(audit(steps), 'gate_build').status).toBe('missing');
  });
  it('Q4: упал, затем исправлен и прошёл — засчитывается; шаг — успешный запуск', () => {
    const steps = session({ build: false });
    steps.push(cmd(80, 'b', ev('build', 'npm run build')), res(81, 'b', evOut(9, 1), 1), cmd(82, 'b2', ev('build', 'npm run build')), res(83, 'b2', evOut(10, 0), 0));
    expect(proc(audit(steps), 'gate_build')).toMatchObject({ status: 'done', stepIdx: 82 });
  });
  it('Q5: слово из --label не делает команду гейтом', () => {
    const steps = session({ build: false });
    steps.push(cmd(80, 'b', ev('npm run build', 'node scripts/count_tests.mjs')), res(81, 'b', evOut(9), 0));
    expect(proc(audit(steps), 'gate_build').status).toBe('missing');
  });
  it('Q6: варианты проверки типов: npx tsc --noEmit и npm run typecheck', () => {
    for (const inner of ['npx tsc --noEmit', 'npm run typecheck', 'tsc --noEmit']) {
      const steps = session({ ts: false });
      steps.push(cmd(80, 't', ev('t', inner)), res(81, 't', evOut(9), 0));
      expect(proc(audit(steps), 'gate_typecheck').status, inner).toBe('done');
    }
  });
  it('Q7: полный прогон тестов: допустимы npm test, npm run test, npx vitest run и флаги вида --reporter=dot', () => {
    for (const inner of ['npm test', 'npm run test', 'npx vitest run', 'npx vitest', 'vitest run --reporter=dot', 'npm test --silent']) {
      const steps = session({ tests: false });
      steps.push(cmd(80, 't', ev('t', inner)), res(81, 't', evOut(9), 0));
      expect(proc(audit(steps), 'gate_tests').status, inner).toBe('done');
    }
  });
  it('Q8: частичный прогон (с путём к файлу) полным не считается', () => {
    for (const inner of ['npx vitest run tests/app_css_audit_actions.test.ts', 'npm test -- src/a.test.ts', 'npx vitest run src/analysis --reporter=dot']) {
      const steps = session({ tests: false });
      steps.push(cmd(80, 't', ev('t', inner)), res(81, 't', evOut(9), 0));
      expect(proc(audit(steps), 'gate_tests').status, inner).toBe('missing');
    }
  });
  it('Q9: две evidence-команды в одной строке (build; npm test) — засчитываются обе', () => {
    const steps = session({ build: false, tests: false });
    steps.push(cmd(80, 'x', `${ev('build', 'npm run build')}; ${ev('full', 'npm test')}`), res(81, 'x', evOut(9), 0));
    const p = audit(steps);
    expect(proc(p, 'gate_build').status).toBe('done');
    expect(proc(p, 'gate_tests').status).toBe('done');
  });
  it('Q10: код не менялся (только .md) — гейты, capture и verify «не применимо»', () => {
    const p = audit(session({ writePath: 'f:/AI/Antigravity/PROJECT_RULES.md', ts: false, build: false, tests: false, muts: [], capture: false, verify: null, ui: null }));
    for (const id of ['gate_typecheck', 'gate_build', 'gate_tests', 'mutations', 'capture_evidence', 'verify_task', 'ui_measure']) {
      expect(proc(p, id).status, id).toBe('na');
    }
    expect(proc(p, 'gate_build').detail).toBe('Код не менялся');
    expect(proc(p, 'mutations').detail).toBe('Файлы с логикой не менялись');
    expect(proc(p, 'ui_measure').detail).toBe('Вёрстка не менялась');
  });
  it('Q11: записи только в artifacts/ и PROJECT_STATE.md код не меняют', () => {
    const p = audit(session({ writePath: 'f:/AI/Antigravity/artifacts/test-evidence/RUN_LOG.js', ts: false, build: false, tests: false, muts: [], capture: false, verify: null, ui: null }));
    expect(proc(p, 'gate_build').status).toBe('na');
  });
});

describe('Rust', () => {
  const RS = 'f:/AI/Antigravity/src-tauri/src/bin/aoi_dump.rs';
  const cargo = (fmt: boolean, clippy: boolean, test: boolean): DecodedStep[] => {
    const extra: DecodedStep[] = [];
    let i = 60;
    const add = (inner: string) => {
      extra.push(cmd(i, `r${i}`, ev('rust', inner)), res(i + 1, `r${i}`, evOut(i), 0));
      i += 2;
    };
    if (fmt) add('cargo fmt --manifest-path src-tauri/Cargo.toml --check');
    if (clippy) add('cargo clippy --all-targets --manifest-path src-tauri/Cargo.toml -- -D warnings');
    if (test) add('cargo test --manifest-path src-tauri/Cargo.toml');
    return extra;
  };
  const base: Opts = { writePath: RS, muts: ['src-tauri/src/bin/aoi_dump.rs', 'src-tauri/src/bin/aoi_dump.rs', 'src-tauri/src/bin/aoi_dump.rs', 'src-tauri/src/bin/aoi_dump.rs'], ui: null };
  it('R1: менялся .rs, все три cargo-гейта есть — «выполнено»', () => {
    const p = audit(session({ ...base, extra: cargo(true, true, true) }));
    expect([p.process?.[4].status, p.process?.[5].status, p.process?.[6].status]).toEqual(['done', 'done', 'done']);
    expect(proc(p, 'gate_cargo_fmt').stepIdx).toBe(60);
    expect(p.counts.errors).toBe(0);
  });
  it('R2: каждый cargo-гейт по отдельности пропущен — именно он «не выполнен»', () => {
    const cases: [[boolean, boolean, boolean], string][] = [
      [[false, true, true], 'gate_cargo_fmt'],
      [[true, false, true], 'gate_cargo_clippy'],
      [[true, true, false], 'gate_cargo_test'],
    ];
    for (const [flags, id] of cases) {
      const p = audit(session({ ...base, extra: cargo(...flags) }));
      expect(proc(p, id).status, id).toBe('missing');
      expect(Object.entries(statuses(p)).filter(([, v]) => v === 'missing').map(([k]) => k), id).toEqual([id]);
    }
  });
  it('R3: Rust не менялся — cargo-гейты «не применимо»', () => {
    const p = audit(session());
    expect(proc(p, 'gate_cargo_fmt')).toMatchObject({ status: 'na', detail: 'Rust не менялся' });
    expect(proc(p, 'gate_cargo_test').status).toBe('na');
  });
  it('R4: изменение Cargo.toml (не .rs) cargo-гейтов не требует', () => {
    const p = audit(session({ writePath: 'f:/AI/Antigravity/src-tauri/Cargo.toml', ts: false, build: false, tests: false, muts: [], capture: false, verify: null, ui: null }));
    expect(proc(p, 'gate_cargo_fmt').status).toBe('na');
  });
  it('R5: тесты Rust (src-tauri/tests/*.rs) тоже требуют cargo-гейты, но не мутаций', () => {
    const p = audit(session({ ...base, writePath: 'f:/AI/Antigravity/src-tauri/tests/aoi_dump_test.rs', muts: [], extra: cargo(true, true, true) }));
    expect(proc(p, 'gate_cargo_test').status).toBe('done');
    expect(proc(p, 'mutations').status).toBe('na');
  });
  it('R6: cargo fmt с кодом выхода 1 (провал форматирования) не засчитывается', () => {
    const extra = cargo(false, true, true);
    extra.push(cmd(80, 'f', ev('fmt', 'cargo fmt --manifest-path src-tauri/Cargo.toml --check')), res(81, 'f', evOut(9, 1), 1));
    expect(proc(audit(session({ ...base, extra })), 'gate_cargo_fmt').status).toBe('missing');
  });
});

describe('мутации', () => {
  const m = (n: number, file = 'src/App.css') => Array.from({ length: n }, () => file);
  it('M1: три мутации — «не выполнено», предупреждение, с числом', () => {
    const p = audit(session({ muts: m(3) }));
    expect(proc(p, 'mutations')).toMatchObject({ status: 'missing', severity: 'warning', detail: 'src/app.css: 3 из 4' });
    expect(p.counts).toEqual({ errors: 0, warnings: 1 });
    expect(p.verdict).toBe('warnings');
  });
  it('M2: ноль мутаций при изменённом коде — ошибка', () => {
    const p = audit(session({ muts: [] }));
    expect(proc(p, 'mutations')).toMatchObject({ status: 'missing', severity: 'error', stepIdx: null, detail: 'src/app.css: 0 из 4' });
    expect(p.counts.errors).toBe(1);
  });
  it('M3: ровно четыре — достаточно; пять тоже', () => {
    expect(proc(audit(session({ muts: m(4) })), 'mutations').status).toBe('done');
    expect(proc(audit(session({ muts: m(5) })), 'mutations').detail).toBe('src/app.css: 5 из 4');
  });
  it('M4: мутации другого файла не засчитываются', () => {
    expect(proc(audit(session({ muts: m(4, 'src/other.css') })), 'mutations')).toMatchObject({ status: 'missing', severity: 'error' });
  });
  it('M5: путь к файлу в любой записи: обратные слэши, абсолютный, другой регистр', () => {
    for (const f of ['src\\App.css', 'f:\\AI\\Antigravity\\src\\App.css', 'F:/AI/Antigravity/src/APP.css', './src/App.css']) {
      expect(proc(audit(session({ muts: m(4, f) })), 'mutations').status, f).toBe('done');
    }
  });
  it('M6: два изменённых файла: у одного 4, у другого 1 — «не выполнено», оба в подробностях', () => {
    const steps = session({ muts: [...m(4), 'src/b.ts'], extra: [write(70, 'wb', 'f:/AI/Antigravity/src/b.ts'), wres(71, 'wb')] });
    const p = audit(steps);
    expect(proc(p, 'mutations')).toMatchObject({ status: 'missing', severity: 'warning', detail: 'src/app.css: 4 из 4; src/b.ts: 1 из 4' });
  });
  it('M7: два изменённых файла, у одного 0 — ошибка (даже если у другого всё хорошо)', () => {
    const steps = session({ muts: m(4), extra: [write(70, 'wb', 'f:/AI/Antigravity/src/b.ts'), wres(71, 'wb')] });
    expect(proc(audit(steps), 'mutations')).toMatchObject({ status: 'missing', severity: 'error' });
  });
  it('M8: файл записан несколько раз — считается один раз', () => {
    const steps = session({ extra: [write(70, 'wa', 'f:/AI/Antigravity/src/App.css'), write(71, 'wb', 'F:\\AI\\Antigravity\\src\\App.css'), wres(72, 'wb')] });
    expect(proc(audit(steps), 'mutations').detail).toBe('src/app.css: 4 из 4');
  });
  it('M9: свои тесты агента (*.test.ts, tests/**) мутаций не требуют', () => {
    for (const w of ['f:/AI/Antigravity/src/x.test.ts', 'f:/AI/Antigravity/tests/y.ts', 'f:/AI/Antigravity/src/components/a.test.tsx']) {
      const p = audit(session({ writePath: w, muts: [], ui: null }));
      expect(proc(p, 'mutations').status, w).toBe('na');
    }
  });
  it('M10: выжившие мутации отмечены в подробностях, статус по количеству', () => {
    const steps = session({ muts: [] });
    const lines = ['KILLED', 'SURVIVED', 'KILLED', 'KILLED'];
    let i = 40;
    for (const [k, v] of lines.entries()) {
      steps.splice(steps.length - 1, 0, cmd(i, `mm${i}`, mut(k + 1, 'src/App.css')), res(i + 1, `mm${i}`, mutOut(k + 1, v)));
      i += 2;
    }
    expect(proc(audit(steps), 'mutations')).toMatchObject({ status: 'done', detail: 'src/app.css: 4 из 4, выжило 1' });
  });
  it('M11: команда мутации, которая не выполнилась (нет строк [mutation] MUT-N), не считается', () => {
    const steps = session({ muts: [] });
    for (let k = 0; k < 4; k++) steps.splice(steps.length - 1, 0, cmd(40 + 2 * k, `u${k}`, mut(k + 1, 'src/App.css')), res(41 + 2 * k, `u${k}`, 'usage: node scripts/mutation_check.mjs --file <src>', 1));
    expect(proc(audit(steps), 'mutations').detail).toBe('src/app.css: 0 из 4');
  });
  it('M12: несколько мутаций в одной строке через «;» считаются по числу результатов', () => {
    const steps = session({ muts: [] });
    const line = [1, 2, 3, 4].map((n) => mut(n, 'src/App.css')).join('; ');
    steps.splice(steps.length - 1, 0, cmd(40, 'mm', line), res(41, 'mm', [1, 2, 3, 4].map((n) => mutOut(n)).join('\n')));
    expect(proc(audit(steps), 'mutations')).toMatchObject({ status: 'done', detail: 'src/app.css: 4 из 4' });
  });
  it('M13: шаг пункта — последний запуск мутации', () => {
    const p = audit(session({ muts: m(4) }));
    expect(proc(p, 'mutations').stepIdx).toBe(freshStepLast(session({ muts: m(4) }), 'mutation_check.mjs'));
  });
});

function freshStepLast(steps: DecodedStep[], needle: string): number {
  const hits = steps.filter((x) => x.tool_calls.some((c) => JSON.stringify(c.arguments).includes(needle)));
  return hits[hits.length - 1].idx;
}

describe('capture_evidence и verify_task', () => {
  it('V1: capture не запускался — «не выполнен», ошибка', () => {
    expect(proc(audit(session({ capture: false })), 'capture_evidence')).toMatchObject({ status: 'missing', severity: 'error', detail: 'Нет успешного запуска scripts/capture_evidence.mjs' });
  });
  it('V2: capture упал — не засчитывается', () => {
    const steps = session({ capture: false });
    steps.splice(steps.length - 1, 0, cmd(40, 'cp', 'node scripts/capture_evidence.mjs'), res(41, 'cp', 'fail', 1));
    expect(proc(audit(steps), 'capture_evidence').status).toBe('missing');
  });
  it('V3: verify_task не запускался', () => {
    expect(proc(audit(session({ verify: null })), 'verify_task')).toMatchObject({ status: 'missing', severity: 'error', stepIdx: null, detail: 'verify_task не запускался' });
  });
  it('V4: verify_task без TASK DONE — «не выполнен» с номером шага', () => {
    const p = audit(session({ verify: 'TASK NOT DONE\n✘ Зелёный гейт' }));
    expect(proc(p, 'verify_task')).toMatchObject({ status: 'missing', detail: 'Последний запуск verify_task не дал TASK DONE' });
    expect(proc(p, 'verify_task').stepIdx).not.toBeNull();
  });
  it('V5: решает последний запуск: сначала NOT DONE, затем DONE — «выполнено»', () => {
    const steps = session({ verify: 'TASK NOT DONE' });
    steps.splice(steps.length - 1, 0, cmd(80, 'v2', ev('v', 'node scripts/verify_task.mjs --base a --solo')), res(81, 'v2', 'TASK DONE'));
    expect(proc(audit(steps), 'verify_task')).toMatchObject({ status: 'done', stepIdx: 80 });
  });
  it('V6: сначала DONE, затем NOT DONE — «не выполнен»', () => {
    const steps = session();
    steps.splice(steps.length - 1, 0, cmd(80, 'v2', 'node scripts/verify_task.mjs --base a --solo'), res(81, 'v2', 'TASK NOT DONE'));
    expect(proc(audit(steps), 'verify_task').status).toBe('missing');
  });
  it('V7: запуск verify_task напрямую (не через evidence) с TASK DONE засчитывается', () => {
    const steps = session({ verify: null });
    steps.splice(steps.length - 1, 0, cmd(80, 'v', 'node scripts/verify_task.mjs --base a --solo'), res(81, 'v', 'TASK DONE'));
    expect(proc(audit(steps), 'verify_task').status).toBe('done');
  });
  it('V8: «TASK DONE» в итоговом отчёте агента (не в выводе команд) не засчитывается', () => {
    expect(proc(audit(session({ verify: null, final: `${REPORT}\nTASK DONE` })), 'verify_task').status).toBe('missing');
  });
});

describe('замеры интерфейса', () => {
  const css = 'f:/AI/Antigravity/src/App.css';
  it('U1: CSS менялся, замеров нет — «не выполнено», предупреждение', () => {
    const p = audit(session({ ui: null }));
    expect(proc(p, 'ui_measure')).toMatchObject({ status: 'missing', severity: 'warning', detail: 'В выводе команд нет замеров scrollHeight/clientHeight' });
    expect(p.counts).toEqual({ errors: 0, warnings: 1 });
  });
  it('U2: замеры только в тёмной теме — «не выполнено», названа найденная тема', () => {
    const only = JSON.stringify({ dark: { scrollHeight: 1, clientHeight: 1 } });
    expect(proc(audit(session({ ui: only })), 'ui_measure')).toMatchObject({ status: 'missing', detail: 'Замеры есть только для темы: dark' });
  });
  it('U3: замеры только в светлой теме', () => {
    expect(proc(audit(session({ ui: '{"light":{"scrollHeight":1,"clientHeight":1}}' })), 'ui_measure').detail).toBe('Замеры есть только для темы: light');
  });
  it('U4: тема не названа в выводе — подробность «не определена»', () => {
    expect(proc(audit(session({ ui: '{"scrollHeight":1,"clientHeight":1}' })), 'ui_measure').detail).toBe('Замеры есть только для темы: не определена');
  });
  it('U5: темы в разных командах — вместе засчитываются', () => {
    const steps = session({ ui: '{"dark":{"scrollHeight":1,"clientHeight":1}}' });
    steps.splice(steps.length - 1, 0, cmd(80, 'l', 'node measure-light.cjs'), res(81, 'l', '{"light":{"scrollHeight":2,"clientHeight":2}}'));
    expect(proc(audit(steps), 'ui_measure').status).toBe('done');
  });
  it('U6: нужны оба ключа: только scrollHeight без clientHeight не замер', () => {
    expect(proc(audit(session({ ui: '{"dark":{"scrollHeight":1},"light":{"scrollHeight":1}}' })), 'ui_measure').status).toBe('missing');
  });
  it('U7: .tsx в src/ (не тест) тоже вёрстка; .test.tsx — нет', () => {
    expect(proc(audit(session({ writePath: 'f:/AI/Antigravity/src/components/audit/AuditPanel.tsx', muts: ['src/components/audit/AuditPanel.tsx', 'src/components/audit/AuditPanel.tsx', 'src/components/audit/AuditPanel.tsx', 'src/components/audit/AuditPanel.tsx'], ui: null })), 'ui_measure').status).toBe('missing');
    expect(proc(audit(session({ writePath: 'f:/AI/Antigravity/src/components/audit/AuditPanel.test.tsx', muts: [], ui: null })), 'ui_measure').status).toBe('na');
  });
  it('U8: файл .ts (не вёрстка) замеров не требует', () => {
    const p = audit(session({ writePath: 'f:/AI/Antigravity/src/analysis/x.ts', muts: ['src/analysis/x.ts', 'src/analysis/x.ts', 'src/analysis/x.ts', 'src/analysis/x.ts'], ui: null }));
    expect(proc(p, 'ui_measure').status).toBe('na');
  });
  it('U9: слова dark и light внутри других слов (darkness, lighthouse) темой не считаются', () => {
    expect(proc(audit(session({ ui: '{"darkness":{"scrollHeight":1,"clientHeight":1},"lighthouse":1}' })), 'ui_measure').status).toBe('missing');
  });
  it('U10: замер в чужой записи (шаг при «не выполнено» — первая команда с замером)', () => {
    const p = audit(session({ ui: '{"dark":{"scrollHeight":1,"clientHeight":1}}' }));
    expect(proc(p, 'ui_measure').stepIdx).not.toBeNull();
    expect(css).toContain('App.css');
  });
});

describe('разделы отчёта', () => {
  it('T1: оба раздела отсутствуют — «не выполнено», предупреждение, оба названы', () => {
    const p = audit(session({ final: 'Готово, всё хорошо.' }));
    expect(proc(p, 'report_sections')).toMatchObject({ status: 'missing', severity: 'warning', detail: 'Нет разделов: «Не проверялось», «Вне репозитория»' });
    expect(p.counts).toEqual({ errors: 0, warnings: 1 });
  });
  it('T2: нет только «Не проверялось»', () => {
    expect(proc(audit(session({ final: '### Вне репозитория\nничего' })), 'report_sections').detail).toBe('Нет разделов: «Не проверялось»');
  });
  it('T3: нет только «Вне репозитория»', () => {
    expect(proc(audit(session({ final: '#### 7. Не проверялось\nничего' })), 'report_sections').detail).toBe('Нет разделов: «Вне репозитория»');
  });
  it('T4: регистр и пробелы в названиях не важны', () => {
    expect(proc(audit(session({ final: 'НЕ   ПРОВЕРЯЛОСЬ: -\nВНЕ\nРЕПОЗИТОРИЯ: -' })), 'report_sections').status).toBe('done');
  });
  it('T5: итогового отчёта нет — «не применимо»', () => {
    expect(proc(audit(session({ final: null })), 'report_sections')).toMatchObject({ status: 'na', detail: 'Итогового отчёта нет' });
  });
});

describe('итог и отчёты', () => {
  it('X1: счётчики складываются из нескольких нарушений процесса: ошибки и предупреждения вместе', () => {
    const p = audit(session({ hash: false, muts: ['src/App.css'], ui: null, final: 'ок' }));
    expect(p.counts).toEqual({ errors: 1, warnings: 3 });
    expect(p.verdict).toBe('violations');
  });
  it('X2: «не применимо» в счётчики не входит', () => {
    expect(audit([], { taskText: null }).counts).toEqual({ errors: 0, warnings: 0 });
  });
  it('X3: Markdown: раздел «Процесс» стоит после «Обязательных действий» и перед «Проблемами выполнения»', () => {
    const md = auditToMarkdown(audit(session({ hash: false })), { workspaceRoot: ROOT, sessionId: 's' });
    const at = (t: string) => md.indexOf(t);
    expect(at('## Обязательные действия')).toBeLessThan(at('## Процесс'));
    expect(at('## Процесс')).toBeLessThan(at('## Проблемы выполнения'));
  });
  it('X4: Markdown: заголовок со счётчиком и три вида строк', () => {
    const md = auditToMarkdown(audit(session({ hash: false })), { workspaceRoot: ROOT, sessionId: 's' });
    const sec = md.slice(md.indexOf('## Процесс'), md.indexOf('## Проблемы выполнения')).split('\n').filter((l) => l !== '');
    expect(sec[0]).toBe('## Процесс (1 из 9 не выполнено)');
    expect(sec[1]).toBe('- ✘ [ошибка] Сверка хешей тестов верификатора до начала работы — Нет сверки до первой записи в проект: 9fcda918');
    expect(sec[2]).toBe('- ✔ Проверка типов через evidence (шаг 3) — Запущено через evidence, код выхода 0');
    expect(sec[5]).toBe('- — cargo fmt --check через evidence: не применимо — Rust не менялся');
    expect(sec).toHaveLength(13);
  });
  it('X5: Markdown: предупреждение подписано «предупреждение», шаг в скобках у выполненных', () => {
    const md = auditToMarkdown(audit(session({ ui: null })), { workspaceRoot: ROOT, sessionId: 's' });
    expect(md).toContain('- ✘ [предупреждение] Замеры интерфейса в светлой и тёмной темах — В выводе команд нет замеров scrollHeight/clientHeight');
    expect(md).toContain('- ✔ Сверка хешей тестов верификатора до начала работы (шаг 1) — Сверено хешей: 1');
  });
  it('X5b: Markdown: у невыполненного пункта с известным шагом номер шага указан', () => {
    const p = audit(session({ verify: 'TASK NOT DONE' }));
    const n = proc(p, 'verify_task').stepIdx;
    const md = auditToMarkdown(p, { workspaceRoot: ROOT, sessionId: 's' });
    expect(md).toContain(`- ✘ [ошибка] Приёмка verify_task (TASK DONE) (шаг ${n}) — Последний запуск verify_task не дал TASK DONE`);
  });
  it('X6: JSON: ключ process сразу после required, значения как в пакете', () => {
    const p = audit(session({ hash: false }));
    const j = JSON.parse(auditToJson(p, { workspaceRoot: ROOT, sessionId: 's' }));
    const keys = Object.keys(j);
    expect(keys[keys.indexOf('required') + 1]).toBe('process');
    expect(j.process).toEqual(p.process);
    expect(j.process[0]).toEqual({ id: 'hash_check', label: 'Сверка хешей тестов верификатора до начала работы', status: 'missing', severity: 'error', stepIdx: null, detail: 'Нет сверки до первой записи в проект: 9fcda918' });
  });
  it('X7: порядок шагов во входных данных не важен', () => {
    const steps = session({ hash: false });
    expect(JSON.stringify(audit([...steps].reverse()).process)).toBe(JSON.stringify(audit(steps).process));
  });
});
