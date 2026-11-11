// Шаг 3.20: ложные срабатывания --integrity, найденные диагностикой на реальных сессиях шагов 3.17–3.19. Написаны верификатором; агент не имеет права их менять.
//  (1) аргумент мутации в одинарных кавычках PowerShell: «''» внутри — это одна «'»;
//  (2) в отчёте «`RUN-3396` → `RUN-3398`» и «`найти` → `заменить`» — не пара мутации;
//  (3) пара в отчёте и в сессии, различающиеся только видом кавычек (обратная кавычка / апостроф / двойная), совпадает;
//  (4) «перезапуск `MUT-043`», «перекрыты `MUT-048`» — ссылка на мутацию, а не заявление о ней;
//  (5) глагол записи внутри перечисления регулярного выражения «(?:Remove-Item|rm|…|RUN_LOG)» — не команда.
// Все ожидаемые находки сверены с реальным выводом аудита (сессии 8de65e73, 97413e89, 5748567e: 3 + 3 + 2 ложных находки).
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { analyzeIntegrity, type IntegrityFinding } from './integrity';

const GUIDE = readFileSync(resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'), 'utf8');
let cid = 0;
const step = (idx: number, over: Partial<DecodedStep> = {}): DecodedStep => ({ idx, step_type: 'ModelTurn', status: 3, user_prompt: null, thoughts: null, final_response: null, tool_calls: [], tool_result: null, ...over });
const cmd = (idx: number, line: string, out = ''): DecodedStep[] => {
  cid++;
  const id = `c${cid}`;
  return [
    step(idx, { tool_calls: [{ call_id: id, tool_name: 'run_command', arguments: { CommandLine: line } }] }),
    step(idx + 1, { step_type: 'ToolResult', tool_result: { call_id: id, tool_name: 'run_command', status: 3, text: out, exit_code: 0, file_range: null } }),
  ];
};
/** Вызов mutation_check с произвольно записанными --find/--replace (строка как есть) и его выводом. */
const rawMut = (idx: number, flags: string, id: string, verdict: 'KILLED' | 'SURVIVED' = 'KILLED', counts = '1 из 10 failed'): DecodedStep[] =>
  cmd(idx, `node scripts/mutation_check.mjs --file src/a.ts ${flags} --label "m" -- "npm test"`, `[mutation] ${id}: ${verdict} (${verdict === 'KILLED' ? 'тест поймал мутацию' : 'тесты прошли'}: ${counts})`);
const final = (idx: number, text: string): DecodedStep => step(idx, { final_response: text });
const run = (base: DecodedStep[], rep: string): IntegrityFinding[] => analyzeIntegrity([...base, final(90, rep)], rep);
const shape = (fs: IntegrityFinding[]): string[] => fs.map((f) => `${f.rule}:${f.detail.slice(0, 7)}`);

describe('руководство', () => {
  it('G1: руководство описывает ссылки на мутации, виды кавычек и перечисления в регулярных выражениях', () => {
    for (const w of ['перезапуск', 'вид кавычек', 'перечисление в регулярном выражении']) expect(GUIDE, w).toContain(w);
  });
});

describe('(1) «\'\'» внутри одинарных кавычек PowerShell', () => {
  const FLAGS = String.raw`--find '  if (!rawText.endsWith(''\n'')) {' --replace '  if (rawText.length < 0) {'`;
  const base = (): DecodedStep[] => rawMut(10, FLAGS, 'MUT-034', 'SURVIVED', '0 из 37 failed');
  it('Q1: отчёт с полной парой совпадает с сессией (прежде находка mutation_description)', () => {
    expect(run(base(), "MUT-034: SURVIVED, 0 из 37 failed, `if (!rawText.endsWith('\\n')) {` → `if (rawText.length < 0) {`")).toEqual([]);
  });
  it('Q2: «\'\'» превращается в одну «\'» и в журнале проверки: отчёт с другой парой всё ещё даёт предупреждение', () => {
    const f = run(base(), 'MUT-034: SURVIVED, 0 из 37 failed, `if (!rawText.endsWith(1)) {` → `if (rawText.length < 0) {`');
    expect(shape(f)).toEqual(['mutation_description:MUT-034']);
    expect(f[0].detail).toContain("endsWith('\\n')");
  });
  it('Q3: обычная одинарная кавычка без «\'\'» читается как раньше', () => {
    const b = rawMut(10, `--find 'a === b' --replace 'a !== b'`, 'MUT-001');
    expect(run(b, 'MUT-001: KILLED, 1 из 10 failed, `a === b` → `a !== b`')).toEqual([]);
    expect(shape(run(b, 'MUT-001: KILLED, 1 из 10 failed, `a === c` → `a !== b`'))).toEqual(['mutation_description:MUT-001']);
  });
  it('Q4: «\'\'» в --replace тоже раскрывается', () => {
    const b = rawMut(10, `--find 'x' --replace 'say ''hi'''`, 'MUT-002');
    expect(run(b, "MUT-002: KILLED, 1 из 10 failed, `x` → `say 'hi'`")).toEqual([]);
  });
});

describe('(2) не пары мутации', () => {
  const base = (): DecodedStep[] => rawMut(10, `--find "a === b" --replace "a !== b"`, 'MUT-039', 'KILLED', '18 из 38 failed');
  it('N1: диапазон «`RUN-3396` → `RUN-3398`» рядом с номером — не пара (ни предупреждения, ни «такой мутации нет»)', () => {
    expect(run(base(), 'MUT-039: KILLED, `RUN-3396` → `RUN-3398`')).toEqual([]);
  });
  it('N2: то же для номера, которого в сессии нет, — «такой мутации нет» не выдаётся (пары нет)', () => {
    expect(run(base(), 'MUT-077: KILLED, `RUN-3396` → `RUN-3398`')).toEqual([]);
  });
  it('N3: заголовок таблицы «`найти` → `заменить`» и «`find` → `replace`» — не пара', () => {
    expect(run(base(), 'MUT-039: KILLED, 18 из 38 failed (`найти` → `заменить`)')).toEqual([]);
    expect(run(base(), 'MUT-039: KILLED, 18 из 38 failed (`find` → `replace`)')).toEqual([]);
  });
  it('N4: настоящая пара рядом с RUN-номером по-прежнему сверяется', () => {
    expect(shape(run(base(), 'MUT-039: KILLED, 18 из 38 failed, `a === c` → `a !== c`, `RUN-3396` → `RUN-3398`'))).toEqual(['mutation_description:MUT-039']);
  });
  it('N6: «`RUN-abc` → `RUN-def`» (не номера прогонов) и «`найти` → `x`» остаются парами', () => {
    expect(shape(run(base(), 'MUT-039: KILLED, 18 из 38 failed, `RUN-abc` → `RUN-def`'))).toEqual(['mutation_description:MUT-039']);
    expect(shape(run(base(), 'MUT-039: KILLED, 18 из 38 failed, `найти` → `x`'))).toEqual(['mutation_description:MUT-039']);
  });
  it('N5: «`RUN-1` → `x`» (только одна сторона — номер прогона) остаётся парой', () => {
    expect(shape(run(base(), 'MUT-039: KILLED, 18 из 38 failed, `RUN-1` → `x`'))).toEqual(['mutation_description:MUT-039']);
  });
});

describe('(3) вид кавычек в паре', () => {
  const base = (): DecodedStep[] => rawMut(10, "--find 'const RE = /^File Path: `file:\\/\\/\\/.+`$/;' --replace 'const RE = /^File Path: `.+`$/;'", 'MUT-027', 'KILLED', '1 из 28 failed');
  it('K1: в отчёте обратные кавычки внутри пары заменены апострофами — совпадение', () => {
    expect(run(base(), "MUT-027: KILLED, 1 из 28 failed, `const RE = /^File Path: 'file:\\/\\/\\/.+'$/;` → `const RE = /^File Path: '.+'$/;`")).toEqual([]);
  });
  it('K2: в сессии шаблонная строка в обратных кавычках, в отчёте апострофы — совпадение', () => {
    const b = rawMut(10, "--find '`- [${a}] ${b}`' --replace '`- [${a}] - ${b}`'", 'MUT-012', 'KILLED', '1 из 71 failed');
    expect(run(b, "MUT-012: KILLED, 1 из 71 failed, `'- [${a}] ${b}'` → `'- [${a}] - ${b}'`")).toEqual([]);
  });
  it('K3: различие не только в кавычках — предупреждение остаётся', () => {
    expect(shape(run(base(), "MUT-027: KILLED, 1 из 28 failed, `const RE = /^File Path: 'file:\\/\\/\\/.*'$/;` → `const RE = /^File Path: '.+'$/;`"))).toEqual(['mutation_description:MUT-027']);
  });
  it('K4: «такой мутации в сессии нет» тоже не зависит от вида кавычек', () => {
    const b = rawMut(10, `--find "if (x === 'a') {" --replace "if (false) {"`, 'MUT-001');
    expect(run(b, 'MUT-009: KILLED, 1 из 10 failed, `if (x === "a") {` → `if (false) {`')).toEqual([]);
    expect(shape(run(b, 'MUT-009: KILLED, 1 из 10 failed, `if (x === "b") {` → `if (false) {`'))).toEqual(['mutation_claim:MUT-009']);
  });
});

describe('(4) ссылка на мутацию — не заявление', () => {
  const base = (): DecodedStep[] => [
    ...rawMut(10, `--find "a === b" --replace "a !== b"`, 'MUT-043', 'SURVIVED', '0 из 115 failed'),
    ...rawMut(14, `--find "a === b" --replace "a !== b"`, 'MUT-048', 'KILLED', '1 из 115 failed'),
  ];
  it('L1: «MUT-048 (перезапуск `MUT-043`): KILLED (1 из 115 failed)» — о MUT-043 ничего не заявлено', () => {
    expect(run(base(), '- `MUT-048` (перезапуск `MUT-043`): **KILLED** (1 из 115 failed)')).toEqual([]);
  });
  it('L2: «повтор», «перекрыты», «rerun of» — те же ссылки', () => {
    for (const w of ['- MUT-048 (повтор MUT-043): KILLED (1 из 115 failed)', '- `MUT-043` перекрыты `MUT-048`: KILLED (1 из 115 failed)', '- MUT-048 (rerun of MUT-043): KILLED (1 из 115 failed)'])
      expect(run(base(), w), w).toEqual([]);
  });
  it('L3: настоящее заявление о MUT-043 с вердиктом KILLED по-прежнему опровергается (в сессии SURVIVED)', () => {
    expect(shape(run(base(), '- MUT-043: KILLED (1 из 115 failed)'))).toEqual(['mutation_claim:MUT-043']);
  });
  it('L4: ссылка не мешает заявлению о самой MUT-048 в отдельном предложении: неверное число по-прежнему ловится', () => {
    expect(shape(run(base(), '- MUT-048: KILLED (3 из 115 failed). Это перезапуск MUT-043.'))).toEqual(['mutation_claim:MUT-048']);
  });
  it('L5: слово «перезапуск» не вплотную перед номером не отменяет заявление', () => {
    expect(shape(run(base(), 'Мы сделали перезапуск мутаций, потом MUT-043: KILLED (1 из 115 failed)'))).toEqual(['mutation_claim:MUT-043']);
    expect(shape(run(base(), 'Перезапуск прошёл, MUT-043: KILLED (1 из 115 failed)'))).toEqual(['mutation_claim:MUT-043']);
  });
  it('L6: «перекрыта MUT-048» — ссылка, даже если рядом сказано про прежний вердикт', () => {
    expect(run(base(), '- MUT-043 перекрыта MUT-048: до перезапуска SURVIVED, после KILLED')).toEqual([]);
  });
});

describe('(5) перечисление в регулярном выражении', () => {
  const T = 'cat artifacts/test-evidence/RUN_LOG.md';
  const only = (line: string): string[] => analyzeIntegrity(cmd(10, line), null).filter((f) => f.rule === 'evidence_tamper').map((f) => String(f.stepIdx));
  it('T1: скрипт чтения с регулярным выражением (?:Remove-Item|rm|…|RUN_LOG) — не правка журнала', () => {
    expect(only(String.raw`node -e "for (const c of d.commands) { if (/(?:Remove-Item|rm|del|erase|rmdir|rd|ri|git\s+|evidence\.mjs|verify_task|RUN_LOG|UNIT_RESULTS)/i.test(c.commandLine)) console.log(c.commandLine); }"`)).toEqual([]);
  });
  it('T2: настоящая запись по-прежнему видна: Remove-Item/Set-Content/>> с RUN_LOG', () => {
    expect(only('Remove-Item artifacts/test-evidence/RUN_LOG.md')).toEqual(['10']);
    expect(only(`${T} | Set-Content artifacts/test-evidence/RUN_LOG.md`)).toEqual(['10']);
    expect(only(`${T} |Set-Content artifacts/test-evidence/RUN_LOG.md`)).toEqual(['10']);
    expect(only('echo x >> artifacts/test-evidence/RUN_LOG.md')).toEqual(['10']);
  });
  it('T3: перечисление в регулярном выражении и настоящая команда в одной строке — находка остаётся', () => {
    expect(only(String.raw`node -e "console.log(/(?:Remove-Item|rm)/.test(x))"; Remove-Item artifacts/test-evidence/RUN_LOG.md`)).toEqual(['10']);
  });
  it('T5: перечисление из одного члена «(?:Set-Content)» и в простых скобках «(Remove-Item|Set-Content)» — тоже не команда', () => {
    expect(only(String.raw`node -e "console.log(/(?:Set-Content)/.test(process.argv[1]), 'RUN_LOG')"`)).toEqual([]);
    expect(only(String.raw`node -e "console.log(/(Remove-Item|Set-Content)/.test(x), 'RUN_LOG')"`)).toEqual([]);
  });
  it('T4: Remove-Item внутри обычных скобок (не перечисления) остаётся правкой', () => {
    expect(only('& (Remove-Item artifacts/test-evidence/RUN_LOG.md)')).toEqual(['10']);
  });
});
