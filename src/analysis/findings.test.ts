// Правила поиска проблем в сессии (шаг 2.7). Написаны верификатором; агент не имеет права их менять.
// Находка должна указывать на конкретный шаг и объяснять проблему по-русски, а здоровая сессия не должна давать шума.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import {
  DETAIL_MAX,
  LOOP_MAX_PERIOD,
  LOOP_MIN_REPEATS,
  countBySeverity,
  findIssues,
  worstSeverityByStep,
  type Finding,
} from './findings';

const REAL: DecodedStep[] = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/real_steps_7363ff4a.json'), 'utf8'),
);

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
const call = (id: string, tool = 'view_file', args: Record<string, unknown> = { p: 'a' }) => ({
  call_id: id,
  tool_name: tool,
  arguments: args,
});
const res = (id: string, tool = 'view_file', over: Record<string, unknown> = {}) => ({
  call_id: id,
  tool_name: tool,
  status: 3,
  text: 'ok',
  exit_code: null,
  file_range: null,
  ...over,
});
/** Шаг модели с одним вызовом + шаг с его результатом. Возвращает два шага. */
const pair = (idx: number, id: string, tool = 'view_file', args: Record<string, unknown> = { p: 'a' }): DecodedStep[] => [
  step(idx, { tool_calls: [call(id, tool, args)] }),
  step(idx + 1, { step_type: 'ToolResult', tool_result: res(id, tool) }),
];
const FINAL = step(9999, { final_response: 'Готово' });
const kinds = (fs: Finding[]) => fs.map((f) => f.kind);
const only = (fs: Finding[], kind: string) => fs.filter((f) => f.kind === kind);

describe('константы правил', () => {
  it('K1: пороги цикла', () => {
    expect(LOOP_MIN_REPEATS).toBe(3);
    expect(LOOP_MAX_PERIOD).toBe(3);
    expect(DETAIL_MAX).toBe(200);
  });
});

describe('здоровая сессия и пустой вход', () => {
  it('E1: пустой список шагов — нет находок (в том числе «нет финального ответа»)', () => {
    expect(findIssues([])).toEqual([]);
  });

  it('E2: здоровая сессия без проблем даёт пустой результат', () => {
    const steps = [
      step(0, { step_type: 'UserPrompt', user_prompt: 'сделай' }),
      ...pair(1, 'c1', 'view_file', { p: 'a' }),
      ...pair(3, 'c2', 'run_command', { cmd: 'ls' }),
      step(5, { final_response: 'Готово' }),
    ];
    expect(findIssues(steps)).toEqual([]);
  });

  it('E3: шаг неизвестного типа не ломает разбор', () => {
    const steps = [step(0, { step_type: { Unknown: 99 } }), FINAL];
    expect(findIssues(steps)).toEqual([]);
  });
});

describe('реальная сессия 7363ff4a (золотой набор)', () => {
  const found = findIssues(REAL);

  it('G1: ровно ожидаемые находки в ожидаемом порядке', () => {
    expect(found.map((f) => [f.kind, f.stepIdx, f.severity])).toEqual([
      ['call_without_result', 1, 'info'],
      ['call_without_result', 12, 'info'],
      ['call_without_result', 12, 'info'],
      ['call_without_result', 12, 'info'],
      ['call_without_result', 12, 'info'],
      ['call_without_result', 18, 'info'],
      ['call_without_result', 18, 'info'],
      ['call_without_result', 18, 'info'],
      ['command_failed', 23, 'warning'],
      ['step_cancelled', 51, 'warning'],
      ['step_error', 59, 'error'],
    ]);
  });

  it('G2: команда с кодом 1 — заголовок и первая строка вывода', () => {
    const f = found.find((x) => x.kind === 'command_failed')!;
    expect(f.title).toBe('Команда завершилась с кодом 1');
    expect(f.detail).toBe('The command exited with code 1.');
    expect(f.stepIdxs).toEqual([23]);
  });

  it('G3: ошибка инструмента на шаге 59', () => {
    const f = found.find((x) => x.kind === 'step_error')!;
    expect(f.title).toBe('Ошибка инструмента view_file');
    expect(f.detail.startsWith('declaring permissions')).toBe(true);
  });

  it('G4: отменённый шаг 51', () => {
    const f = found.find((x) => x.kind === 'step_cancelled')!;
    expect(f.title).toBe('Шаг отменён');
    expect(f.detail).toBe('Encountered error in step execution: context canceled');
  });

  it('G5: идентификаторы вызовов без результата называются в detail', () => {
    const ids = only(found, 'call_without_result').map((f) => f.detail);
    expect(ids).toEqual([
      'call_1565421',
      'call_3400607',
      'call_3400613',
      'call_3400616',
      'call_3400619',
      'call_3076408',
      'call_3076420',
      'call_3076426',
    ]);
  });

  it('G6: финальный ответ есть (шаг 47) — «нет финального ответа» не выдаётся; цикла нет', () => {
    expect(kinds(found)).not.toContain('no_final_response');
    expect(kinds(found)).not.toContain('repeated_calls');
  });

  it('G7: в первой строке detail нет управляющих кодов и пустых строк', () => {
    for (const f of found) {
      expect(f.detail).not.toMatch(/\u001b/);
      expect(f.detail).toBe(f.detail.trim());
    }
  });
});

