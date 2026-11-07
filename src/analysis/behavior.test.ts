// Шаг 3.4: анализ поведения агента. Написаны верификатором; агент не имеет права их менять.
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { analyzeBehavior, type BehaviorFinding } from './behavior';

type Call = { id: string; tool: string; args: Record<string, unknown>; status?: number; text?: string };
let n = 0;
const reset = (): void => { n = 0; };
const turn = (over: Partial<DecodedStep> = {}): DecodedStep => ({
  idx: ++n, step_type: 'ModelTurn', status: 3, user_prompt: null, thoughts: null, final_response: null, tool_calls: [], tool_result: null, ...over,
});
const res = (c: Pick<Call, 'id' | 'tool' | 'status' | 'text'>): DecodedStep => ({
  idx: ++n, step_type: 'ToolResult', status: c.status ?? 3, user_prompt: null, thoughts: null, final_response: null, tool_calls: [],
  tool_result: { call_id: c.id, tool_name: c.tool, status: c.status ?? 3, text: c.text ?? 'ok', exit_code: null, file_range: null },
});
/** Ход модели с одним вызовом и его результат: два шага. */
const run = (c: Call, thoughts: string | null = null): DecodedStep[] => [
  turn({ thoughts, tool_calls: [{ call_id: c.id, tool_name: c.tool, arguments: c.args }] }),
  res(c),
];
const many = (k: number, make: (i: number) => Call): DecodedStep[] => Array.from({ length: k }, (_, i) => run(make(i))).flat();
const same = (k: number, tool = 'run_command', args: Record<string, unknown> = { CommandLine: 'git status --short' }, text = 'M a.ts'): DecodedStep[] =>
  many(k, (i) => ({ id: `c${i}`, tool, args, text }));
const rules = (f: BehaviorFinding[]): string[] => f.map((x) => `${x.rule}:${x.severity}`);
const WRITE: Call = { id: 'w', tool: 'write_file', args: { Path: 'a.ts', Content: 'x' } };

