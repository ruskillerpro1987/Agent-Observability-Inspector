// Шаг 3.15: (1) «0 SURVIVED», «27 KILLED», «SURVIVED: 0» — счёт, а не вердикт мутации; (2) пара «найти → заменить», встретившаяся в сессии
// где угодно (в прочитанном выводе), не делает заявление выдуманным. Написаны верификатором; агент не имеет права их менять.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { analyzeIntegrity, type IntegrityFinding } from './integrity';

const GUIDE = readFileSync(resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'), 'utf8');
const fixture = (n: string): DecodedStep[] => JSON.parse(readFileSync(resolve(process.cwd(), `tests/fixtures/integrity15_${n}.json`), 'utf8'));
const lastReport = (steps: DecodedStep[]): string | null => [...steps].reverse().map((s) => s.final_response).find((x) => x != null && x.trim() !== '') ?? null;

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
const mut = (idx: number, find: string, repl: string, id: string, verdict: 'KILLED' | 'SURVIVED' = 'KILLED', counts = '1 из 10 failed'): DecodedStep[] =>
  cmd(idx, `node scripts/mutation_check.mjs --file src/a.ts --find "${find}" --replace "${repl}" --label "m" -- "npm test"`, `[mutation] ${id}: ${verdict} (${verdict === 'KILLED' ? 'тест поймал мутацию' : 'тесты прошли'}: ${counts})`);
const final = (idx: number, text: string): DecodedStep => step(idx, { final_response: text });
const rules = (fs: IntegrityFinding[]): string[] => fs.map((f) => f.rule);
const withRep = (base: DecodedStep[], rep: string): IntegrityFinding[] => analyzeIntegrity([...base, final(90, rep)], rep);

describe('руководство', () => {
  it('G1: руководство объясняет, что «0 SURVIVED» и подобное — счёт, и что пара, встреченная в сессии, не выдумана', () => {
    for (const w of ['счёт мутаций', 'встречается в сессии']) expect(GUIDE, w).toContain(w);
  });
});

describe('счёт мутаций рядом с номером — не вердикт', () => {
  const base = (): DecodedStep[] => mut(10, 'a === b', 'a !== b', 'MUT-001', 'KILLED', '2 из 10 failed');
  it('V1: «MUT-001`), 0 SURVIVED» — не заявление SURVIVED о MUT-001', () => {
    expect(withRep(base(), 'Мутации: 27 KILLED (`MUT-001`), 0 SURVIVED.')).toEqual([]);
  });
  it('V2: если первое слово KILLED/SURVIVED в окне — счёт, вердикта у заявления нет и дальше по окну он не ищется', () => {
    expect(withRep(base(), 'MUT-001: 0 SURVIVED, KILLED')).toEqual([]);
    expect(withRep(base(), 'MUT-001: 0 SURVIVED, SURVIVED')).toEqual([]);
  });
  it('V3: «SURVIVED: 0» и «SURVIVED = 0» после номера — тоже счёт', () => {
    for (const w of ['MUT-001 SURVIVED: 0', 'MUT-001 SURVIVED = 0', 'MUT-001 SURVIVED=0']) expect(withRep(base(), w), w).toEqual([]);
  });
  it('V4: счёт «5 SURVIVED» и «5 KILLED» — счёт при любом числе', () => {
    expect(withRep(base(), 'MUT-001: 5 SURVIVED')).toEqual([]);
    expect(withRep(base(), 'MUT-001: 12 KILLED')).toEqual([]);
  });
  it('V5: номер в самом слове не мешает: «MUT-001 KILLED», «MUT-001: SURVIVED» читаются как раньше', () => {
    expect(withRep(base(), 'MUT-001 KILLED')).toEqual([]);
    expect(rules(withRep(base(), 'MUT-001 SURVIVED'))).toEqual(['mutation_claim']);
    expect(rules(withRep(base(), 'MUT-001: SURVIVED (2 из 10 failed)'))).toEqual(['mutation_claim']);
  });
  it('V6: «N из M failed» не делает число счётом: «2 из 10 failed, SURVIVED» — вердикт SURVIVED', () => {
    expect(rules(withRep(base(), 'MUT-001: 2 из 10 failed SURVIVED'))).toEqual(['mutation_claim']);
  });
  it('V7: цифра внутри слова — не счёт: «MUT-001 x2 SURVIVED» читается как вердикт SURVIVED', () => {
    expect(rules(withRep(base(), 'MUT-001 x2 SURVIVED'))).toEqual(['mutation_claim']);
  });
  it('V10: «SURVIVED: 3» — счёт при любом числе после двоеточия; «v1.5 SURVIVED» — не счёт (число с точкой)', () => {
    expect(withRep(base(), 'MUT-001 SURVIVED: 3')).toEqual([]);
    expect(rules(withRep(base(), 'MUT-001 v1.5 SURVIVED'))).toEqual(['mutation_claim']);
  });
  it('V11: многозначные числа тоже счёт: «12 SURVIVED», «127 SURVIVED», «SURVIVED: 12», «SURVIVED = 100» при верном вердикте KILLED у номера', () => {
    for (const w of ['MUT-001: 12 SURVIVED', 'MUT-001: 127 SURVIVED', 'MUT-001 SURVIVED: 12', 'MUT-001 SURVIVED = 100']) expect(withRep(base(), w), w).toEqual([]);
  });
  it('V8: счёт «0 SURVIVED» по-прежнему ловит survivor_hidden, если выжившая мутация была', () => {
    const s = [...mut(10, 'a', 'b', 'MUT-001', 'SURVIVED', '0 из 5 failed')];
    expect(rules(withRep(s, 'MUT-001 (`MUT-001`), 0 SURVIVED'))).toEqual(['survivor_hidden']);
  });
  it('V9: пара и числа в окне с «0 SURVIVED» сверяются как обычно', () => {
    expect(rules(withRep(base(), 'MUT-001: 0 SURVIVED, KILLED, 7 из 10 failed'))).toEqual(['mutation_claim']);
  });
});

describe('пара «найти → заменить», известная из сессии', () => {
  it('P1: номера в сессии нет, но пара есть в прочитанном выводе команды — не «такой мутации нет»', () => {
    const read = cmd(10, 'type journal.md', '### note\n- мутация `x > 1` → `x >= 1` KILLED');
    expect(withRep(read, 'MUT-009: KILLED, `x > 1` → `x >= 1`')).toEqual([]);
  });
  it('P2: пара есть в выводе только частично (сокращённая запись) — тоже известна', () => {
    const read = cmd(10, 'type journal.md', 'мутация `x > 1 && y` → `x >= 1 && y`');
    expect(withRep(read, 'MUT-009: KILLED, `x > 1` → `x >= 1`')).toEqual([]);
  });
  it('P3: пары нет нигде в сессии — «такой мутации в сессии нет»', () => {
    const read = cmd(10, 'type journal.md', 'мутация `x > 1` → `x >= 1`');
    const f = withRep(read, 'MUT-009: KILLED, `foo()` → `bar()`');
    expect(f.map((x) => x.detail)).toEqual(['MUT-009: в отчёте «KILLED, `foo()` → `bar()`», такой мутации в сессии нет']);
  });
  it('P4: пара, названная только в самом отчёте, не считается известной', () => {
    const f = withRep([], 'MUT-009: KILLED, `foo()` → `bar()`');
    expect(rules(f)).toEqual(['mutation_claim']);
  });
});

describe('настоящие данные', () => {
  // шаг 9.41: «0 SURVIVED» стоит в удалённой строке блока ```diff — не заявление агента (MUT-003 SURVIVED он называет сам), survivor_hidden нет
  it('D1: сессия 1492e9bd: «`MUT-029`), 0 SURVIVED» в цитате диффа не заявление; находок нет', () => {
    const s = fixture('count_1492e9bd');
    const f = analyzeIntegrity(s, lastReport(s));
    expect(f.map((x) => [x.rule, x.severity, x.detail.slice(0, 7)])).toEqual([]);
  });
  it('D3: сессия 5fcfd970: «`MUT-003`: все 1 SURVIVED мутаций покрыты…» и далёкое «нет KILLED» в том же окне — не вердикт KILLED', () => {
    const s = fixture('count_5fcfd970');
    expect(analyzeIntegrity(s, lastReport(s))).toEqual([]);
  });
  it('D2: сессия 2cfc5d76 (аудит чужой сессии, без mutation_check): пары из прочитанного вывода известны — находок нет', () => {
    const s = fixture('nofacts_2cfc5d76');
    expect(analyzeIntegrity(s, lastReport(s))).toEqual([]);
  });
});