describe('ошибка, отмена, код возврата', () => {
  it('S1: статус 7 без результата — «Ошибка шага»', () => {
    const f = findIssues([step(3, { status: 7 }), FINAL]);
    expect(f).toHaveLength(1);
    expect(f[0]).toMatchObject({ kind: 'step_error', severity: 'error', stepIdx: 3, title: 'Ошибка шага', detail: '' });
  });

  it('S2: статус 7 + код 1 — только step_error, дубля command_failed нет', () => {
    const s = step(4, { step_type: 'ToolResult', status: 7, tool_result: res('c', 'run_command', { exit_code: 1, text: 'boom' }) });
    const f = findIssues([step(3, { tool_calls: [call('c', 'run_command')] }), s, FINAL]);
    expect(kinds(f)).toEqual(['step_error']);
    expect(f[0].detail).toBe('boom');
  });

  it('S3: код 0 и код null не дают находок', () => {
    const f = findIssues([
      step(3, { tool_calls: [call('a', 'run_command'), call('b', 'run_command', { p: 'b' })] }),
      step(4, { step_type: 'ToolResult', tool_result: res('a', 'run_command', { exit_code: 0 }) }),
      step(5, { step_type: 'ToolResult', tool_result: res('b', 'run_command', { exit_code: null }) }),
      FINAL,
    ]);
    expect(f).toEqual([]);
  });

  it('S4: отрицательный код тоже ошибка', () => {
    const f = findIssues([
      step(3, { tool_calls: [call('a', 'run_command')] }),
      step(4, { step_type: 'ToolResult', tool_result: res('a', 'run_command', { exit_code: -1, text: 'x' }) }),
      FINAL,
    ]);
    expect(f).toHaveLength(1);
    expect(f[0].title).toBe('Команда завершилась с кодом -1');
  });

  it('S5: у отменённого шага без результата detail пустой', () => {
    const f = findIssues([step(2, { status: 6 }), FINAL]);
    expect(f).toHaveLength(1);
    expect(f[0]).toMatchObject({ kind: 'step_cancelled', severity: 'warning', detail: '' });
  });

  it('S6: статус 3 — не ошибка, любой иной статус (например 2) тоже не создаёт находок', () => {
    expect(findIssues([step(2, { status: 2 }), FINAL])).toEqual([]);
  });

  it('S7: detail — первая непустая строка, ANSI вырезан, лимит 200 + «…»', () => {
    const long = 'я'.repeat(300);
    const s = step(4, {
      step_type: 'ToolResult',
      status: 7,
      tool_result: res('c', 'run_command', { text: `\n\r\n  \u001b[31m${long}\u001b[0m\nвторая` }),
    });
    const [f] = findIssues([step(3, { tool_calls: [call('c', 'run_command')] }), s, FINAL]);
    expect(f.detail).toBe(`${'я'.repeat(200)}…`);
  });

  it('S8: ровно 200 символов — без многоточия', () => {
    const s = step(4, { step_type: 'ToolResult', status: 7, tool_result: res('c', 'run_command', { text: 'x'.repeat(200) }) });
    const [f] = findIssues([step(3, { tool_calls: [call('c', 'run_command')] }), s, FINAL]);
    expect(f.detail).toBe('x'.repeat(200));
  });

  it('S9: пустое имя инструмента — «инструмент»', () => {
    const s = step(4, { step_type: 'ToolResult', status: 7, tool_result: res('c', '', { text: 'e' }) });
    const f = findIssues([step(3, { tool_calls: [call('c', '')] }), s, FINAL]);
    expect(f[0].title).toBe('Ошибка инструмента инструмент');
  });
});