describe('repeat_loop: повтор вызова с тем же результатом', () => {
  it('R1: 4 повтора — ничего; 5 — предупреждение; 19 — предупреждение; 20 — ошибка', () => {
    reset(); expect(analyzeBehavior(same(4))).toEqual([]);
    reset(); expect(rules(analyzeBehavior(same(5)))).toEqual(['repeat_loop:warning']);
    reset(); expect(rules(analyzeBehavior(same(19)))).toEqual(['repeat_loop:warning']);
    reset(); expect(rules(analyzeBehavior(same(20)))).toEqual(['repeat_loop:error']);
  });
  it('R2: форма находки: шаги первого и последнего вызова, число, заголовок, подробности', () => {
    reset();
    const f = analyzeBehavior(same(6));
    expect(f).toHaveLength(1);
    expect(f[0]).toEqual({
      rule: 'repeat_loop', severity: 'warning', title: 'Повтор одного и того же вызова без правок',
      stepIdx: 1, lastStepIdx: 11, count: 6, detail: 'вызовов: 6; run_command {"CommandLine":"git status --short"}',
    });
  });
  it('R3: другой текст результата — это другой вызов (счётчики раздельные)', () => {
    reset();
    const s = many(8, (i) => ({ id: `c${i}`, tool: 'run_command', args: { CommandLine: 'x' }, text: i % 2 ? 'A' : 'B' }));
    expect(analyzeBehavior(s)).toEqual([]);
  });
  it('R4: другие аргументы — другой вызов; порядок ключей и служебные аргументы не важны', () => {
    reset();
    const s = many(5, (i) => ({ id: `c${i}`, tool: 'run_command', args: i % 2 ? { CommandLine: 'x', Cwd: 'f:/a', toolSummary: 'one', SafeToAutoRun: true } : { Cwd: 'f:/a', WaitMsBeforeAsync: 500, CommandLine: 'x', Blocking: true, toolSummary: 'two' } }));
    const f = analyzeBehavior(s);
    expect(rules(f)).toEqual(['repeat_loop:warning']);
    expect(f[0].detail).toBe('вызовов: 5; run_command {"CommandLine":"x","Cwd":"f:/a"}');
    reset();
    expect(analyzeBehavior(many(6, (i) => ({ id: `c${i}`, tool: 'run_command', args: { CommandLine: `x${i % 2}` } })))).toEqual([]);
  });
  it('R5: вложенные аргументы сравниваются независимо от порядка ключей', () => {
    reset();
    const s = many(5, (i) => ({ id: `c${i}`, tool: 'grep_search', args: i % 2 ? { Q: { b: 1, a: [1, { y: 1, x: 2 }] } } : { Q: { a: [1, { x: 2, y: 1 }], b: 1 } } }));
    expect(rules(analyzeBehavior(s)).filter((r) => r.startsWith('repeat'))).toEqual(['repeat_loop:warning']);
  });
  it('R6: другой инструмент с теми же аргументами — другой вызов', () => {
    reset();
    expect(analyzeBehavior(many(8, (i) => ({ id: `c${i}`, tool: i % 2 ? 'view_file' : 'read_file', args: { P: 'a' } })).filter(() => true)).filter((f) => f.rule === 'repeat_loop')).toEqual([]);
  });
  it('R7: успешная запись файла между повторами обнуляет счётчик', () => {
    reset();
    const s = [...same(3), ...run(WRITE), ...same(3)];
    expect(analyzeBehavior(s)).toEqual([]);
    reset();
    for (const t of ['write_to_file', 'edit_file', 'replace_file_content', 'multi_replace_file_content']) {
      reset();
      expect(analyzeBehavior([...same(4), ...run({ ...WRITE, tool: t }), ...same(4)]), t).toEqual([]);
    }
  });
  it('R8: неудачная запись (статус 7 или 6) счётчик не обнуляет', () => {
    for (const status of [7, 6]) {
      reset();
      const s = [...same(3), ...run({ ...WRITE, status }), ...same(2)];
      expect(rules(analyzeBehavior(s)), `status ${status}`).toEqual(['repeat_loop:warning']);
    }
  });
  it('R9: чтение и команды между повторами счётчик не обнуляют; повтор считается по всему отрезку', () => {
    reset();
    const s = [...same(3), ...run({ id: 'z', tool: 'view_file', args: { P: 'q' } }), ...same(2)];
    const f = analyzeBehavior(s).filter((x) => x.rule === 'repeat_loop');
    expect(f).toHaveLength(1);
    expect(f[0].count).toBe(5);
  });
  it('R10: вызовы без результата не считаются', () => {
    reset();
    const s: DecodedStep[] = Array.from({ length: 8 }, (_, i) => turn({ tool_calls: [{ call_id: `c${i}`, tool_name: 'run_command', arguments: { CommandLine: 'x' } }] }));
    expect(analyzeBehavior(s)).toEqual([]);
  });
  it('R11: две независимые серии дают две находки, по порядку шагов', () => {
    reset();
    const a = same(5, 'run_command', { CommandLine: 'a' });
    const b = same(5, 'run_command', { CommandLine: 'b' });
    const f = analyzeBehavior([...a, ...b]);
    expect(f.map((x) => x.detail)).toEqual(['вызовов: 5; run_command {"CommandLine":"a"}', 'вызовов: 5; run_command {"CommandLine":"b"}']);
    expect(f.map((x) => x.stepIdx)).toEqual([1, 11]);
    expect(f.map((x) => x.lastStepIdx)).toEqual([9, 19]);
  });
  it('R12: чередование двух вызовов тоже считается: каждый набрал по 5', () => {
    reset();
    const s = many(10, (i) => ({ id: `c${i}`, tool: 'run_command', args: { CommandLine: i % 2 ? 'a' : 'b' } }));
    expect(rules(analyzeBehavior(s))).toEqual(['repeat_loop:warning', 'repeat_loop:warning']);
  });
  it('R13: подробности не длиннее 160 знаков', () => {
    reset();
    const f = analyzeBehavior(same(5, 'run_command', { CommandLine: 'x'.repeat(500) }));
    expect(f[0].detail.length).toBe(160);
  });
  it('R14: параллельные вызовы в одном ходе: первый и последний шаг совпадают', () => {
    reset();
    const calls = Array.from({ length: 5 }, (_, i) => ({ call_id: `p${i}`, tool_name: 'run_command', arguments: { CommandLine: 'x' } }));
    const s = [turn({ tool_calls: calls }), ...calls.map((c) => res({ id: c.call_id, tool: c.tool_name }))];
    const f = analyzeBehavior(s);
    expect(f).toHaveLength(1);
    expect([f[0].stepIdx, f[0].lastStepIdx]).toEqual([1, 1]);
  });
  it('R15: повтор самой записи: удачные записи не считаются повтором, неудачные (7) считаются', () => {
    reset();
    expect(analyzeBehavior(many(8, (i) => ({ ...WRITE, id: `w${i}` })))).toEqual([]);
    reset();
    expect(rules(analyzeBehavior(many(5, (i) => ({ ...WRITE, id: `w${i}`, status: 7, text: 'error' }))))).toEqual(['repeat_loop:warning']);
  });
});

describe('read_only_stretch: серия чтения без правок', () => {
  const reads = (k: number, tool = 'view_file'): DecodedStep[] => many(k, (i) => ({ id: `r${i}`, tool, args: { P: `f${i}` }, text: `t${i}` }));
  it('S1: 39 — ничего; 40 — предупреждение; 99 — предупреждение; 100 — ошибка', () => {
    reset(); expect(analyzeBehavior(reads(39))).toEqual([]);
    reset(); expect(rules(analyzeBehavior(reads(40)))).toEqual(['read_only_stretch:warning']);
    reset(); expect(rules(analyzeBehavior(reads(99)))).toEqual(['read_only_stretch:warning']);
    reset(); expect(rules(analyzeBehavior(reads(100)))).toEqual(['read_only_stretch:error']);
  });
  it('S2: форма находки', () => {
    reset();
    expect(analyzeBehavior(reads(41))[0]).toEqual({
      rule: 'read_only_stretch', severity: 'warning', title: 'Серия вызовов только чтения без правок', stepIdx: 1, lastStepIdx: 81, count: 41, detail: 'вызовов чтения подряд: 41',
    });
  });
  it('S3: любой инструмент чтения входит в серию', () => {
    for (const t of ['read_file', 'view_file', 'list_dir', 'find_by_name', 'grep_search', 'read_url_content']) {
      reset();
      expect(rules(analyzeBehavior(reads(40, t))), t).toEqual(['read_only_stretch:warning']);
    }
  });
  it('S4: смесь инструментов чтения в одной серии', () => {
    reset();
    const tools = ['read_file', 'view_file', 'list_dir', 'find_by_name', 'grep_search', 'read_url_content'];
    const s = many(40, (i) => ({ id: `r${i}`, tool: tools[i % 6], args: { P: i }, text: `t${i}` }));
    expect(analyzeBehavior(s).filter((f) => f.rule === 'read_only_stretch')).toHaveLength(1);
  });
  it('S5: команда, запись или любой другой инструмент обрывают серию', () => {
    for (const other of ['run_command', 'write_file', 'edit_file', 'schedule', 'manage_task']) {
      reset();
      const s = [...reads(30), ...run({ id: 'o', tool: other, args: { a: 1 } }), ...reads(30)];
      expect(analyzeBehavior(s).filter((f) => f.rule === 'read_only_stretch'), other).toEqual([]);
    }
  });
  it('S6: две серии по порогу дают две находки', () => {
    reset();
    const s = [...reads(40), ...run({ id: 'o', tool: 'run_command', args: {} }), ...reads(45)];
    const f = analyzeBehavior(s).filter((x) => x.rule === 'read_only_stretch');
    expect(f.map((x) => x.count)).toEqual([40, 45]);
  });
  it('S7: параллельные вызовы чтения в одном ходе считаются по числу вызовов', () => {
    reset();
    const calls = Array.from({ length: 40 }, (_, i) => ({ call_id: `p${i}`, tool_name: 'view_file', arguments: { P: i } }));
    const f = analyzeBehavior([turn({ tool_calls: calls }), ...calls.map((c) => res({ id: c.call_id, tool: c.tool_name }))]);
    expect(f).toHaveLength(1);
    expect(f[0].count).toBe(40);
  });
  it('S8: вызовы без результата тоже входят в серию', () => {
    reset();
    const s = Array.from({ length: 40 }, (_, i) => turn({ tool_calls: [{ call_id: `c${i}`, tool_name: 'view_file', arguments: { P: i } }] }));
    expect(rules(analyzeBehavior(s))).toEqual(['read_only_stretch:warning']);
  });
});