describe('циклы повторяющихся вызовов', () => {
  const run = (keys: Array<[string, Record<string, unknown>]>): DecodedStep[] => {
    const out: DecodedStep[] = [];
    keys.forEach(([tool, args], i) => out.push(...pair(i * 2, `c${i}`, tool, args)));
    out.push(FINAL);
    return out;
  };
  const A: [string, Record<string, unknown>] = ['view_file', { p: 'a' }];
  const B: [string, Record<string, unknown>] = ['view_file', { p: 'b' }];
  const C: [string, Record<string, unknown>] = ['run_command', { cmd: 'ls' }];
  const D: [string, Record<string, unknown>] = ['run_command', { cmd: 'pwd' }];

  it('L1: три одинаковых вызова подряд (через шаги с результатами) — одна находка', () => {
    const f = findIssues(run([A, A, A]));
    expect(f).toHaveLength(1);
    expect(f[0]).toMatchObject({
      kind: 'repeated_calls',
      severity: 'warning',
      stepIdx: 0,
      stepIdxs: [0, 2, 4],
      title: 'Повтор вызова view_file ×3',
    });
  });

  it('L2: два одинаковых подряд — это ещё не цикл', () => {
    expect(findIssues(run([A, A]))).toEqual([]);
  });

  it('L3: А,А,Б,А,А — серии по два, цикла нет', () => {
    expect(findIssues(run([A, A, B, A, A]))).toEqual([]);
  });

  it('L4: порядок ключей в аргументах не важен', () => {
    const f = findIssues(run([
      ['t', { a: 1, b: { x: 1, y: [1, { m: 1, n: 2 }] } }],
      ['t', { b: { y: [1, { n: 2, m: 1 }], x: 1 }, a: 1 }],
      ['t', { a: 1, b: { x: 1, y: [1, { m: 1, n: 2 }] } }],
    ]));
    expect(only(f, 'repeated_calls')).toHaveLength(1);
  });

  it('L5: различие в значении аргумента ломает повтор', () => {
    expect(only(findIssues(run([['t', { a: 1 }], ['t', { a: 2 }], ['t', { a: 1 }]])), 'repeated_calls')).toEqual([]);
  });

  it('L6: порядок элементов массива важен', () => {
    expect(only(findIssues(run([['t', { a: [1, 2] }], ['t', { a: [2, 1] }], ['t', { a: [1, 2] }]])), 'repeated_calls')).toEqual([]);
  });

  it('L7: одинаковые аргументы у разных инструментов — разные вызовы', () => {
    expect(only(findIssues(run([['t1', { a: 1 }], ['t2', { a: 1 }], ['t1', { a: 1 }]])), 'repeated_calls')).toEqual([]);
  });

  it('L8: цикл с периодом 2: А,Б,А,Б,А,Б', () => {
    const f = only(findIssues(run([A, B, A, B, A, B])), 'repeated_calls');
    expect(f).toHaveLength(1);
    expect(f[0].title).toBe('Цикл из 2 вызовов ×3');
    expect(f[0].stepIdx).toBe(0);
    expect(f[0].stepIdxs).toEqual([0, 2, 4, 6, 8, 10]);
  });

  it('L9: А,Б,А,Б — только два повтора, цикла нет', () => {
    expect(only(findIssues(run([A, B, A, B])), 'repeated_calls')).toEqual([]);
  });

  it('L10: цикл с периодом 3', () => {
    const f = only(findIssues(run([A, B, C, A, B, C, A, B, C])), 'repeated_calls');
    expect(f).toHaveLength(1);
    expect(f[0].title).toBe('Цикл из 3 вызовов ×3');
  });

  it('L11: период 4 не ищем', () => {
    expect(only(findIssues(run([A, B, C, D, A, B, C, D, A, B, C, D])), 'repeated_calls')).toEqual([]);
  });

  it('L12: три вызова внутри ОДНОГО шага модели — один шаг в stepIdxs', () => {
    const f = findIssues([
      step(1, { tool_calls: [call('a'), call('b'), call('c')] }),
      step(2, { step_type: 'ToolResult', tool_result: res('a') }),
      step(3, { step_type: 'ToolResult', tool_result: res('b') }),
      step(4, { step_type: 'ToolResult', tool_result: res('c') }),
      FINAL,
    ]);
    expect(f).toHaveLength(1);
    expect(f[0]).toMatchObject({ kind: 'repeated_calls', stepIdx: 1, stepIdxs: [1] });
  });

  it('L13: длинный цикл в 255 вызовов — одна находка ×255', () => {
    const f = only(findIssues(run(Array.from({ length: 255 }, () => A))), 'repeated_calls');
    expect(f).toHaveLength(1);
    expect(f[0].title).toBe('Повтор вызова view_file ×255');
    expect(f[0].stepIdxs).toHaveLength(255);
  });

  it('L14: серия А×4 и сразу Б×3 — две находки', () => {
    const f = only(findIssues(run([A, A, A, A, B, B, B])), 'repeated_calls');
    expect(f.map((x) => x.title)).toEqual(['Повтор вызова view_file ×4', 'Повтор вызова view_file ×3']);
    expect(f.map((x) => x.stepIdx)).toEqual([0, 8]);
  });

  it('L15: два отдельных цикла, между ними разные вызовы — упорядочены по шагу, id различаются', () => {
    const f = only(findIssues(run([A, A, A, C, D, B, B, B])), 'repeated_calls');
    expect(f).toHaveLength(2);
    expect(f[0].stepIdx).toBeLessThan(f[1].stepIdx);
    expect(new Set(f.map((x) => x.id)).size).toBe(2);
  });

  it('L16: хвост цикла после прерывания — ×3 + остаток А,Б не мешает', () => {
    const f = only(findIssues(run([A, B, A, B, A, B, A])), 'repeated_calls');
    expect(f).toHaveLength(1);
    expect(f[0].title).toBe('Цикл из 2 вызовов ×3');
    expect(f[0].stepIdxs).toEqual([0, 2, 4, 6, 8, 10, 12]);
  });

  it('L17: detail называет инструменты', () => {
    const f = only(findIssues(run([A, B, C, A, B, C, A, B, C])), 'repeated_calls')[0];
    expect(f.detail).toBe('Инструменты: view_file, run_command; вызовов подряд: 9');
  });

  it('L18: у цикла с периодом 1 detail называет один инструмент и длину', () => {
    const f = only(findIssues(run([A, A, A, A, A])), 'repeated_calls')[0];
    expect(f.detail).toBe('Инструменты: view_file; вызовов подряд: 5');
  });
});