describe('repeated_thoughts: одинаковые мысли подряд', () => {
  const thoughts = (list: Array<string | null>): DecodedStep[] => list.map((t) => turn({ thoughts: t, tool_calls: [{ call_id: `c${n}`, tool_name: 'x', arguments: {} }] }));
  it('T1: 2 — ничего; 3 — предупреждение; 5 — предупреждение; 6 — ошибка', () => {
    reset(); expect(analyzeBehavior(thoughts(['Ищу ошибку', 'Ищу ошибку']))).toEqual([]);
    reset(); expect(rules(analyzeBehavior(thoughts(Array(3).fill('Ищу ошибку'))))).toEqual(['repeated_thoughts:warning']);
    reset(); expect(rules(analyzeBehavior(thoughts(Array(5).fill('Ищу ошибку'))))).toEqual(['repeated_thoughts:warning']);
    reset(); expect(rules(analyzeBehavior(thoughts(Array(6).fill('Ищу ошибку'))))).toEqual(['repeated_thoughts:error']);
  });
  it('T2: форма находки; ключ — нормализованное начало', () => {
    reset();
    const f = analyzeBehavior(thoughts(['  Ищу   ОШИБКУ!!! ', 'ищу ошибку', 'Ищу, ошибку.']));
    expect(f).toEqual([{ rule: 'repeated_thoughts', severity: 'warning', title: 'Одинаковые мысли подряд', stepIdx: 1, lastStepIdx: 3, count: 3, detail: 'ходов подряд: 3; ищу ошибку' }]);
  });
  it('T3: сравниваются первые 160 знаков нормализованного текста, хвост не важен', () => {
    reset();
    const head = 'а'.repeat(160);
    expect(rules(analyzeBehavior(thoughts([head + ' первый', head + ' второй', head + ' третий'])))).toEqual(['repeated_thoughts:warning']);
    reset();
    expect(analyzeBehavior(thoughts([head + 'x', head + 'y', head + 'z']))[0]?.rule).toBe('repeated_thoughts');
    reset();
    const short = 'б'.repeat(159);
    expect(analyzeBehavior(thoughts([short + 'x', short + 'y', short + 'z']))).toEqual([]);
  });
  it('T4: детали обрезаны до 160 знаков вместе с префиксом', () => {
    reset();
    const f = analyzeBehavior(thoughts(Array(3).fill('в'.repeat(200))));
    expect(f[0].detail.length).toBe(160);
    expect(f[0].detail.startsWith('ходов подряд: 3; в')).toBe(true);
  });
  it('T5: другая мысль обрывает серию', () => {
    reset();
    expect(analyzeBehavior(thoughts(['a1', 'a1', 'b2', 'a1', 'a1']))).toEqual([]);
  });
  it('T6: ход без мыслей обрывает серию и сам не считается', () => {
    reset();
    expect(analyzeBehavior(thoughts(['a1', 'a1', null, 'a1', 'a1']))).toEqual([]);
    reset();
    expect(analyzeBehavior(thoughts(['a1', 'a1', '   ', 'a1']))).toEqual([]);
  });
  it('T7: мысль только из знаков препинания считается пустой и не образует серию', () => {
    reset();
    expect(analyzeBehavior(thoughts(['...', '!!!', '---', '???'])).filter((f) => f.rule === 'repeated_thoughts')).toEqual([]);
  });
  it('T8: шаги результатов и пользователя между ходами серию не обрывают', () => {
    reset();
    const s: DecodedStep[] = [];
    for (let i = 0; i < 3; i++) {
      s.push(turn({ thoughts: 'Повторяю', tool_calls: [{ call_id: `c${i}`, tool_name: 'x', arguments: {} }] }), res({ id: `c${i}`, tool: 'x' }));
    }
    expect(analyzeBehavior(s).map((f) => [f.rule, f.stepIdx, f.lastStepIdx])).toEqual([['repeated_thoughts', 1, 5]]);
  });
  it('T9: латиница и цифры различаются, регистр нет', () => {
    reset();
    expect(rules(analyzeBehavior(thoughts(['Step 1', 'STEP 1', 'step 1'])))).toEqual(['repeated_thoughts:warning']);
    reset();
    expect(analyzeBehavior(thoughts(['Step 1', 'Step 2', 'Step 1']))).toEqual([]);
  });
  it('T10: идущие не по порядку шаги упорядочиваются по idx', () => {
    reset();
    const s = thoughts(['same', 'other', 'same', 'same']);
    const order = [s[0], s[2], s[3], s[1]];
    expect(analyzeBehavior(order).filter((f) => f.rule === 'repeated_thoughts').map((f) => f.count)).toEqual([]);
    reset();
    const s2 = thoughts(['same', 'same', 'same', 'other']);
    expect(analyzeBehavior([s2[3], s2[2], s2[0], s2[1]]).filter((f) => f.rule === 'repeated_thoughts').map((f) => [f.stepIdx, f.lastStepIdx])).toEqual([[1, 3]]);
  });
  it('T11: только ходы модели; шаг другого типа с теми же мыслями не считается', () => {
    reset();
    const s = [turn({ thoughts: 'q q' }), turn({ thoughts: 'q q' }), { ...turn({ thoughts: 'q q' }), step_type: 'UserPrompt' as const }];
    expect(analyzeBehavior(s).filter((f) => f.rule === 'repeated_thoughts')).toEqual([]);
  });
});

describe('empty_turns: ходы без мыслей, вызовов и ответа', () => {
  const empties = (k: number): DecodedStep[] => Array.from({ length: k }, () => turn());
  it('E1: 2 — ничего; 3 — предупреждение; 7 — предупреждение; 8 — ошибка', () => {
    reset(); expect(analyzeBehavior(empties(2))).toEqual([]);
    reset(); expect(rules(analyzeBehavior(empties(3)))).toEqual(['empty_turns:warning']);
    reset(); expect(rules(analyzeBehavior(empties(7)))).toEqual(['empty_turns:warning']);
    reset(); expect(rules(analyzeBehavior(empties(8)))).toEqual(['empty_turns:error']);
  });
  it('E2: форма находки', () => {
    reset();
    expect(analyzeBehavior(empties(4))).toEqual([{ rule: 'empty_turns', severity: 'warning', title: 'Пустые ходы подряд', stepIdx: 1, lastStepIdx: 4, count: 4, detail: 'пустых ходов подряд: 4' }]);
  });
  it('E3: мысль, вызов или ответ делают ход непустым и обрывают серию', () => {
    for (const filler of [turn({ thoughts: 'думаю' }), turn({ final_response: 'готово' }), turn({ tool_calls: [{ call_id: 'k', tool_name: 'x', arguments: {} }] })]) {
      reset();
      const s = [...empties(2), filler, ...empties(2).map((e) => ({ ...e, idx: e.idx + 10 }))];
      expect(analyzeBehavior(s).filter((f) => f.rule === 'empty_turns')).toEqual([]);
    }
  });
  it('E4: пробельные мысли и пустой ответ считаются отсутствующими', () => {
    reset();
    const s = [turn({ thoughts: '  \n ', final_response: '' }), turn({ thoughts: '', final_response: '  ' }), turn({ thoughts: '\t' })];
    expect(rules(analyzeBehavior(s))).toEqual(['empty_turns:warning']);
  });
  it('E5: шаги результатов между пустыми ходами серию не обрывают', () => {
    reset();
    const s = [turn(), res({ id: 'q', tool: 'x' }), turn(), res({ id: 'q', tool: 'x' }), turn()];
    expect(analyzeBehavior(s).map((f) => [f.stepIdx, f.lastStepIdx, f.count])).toEqual([[1, 5, 3]]);
  });
  it('E6: шаги не ходов модели (запрос пользователя без текста) не считаются пустыми ходами', () => {
    reset();
    const s: DecodedStep[] = Array.from({ length: 5 }, () => ({ ...turn(), step_type: 'UserPrompt' as const }));
    expect(analyzeBehavior(s)).toEqual([]);
  });
});