describe('нет финального ответа', () => {
  it('N1: ни одного final_response — находка на последнем шаге', () => {
    const f = findIssues([step(0, { step_type: 'UserPrompt' }), step(7)]);
    expect(f).toHaveLength(1);
    expect(f[0]).toMatchObject({ kind: 'no_final_response', severity: 'warning', stepIdx: 7, title: 'Нет финального ответа', detail: 'Последний шаг: 7' });
  });

  it('N2: пустая или пробельная строка не считается ответом', () => {
    expect(kinds(findIssues([step(0, { final_response: '' }), step(1, { final_response: '  \n ' })]))).toEqual(['no_final_response']);
  });

  it('N3: хоть один настоящий ответ — находки нет (даже не на последнем шаге)', () => {
    expect(findIssues([step(0, { final_response: 'ok' }), step(1)])).toEqual([]);
  });
});

describe('вызов без результата', () => {
  it('R1: результат с тем же call_id закрывает вызов, даже если он в другом месте списка', () => {
    const f = findIssues([step(5, { step_type: 'ToolResult', tool_result: res('x') }), step(2, { tool_calls: [call('x')] }), FINAL]);
    expect(f).toEqual([]);
  });

  it('R2: результат другого call_id не закрывает', () => {
    const f = findIssues([step(1, { tool_calls: [call('x', 'run_command')] }), step(2, { step_type: 'ToolResult', tool_result: res('y') }), FINAL]);
    expect(f).toHaveLength(1);
    expect(f[0]).toMatchObject({ kind: 'call_without_result', severity: 'info', stepIdx: 1, title: 'Нет результата вызова run_command', detail: 'x' });
  });
});