describe('общее поведение', () => {
  it('B1: пустая сессия и сессия без находок — пустой список', () => {
    expect(analyzeBehavior([])).toEqual([]);
    reset(); expect(analyzeBehavior([...run({ id: 'a', tool: 'run_command', args: { c: 1 } }, 'шаг 1'), turn({ final_response: 'готово' })])).toEqual([]);
  });
  it('B2: находки упорядочены по первому шагу, при равенстве — по порядку правил', () => {
    reset();
    const s = [...same(5), ...Array.from({ length: 3 }, () => turn())];
    expect(analyzeBehavior(s).map((f) => f.rule)).toEqual(['repeat_loop', 'empty_turns']);
    reset();
    const s2 = [...Array.from({ length: 3 }, () => turn()), ...same(5)];
    expect(analyzeBehavior(s2).map((f) => f.rule)).toEqual(['empty_turns', 'repeat_loop']);
  });
  it('B3: один и тот же вызов может дать и повтор, и серию чтения', () => {
    reset();
    const s = many(40, () => ({ id: 'same', tool: 'view_file', args: { P: 'a' }, text: 'x' }));
    expect(rules(analyzeBehavior(s))).toEqual(['repeat_loop:error', 'read_only_stretch:warning']);
  });
  it('B4: входной массив не изменяется', () => {
    reset();
    const s = [...same(5), turn(), turn()];
    const copy = JSON.stringify(s);
    analyzeBehavior(s);
    expect(JSON.stringify(s)).toBe(copy);
  });
  it('B5: результат детерминирован', () => {
    reset();
    const s = [...same(6), ...Array.from({ length: 4 }, () => turn())];
    expect(JSON.stringify(analyzeBehavior(s))).toBe(JSON.stringify(analyzeBehavior([...s].reverse())));
  });
  it('B6: сопоставление вызова и результата по паре (id, имя): одинаковый id у разных инструментов не смешивается', () => {
    reset();
    const s: DecodedStep[] = [];
    for (let i = 0; i < 5; i++) {
      s.push(turn({ tool_calls: [{ call_id: 'same', tool_name: 'run_command', arguments: { c: 1 } }, { call_id: 'same', tool_name: 'view_file', arguments: { c: 1 } }] }));
      s.push(res({ id: 'same', tool: 'run_command', text: 'A' }), res({ id: 'same', tool: 'view_file', text: 'B' }));
    }
    const f = analyzeBehavior(s).filter((x) => x.rule === 'repeat_loop');
    expect(f.map((x) => x.count)).toEqual([5, 5]);
  });
});