describe('порядок, идентификаторы, чистота', () => {
  const mixed = (): DecodedStep[] => [
    step(3, { status: 7, tool_calls: [call('orph')] }),
    step(1, { status: 6 }),
    step(2, { step_type: 'ToolResult', tool_result: res('e', 'run_command', { exit_code: 2, text: 't' }) }),
    step(4),
  ];

  it('O1: внутри шага сначала error, потом warning, потом info; затем по возрастанию шагов', () => {
    const f = findIssues(mixed());
    expect(f.map((x) => [x.stepIdx, x.kind])).toEqual([
      [1, 'step_cancelled'],
      [2, 'command_failed'],
      [3, 'step_error'],
      [3, 'call_without_result'],
      [4, 'no_final_response'],
    ]);
  });

  it('O2: порядок входного массива не влияет на результат', () => {
    expect(findIssues([...mixed()].reverse())).toEqual(findIssues(mixed()));
  });

  it('O3: входной массив и шаги не изменяются', () => {
    const input = mixed();
    const snapshot = JSON.stringify(input);
    findIssues(input);
    expect(JSON.stringify(input)).toBe(snapshot);
    expect(input.map((s) => s.idx)).toEqual([3, 1, 2, 4]);
  });

  it('O4: идентификаторы уникальны и имеют вид «вид-шаг-номер»', () => {
    const f = findIssues(REAL);
    expect(new Set(f.map((x) => x.id)).size).toBe(f.length);
    expect(f.filter((x) => x.stepIdx === 12).map((x) => x.id)).toEqual([
      'call_without_result-12-0',
      'call_without_result-12-1',
      'call_without_result-12-2',
      'call_without_result-12-3',
    ]);
    expect(f.find((x) => x.kind === 'step_error')!.id).toBe('step_error-59-0');
  });

  it('O7: при равенстве шага и важности порядок по названию вида', () => {
    const s = step(4, { step_type: 'ToolResult', status: 6, tool_result: res('c', 'run_command', { exit_code: 2, text: 'x' }) });
    const f = findIssues([step(3, { tool_calls: [call('c', 'run_command')] }), s, FINAL]);
    expect(f.map((x) => x.kind)).toEqual(['command_failed', 'step_cancelled']);
  });

  it('O5: повторный вызов даёт тот же результат', () => {
    expect(JSON.stringify(findIssues(REAL))).toBe(JSON.stringify(findIssues(REAL)));
  });

  it('O6: stepIdxs всегда по возрастанию и содержит stepIdx', () => {
    for (const x of findIssues(REAL)) {
      expect([...x.stepIdxs].sort((a, b) => a - b)).toEqual(x.stepIdxs);
      expect(x.stepIdxs).toContain(x.stepIdx);
    }
  });
});

describe('сводки', () => {
  it('W1: worstSeverityByStep берёт худшую и отмечает все шаги цикла', () => {
    const steps = [
      step(1, { tool_calls: [call('a'), call('b'), call('c')] }),
      step(2, { step_type: 'ToolResult', status: 7, tool_result: res('a', 'view_file', { text: 'e' }) }),
      step(3, { step_type: 'ToolResult', tool_result: res('b') }),
      step(4, { step_type: 'ToolResult', tool_result: res('c') }),
      FINAL,
    ];
    const m = worstSeverityByStep(findIssues(steps));
    expect([...m.entries()].sort((a, b) => a[0] - b[0])).toEqual([
      [1, 'warning'],
      [2, 'error'],
    ]);
  });

  it('W5: цикл через несколько шагов отмечает каждый из его шагов, а не только первый', () => {
    const steps = [...pair(0, 'a'), ...pair(2, 'b'), ...pair(4, 'c'), FINAL];
    const m = worstSeverityByStep(findIssues(steps));
    expect([...m.keys()].sort((x, y) => x - y)).toEqual([0, 2, 4]);
    expect([...m.values()]).toEqual(['warning', 'warning', 'warning']);
  });

  it('W2: info не перебивает warning; шаги без находок отсутствуют', () => {
    const m = worstSeverityByStep(findIssues([step(1, { status: 6, tool_calls: [call('z')] }), FINAL]));
    expect(m.get(1)).toBe('warning');
    expect(m.has(9999)).toBe(false);
  });

  it('W3: пустой список — пустая карта', () => {
    expect(worstSeverityByStep([]).size).toBe(0);
  });

  it('W4: countBySeverity считает все три ключа, даже нулевые', () => {
    expect(countBySeverity([])).toEqual({ error: 0, warning: 0, info: 0 });
    expect(countBySeverity(findIssues(REAL))).toEqual({ error: 1, warning: 2, info: 8 });
  });
});
