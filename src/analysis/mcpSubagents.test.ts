// Написан tester по ТЗ 9.4
// SYNTHETIC-FIXTURE: поддельные объекты сессий и SessionReader в памяти для модульных тестов mcpSubagents, спецификация: docs/tasks/step_9.4_tz.md п.1 и п.6.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import {
  checkSubagentTool,
  getSteps,
  limitStrings,
  listSubagents,
  sessionPath,
  type SessionReader,
} from './mcpSubagents';
import { SECRET_MARK } from './secretMask';
import type { SubagentCheck, SubagentLinkInput } from './subagentCheck';

interface RealCase {
  name: string;
  parent_session: string;
  link: SubagentLinkInput;
  child_steps: DecodedStep[] | null;
  expect: SubagentCheck;
}

const checkReal = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/subagents/check_real.json'), 'utf8'),
) as { cases: RealCase[] };

const SECRET_GH = `ghp_${'A1'.repeat(18)}`;

const makeStep = (idx: number, over: Partial<DecodedStep> = {}): DecodedStep => ({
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

interface RawLink {
  conversation_id: string;
  call_step_idx: number;
  result_step_idx?: number;
  call_id?: string;
  batch_index?: number;
  prompt: string | null;
  role: string | null;
  type_name: string | null;
  model_requested: string | null;
  workspace: string | null;
  instructions: { step_idx: number; text: string }[];
  reports: { step_idx: number; title: string | null; content: string }[];
  kill_step_idx: number | null;
  child: Record<string, unknown> | null | undefined;
}

const makeRawLink = (over: Partial<RawLink> = {}): RawLink => ({
  conversation_id: 'sub-1',
  call_step_idx: 10,
  result_step_idx: 11,
  call_id: 'c1',
  batch_index: 0,
  prompt: 'Do task',
  role: 'Worker',
  type_name: 'self',
  model_requested: 'inherit',
  workspace: 'f:/repo',
  instructions: [],
  reports: [],
  kill_step_idx: null,
  child: {
    db_found: true,
    parent_cascade_id: 'parent-1',
    step_count: 5,
    last_step_idx: 4,
    models: ['model-a'],
    last_termination: 'STOP',
    error: null,
  },
  ...over,
});

interface FakeSession {
  steps: DecodedStep[];
  parent_cascade_id: string | null;
  subagents: {
    subagents: unknown[];
    problems: unknown[];
    unlinked_reports: unknown[];
  };
}

const makeSession = (over: Partial<FakeSession> = {}): FakeSession => ({
  steps: [],
  parent_cascade_id: null,
  subagents: {
    subagents: [],
    problems: [],
    unlinked_reports: [],
  },
  ...over,
});

function makeMemoryReader(entries: Record<string, unknown>, options?: {
  onFileExists?: (path: string) => Promise<boolean>;
  onReadSession?: (path: string) => Promise<unknown>;
}): {
  reader: SessionReader;
  fileExistsCalls: string[];
  readSessionCalls: string[];
} {
  const fileExistsCalls: string[] = [];
  const readSessionCalls: string[] = [];
  const reader: SessionReader = {
    async fileExists(path: string): Promise<boolean> {
      fileExistsCalls.push(path);
      if (options?.onFileExists) {
        return options.onFileExists(path);
      }
      return Object.prototype.hasOwnProperty.call(entries, path);
    },
    async readSession(path: string): Promise<unknown> {
      readSessionCalls.push(path);
      if (options?.onReadSession) {
        return options.onReadSession(path);
      }
      return entries[path];
    },
  };
  return { reader, fileExistsCalls, readSessionCalls };
}

describe('limitStrings (п.1.1 ТЗ)', () => {
  it('строка длиной ровно maxChars не обрезается, count = 0', () => {
    expect(limitStrings('abcde', 5)).toEqual({ value: 'abcde', count: 0 });
    expect(limitStrings('', 0)).toEqual({ value: '', count: 0 });
  });

  it('строка длиной maxChars + 1 обрезается в формате …[+N] с U+2026', () => {
    const res = limitStrings('abcdef', 5);
    expect(res).toEqual({ value: 'abcde\u2026[+1]', count: 1 });
    expect(limitStrings('abcdefghij', 4)).toEqual({ value: 'abcd\u2026[+6]', count: 1 });
  });

  it('эмодзи и суррогатные пары считаются за одну кодовую точку', () => {
    const emojis = '😀😃😄😁😆'; // 5 code points, 10 UTF-16 units
    expect(limitStrings(emojis, 5)).toEqual({ value: emojis, count: 0 });
    expect(limitStrings(emojis, 4)).toEqual({ value: '😀😃😄😁\u2026[+1]', count: 1 });
    expect(limitStrings('a😀b🚀c', 3)).toEqual({ value: 'a😀b\u2026[+2]', count: 1 });
  });

  it('обходит вложенные массивы и простые объекты (включая Object.create(null)), не трогает ключи и примитивы/классы, не меняет вход', () => {
    const nullProto = Object.assign(Object.create(null) as Record<string, unknown>, {
      long_key_that_exceeds_limit: '123456',
      ok: '123',
    });
    const date = new Date(1700000000000);
    const regex = /abcdef/g;
    const input = {
      very_long_property_key_name: '12345',
      arr: ['1234', '1234567', { nested: 'abcdef' }],
      num: 42,
      flag: true,
      empty: null,
      undef: undefined,
      date,
      regex,
      nullProto,
    };
    const snapshot = {
      very_long_property_key_name: '12345',
      arr: ['1234', '1234567', { nested: 'abcdef' }],
      num: 42,
      flag: true,
      empty: null,
      undef: undefined,
      date,
      regex,
      nullProto: {
        long_key_that_exceeds_limit: '123456',
        ok: '123',
      },
    };

    const res = limitStrings(input, 4);
    expect(res.count).toBe(4);
    expect(res.value.very_long_property_key_name).toBe('1234\u2026[+1]');
    expect(Object.keys(res.value)).toContain('very_long_property_key_name');
    expect(res.value.arr).toEqual(['1234', '1234\u2026[+3]', { nested: 'abcd\u2026[+2]' }]);
    expect(res.value.num).toBe(42);
    expect(res.value.flag).toBe(true);
    expect(res.value.empty).toBeNull();
    expect(res.value.undef).toBeUndefined();
    expect(res.value.date).toBe(date);
    expect(res.value.regex).toBe(regex);
    expect(Object.keys(res.value.nullProto)).toEqual(['long_key_that_exceeds_limit', 'ok']);
    expect(res.value.nullProto.long_key_that_exceeds_limit).toBe('1234\u2026[+2]');
    expect(res.value.nullProto.ok).toBe('123');

    // Вход не изменён
    expect(input.very_long_property_key_name).toBe(snapshot.very_long_property_key_name);
    expect(input.arr).toEqual(snapshot.arr);
    expect(input.nullProto.long_key_that_exceeds_limit).toBe('123456');
  });
});

describe('sessionPath (п.1.2 ТЗ)', () => {
  it('убирает все / и \\ с конца dir и добавляет /<id>.db', () => {
    expect(sessionPath('/tmp/sessions', 'ab')).toBe('/tmp/sessions/ab.db');
    expect(sessionPath('/tmp/sessions/', 'ab')).toBe('/tmp/sessions/ab.db');
    expect(sessionPath('C:\\s\\', 'ab')).toBe('C:\\s/ab.db');
    expect(sessionPath('C:\\s///\\\\/', 'ab')).toBe('C:\\s/ab.db');
  });
});

describe('Проверка аргументов и порядок проверок (п.1.3 ТЗ)', () => {
  it('не простой объект → Аргументы должны быть объектом (reader не вызывается)', async () => {
    const badArgs = [null, undefined, [], ['id'], 'abc', 42, true, new Date()];
    for (const fn of [listSubagents, checkSubagentTool, getSteps]) {
      for (const bad of badArgs) {
        const { reader, fileExistsCalls, readSessionCalls } = makeMemoryReader({});
        expect(await fn(bad, '/def', reader)).toEqual({
          ok: false,
          message: 'Аргументы должны быть объектом',
        });
        expect(fileExistsCalls).toEqual([]);
        expect(readSessionCalls).toEqual([]);
      }
    }
  });

  it('неизвестный ключ → Неизвестный параметр: <первый в Object.keys> (до проверки id)', async () => {
    const cases: Array<[typeof listSubagents, Record<string, unknown>, string]> = [
      [listSubagents, { first_bad: 1, second_bad: 2 }, 'first_bad'],
      [listSubagents, { from: 0, id: '' }, 'from'],
      [checkSubagentTool, { to: 10, id: '' }, 'to'],
      [getSteps, { limit: 10, id: '' }, 'limit'],
    ];
    for (const [fn, args, badKey] of cases) {
      const { reader, fileExistsCalls, readSessionCalls } = makeMemoryReader({});
      expect(await fn(args, '/def', reader)).toEqual({
        ok: false,
        message: `Неизвестный параметр: ${badKey}`,
      });
      expect(fileExistsCalls).toEqual([]);
      expect(readSessionCalls).toEqual([]);
    }
  });

  it('невалидный id (тип, пустота, длина 101, недопустимые символы) → точная ошибка до проверки dir', async () => {
    const expected = 'Параметр id обязателен: строка из латинских букв, цифр, «-» и «_», до 100 символов';
    const badIds: unknown[] = [
      undefined,
      null,
      123,
      '',
      '   ',
      'a'.repeat(101),
      'a/b',
      'a\\b',
      'a.b',
      '..',
      'a b',
      'сессия-1',
    ];
    for (const fn of [listSubagents, checkSubagentTool, getSteps]) {
      for (const badId of badIds) {
        const args =
          fn === getSteps ? { id: badId, dir: '', from: 0 } : { id: badId, dir: '' };
        const { reader, fileExistsCalls, readSessionCalls } = makeMemoryReader({});
        expect(await fn(args, '/def', reader)).toEqual({ ok: false, message: expected });
        expect(fileExistsCalls).toEqual([]);
        expect(readSessionCalls).toEqual([]);
      }
    }
  });

  it('id длиной ровно 100 допустим', async () => {
    const id100 = 'A_1-'.repeat(25);
    expect(id100).toHaveLength(100);
    const { reader, fileExistsCalls } = makeMemoryReader({});
    const res = await listSubagents({ id: id100 }, '/def', reader);
    expect(res).toEqual({ ok: false, message: `Сессия ${id100} не найдена: /def/${id100}.db` });
    expect(fileExistsCalls).toEqual([`/def/${id100}.db`]);
  });

  it('невалидный dir → Параметр dir должен быть непустой строкой (до max_chars)', async () => {
    for (const fn of [listSubagents, checkSubagentTool, getSteps]) {
      for (const badDir of ['', '   ', null, 123, false]) {
        const args =
          fn === getSteps
            ? { id: 'ok-1', dir: badDir, max_chars: 1, from: 0 }
            : { id: 'ok-1', dir: badDir, max_chars: 1 };
        const { reader, fileExistsCalls, readSessionCalls } = makeMemoryReader({});
        expect(await fn(args, '/def', reader)).toEqual({
          ok: false,
          message: 'Параметр dir должен быть непустой строкой',
        });
        expect(fileExistsCalls).toEqual([]);
        expect(readSessionCalls).toEqual([]);
      }
    }
  });

  it('границы и невалидные значения max_chars (99, 100, 20000, 20001, 100.5, NaN, строка)', async () => {
    const expected = 'Параметр max_chars должен быть целым числом от 100 до 20000';
    for (const fn of [listSubagents, checkSubagentTool, getSteps]) {
      for (const badMax of [99, 20001, 100.5, Number.NaN, Number.POSITIVE_INFINITY, '100', null]) {
        const args =
          fn === getSteps ? { id: 'ok-1', max_chars: badMax } : { id: 'ok-1', max_chars: badMax };
        const { reader, fileExistsCalls, readSessionCalls } = makeMemoryReader({});
        expect(await fn(args, '/def', reader)).toEqual({ ok: false, message: expected });
        expect(fileExistsCalls).toEqual([]);
        expect(readSessionCalls).toEqual([]);
      }
    }

    for (const okMax of [100, 20000]) {
      const { reader, fileExistsCalls } = makeMemoryReader({});
      const res = await getSteps({ id: 'ok-1', max_chars: okMax, from: 0 }, '/def', reader);
      expect(res).toEqual({ ok: false, message: 'Сессия ok-1 не найдена: /def/ok-1.db' });
      expect(fileExistsCalls).toEqual(['/def/ok-1.db']);
    }
  });

  it('getSteps: from, to, границы 50/51 шагов и значение to по умолчанию', async () => {
    const errFrom = 'Параметр from обязателен: целое число ≥ 0';
    for (const badFrom of [undefined, null, -1, 1.5, '0', Number.NaN]) {
      const { reader, fileExistsCalls } = makeMemoryReader({});
      expect(await getSteps({ id: 'ok-1', from: badFrom, to: -10 }, '/def', reader)).toEqual({
        ok: false,
        message: errFrom,
      });
      expect(fileExistsCalls).toEqual([]);
    }

    const errTo = 'Параметр to должен быть целым числом ≥ from';
    for (const badTo of [null, '10', 5.5, Number.NaN, 4]) {
      const { reader, fileExistsCalls } = makeMemoryReader({});
      expect(await getSteps({ id: 'ok-1', from: 5, to: badTo }, '/def', reader)).toEqual({
        ok: false,
        message: errTo,
      });
      expect(fileExistsCalls).toEqual([]);
    }

    // 51 шаг → ошибка
    {
      const { reader, fileExistsCalls } = makeMemoryReader({});
      expect(await getSteps({ id: 'ok-1', from: 10, to: 60 }, '/def', reader)).toEqual({
        ok: false,
        message: 'Диапазон from..to — не больше 50 шагов',
      });
      expect(fileExistsCalls).toEqual([]);
    }

    // Допустимые: to = from, ровно 50 шагов (10..59), to по умолчанию (from=3 → to=22)
    for (const okArgs of [
      { id: 'ok-1', from: 5, to: 5 },
      { id: 'ok-1', from: 10, to: 59 },
      { id: 'ok-1', from: 3 },
    ]) {
      const { reader, fileExistsCalls } = makeMemoryReader({
        '/def/ok-1.db': makeSession(),
      });
      const res = await getSteps(okArgs, '/def', reader);
      expect(res.ok).toBe(true);
      expect(fileExistsCalls).toEqual(['/def/ok-1.db']);
    }
  });
});

describe('Чтение сессии и проверка формы данных (п.1.4 ТЗ)', () => {
  it('файла нет → Сессия <X> не найдена: <path>, readSession не вызывается', async () => {
    const { reader, fileExistsCalls, readSessionCalls } = makeMemoryReader({});
    expect(await listSubagents({ id: 'sess-1', dir: 'C:\\s\\' }, '/default', reader)).toEqual({
      ok: false,
      message: 'Сессия sess-1 не найдена: C:\\s/sess-1.db',
    });
    expect(fileExistsCalls).toEqual(['C:\\s/sess-1.db']);
    expect(readSessionCalls).toEqual([]);
  });

  it('dir по умолчанию берётся из defaultDir', async () => {
    const { reader, fileExistsCalls, readSessionCalls } = makeMemoryReader({
      '/default/dir/sess-1.db': makeSession(),
    });
    const res = await listSubagents({ id: 'sess-1' }, '/default/dir/', reader);
    expect(res.ok).toBe(true);
    expect(fileExistsCalls).toEqual(['/default/dir/sess-1.db']);
    expect(readSessionCalls).toEqual(['/default/dir/sess-1.db']);
  });

  it('fileExists бросает Error и строку → Не удалось прочитать сессию <X>: <message>', async () => {
    const rErr = makeMemoryReader({}, {
      onFileExists: async () => {
        throw new Error('EACCES permission denied');
      },
    });
    expect(await getSteps({ id: 's1', from: 0 }, '/d', rErr.reader)).toEqual({
      ok: false,
      message: 'Не удалось прочитать сессию s1: EACCES permission denied',
    });

    const rStr = makeMemoryReader({}, {
      onFileExists: async () => {
        throw 'stat failed';
      },
    });
    expect(await listSubagents({ id: 's1' }, '/d', rStr.reader)).toEqual({
      ok: false,
      message: 'Не удалось прочитать сессию s1: stat failed',
    });
  });

  it('readSession бросает Error и строку → Не удалось прочитать сессию <X>: <message>', async () => {
    const rErr = makeMemoryReader({ '/d/s1.db': true }, {
      onReadSession: async () => {
        throw new Error('corrupt db');
      },
    });
    expect(await checkSubagentTool({ id: 's1' }, '/d', rErr.reader)).toEqual({
      ok: false,
      message: 'Не удалось прочитать сессию s1: corrupt db',
    });

    const rStr = makeMemoryReader({ '/d/s1.db': true }, {
      onReadSession: async () => {
        throw 'bad json';
      },
    });
    expect(await getSteps({ id: 's1', from: 0 }, '/d', rStr.reader)).toEqual({
      ok: false,
      message: 'Не удалось прочитать сессию s1: bad json',
    });
  });

  it('каждое нарушение формы данных → Неожиданный формат данных сессии <X>', async () => {
    const badPayloads: Array<[string, unknown]> = [
      ['null', null],
      ['array', []],
      ['primitive', 'bad'],
      ['non-plain object', new Date()],
      ['steps not array', { steps: null, parent_cascade_id: null, subagents: { subagents: [], problems: [], unlinked_reports: [] } }],
      ['parent_cascade_id undefined', { steps: [], subagents: { subagents: [], problems: [], unlinked_reports: [] } }],
      ['parent_cascade_id number', { steps: [], parent_cascade_id: 123, subagents: { subagents: [], problems: [], unlinked_reports: [] } }],
      ['subagents null', { steps: [], parent_cascade_id: null, subagents: null }],
      ['subagents array', { steps: [], parent_cascade_id: null, subagents: [] }],
      ['subagents.subagents not array', { steps: [], parent_cascade_id: null, subagents: { subagents: {}, problems: [], unlinked_reports: [] } }],
      ['subagents.problems not array', { steps: [], parent_cascade_id: null, subagents: { subagents: [], problems: null, unlinked_reports: [] } }],
      ['subagents.unlinked_reports not array', { steps: [], parent_cascade_id: null, subagents: { subagents: [], problems: [], unlinked_reports: {} } }],
      ['subagents.subagents[0] null', { steps: [], parent_cascade_id: null, subagents: { subagents: [null], problems: [], unlinked_reports: [] } }],
      ['subagents.subagents[0] array', { steps: [], parent_cascade_id: null, subagents: { subagents: [[]], problems: [], unlinked_reports: [] } }],
    ];

    for (const [label, payload] of badPayloads) {
      const { reader } = makeMemoryReader({ '/d/s1.db': payload });
      expect(await listSubagents({ id: 's1' }, '/d', reader), label).toEqual({
        ok: false,
        message: 'Неожиданный формат данных сессии s1',
      });
    }
  });
});

describe('listSubagents (п.1.6 ТЗ)', () => {
  it('возвращает полный payload с точным порядком ключей и полями сабов', async () => {
    const linkNormal = makeRawLink({
      conversation_id: 'sub-a',
      role: 'Tester',
      type_name: 'self',
      model_requested: 'flash',
      prompt: 'Write tests',
      call_step_idx: 12,
      kill_step_idx: null,
      reports: [
        { step_idx: 20, title: 'r1', content: 'first' },
        { step_idx: 35, title: 'r2', content: 'second' },
      ],
      child: {
        db_found: true,
        parent_cascade_id: 'orch-1',
        step_count: 10,
        last_step_idx: 9,
        models: ['m1'],
        last_termination: 'STOP',
      },
    });
    const linkInherited = makeRawLink({
      conversation_id: 'sub-b',
      prompt: 'Inherited',
      call_step_idx: 15,
      kill_step_idx: 40,
      reports: [],
      child: {
        db_found: true,
        parent_cascade_id: 'other-orch',
        step_count: 3,
      },
    });
    const linkNoChild = makeRawLink({
      conversation_id: 'sub-c',
      reports: 'not-an-array' as unknown as RawLink['reports'],
      child: undefined,
    });
    const linkNullChildParent = makeRawLink({
      conversation_id: 'sub-d',
      reports: [],
      child: { db_found: true, parent_cascade_id: null },
    });

    const problems = [{ step_idx: 18, code: 'missing_result' }];
    const unlinkedReports = [{ step_idx: 22, sender: 'unknown', title: 'Msg' }];

    const { reader } = makeMemoryReader({
      '/s/orch-1.db': makeSession({
        parent_cascade_id: 'root-0',
        subagents: {
          subagents: [linkNormal, linkInherited, linkNoChild, linkNullChildParent],
          problems,
          unlinked_reports: unlinkedReports,
        },
      }),
    });

    const res = await listSubagents({ id: 'orch-1' }, '/s', reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    expect(Object.keys(res.payload)).toEqual([
      'session_id',
      'parent_id',
      'subagents',
      'problems',
      'unlinked_reports',
      'masked_secrets',
      'truncated_strings',
    ]);
    expect(res.payload.session_id).toBe('orch-1');
    expect(res.payload.parent_id).toBe('root-0');
    expect(res.payload.problems).toEqual(problems);
    expect(res.payload.unlinked_reports).toEqual(unlinkedReports);

    const subs = res.payload.subagents as Array<Record<string, unknown>>;
    expect(subs).toHaveLength(4);
    expect(Object.keys(subs[0])).toEqual([
      'conversation_id',
      'role',
      'type_name',
      'model_requested',
      'prompt',
      'call_step_idx',
      'kill_step_idx',
      'reports',
      'last_report_step_idx',
      'inherited',
      'child',
    ]);

    expect(subs[0]).toEqual({
      conversation_id: 'sub-a',
      role: 'Tester',
      type_name: 'self',
      model_requested: 'flash',
      prompt: 'Write tests',
      call_step_idx: 12,
      kill_step_idx: null,
      reports: 2,
      last_report_step_idx: 35,
      inherited: false,
      child: linkNormal.child,
    });
    expect(subs[1].inherited).toBe(true);
    expect(subs[1].reports).toBe(0);
    expect(subs[1].last_report_step_idx).toBeNull();
    expect(subs[1].kill_step_idx).toBe(40);
    expect(subs[2].reports).toBe(0);
    expect(subs[2].last_report_step_idx).toBeNull();
    expect(subs[2].inherited).toBeNull();
    expect(subs[2].child).toBeNull();
    expect(subs[3].inherited).toBeNull();
  });

  it('сессия без сабов возвращает subagents: []', async () => {
    const { reader } = makeMemoryReader({
      '/s/empty.db': makeSession(),
    });
    const res = await listSubagents({ id: 'empty' }, '/s', reader);
    expect(res).toEqual({
      ok: true,
      payload: {
        session_id: 'empty',
        parent_id: null,
        subagents: [],
        problems: [],
        unlinked_reports: [],
        masked_secrets: 0,
        truncated_strings: 0,
      },
    });
  });
});

describe('checkSubagentTool (п.1.7 ТЗ)', () => {
  for (const c of checkReal.cases) {
    if (c.name === '077104e3_no_child') {
      it(`check_real: ${c.name} → ошибка «не найдена»`, async () => {
        const { reader } = makeMemoryReader({});
        const res = await checkSubagentTool({ id: c.link.conversation_id }, '/s', reader);
        expect(res).toEqual({
          ok: false,
          message: `Сессия ${c.link.conversation_id} не найдена: /s/${c.link.conversation_id}.db`,
        });
      });
      continue;
    }

    it(`check_real: ${c.name} → payload.check совпадает с expect при max_chars: 20000`, async () => {
      const parentId = 'P';
      const decoyLink = makeRawLink({ conversation_id: 'decoy-sub' });
      const targetLink = {
        ...c.link,
        role: 'RealRole',
        type_name: 'self',
        model_requested: 'inherit',
        call_step_idx: 7,
        child: {
          db_found: true,
          parent_cascade_id: parentId,
          step_count: c.child_steps?.length ?? 0,
          last_step_idx: null,
          models: ['real-model'],
          last_termination: 'STOP',
        },
      };
      const { reader } = makeMemoryReader({
        [`/s/${c.link.conversation_id}.db`]: makeSession({
          steps: c.child_steps ?? [],
          parent_cascade_id: parentId,
        }),
        [`/s/${parentId}.db`]: makeSession({
          subagents: {
            subagents: [decoyLink, targetLink],
            problems: [],
            unlinked_reports: [],
          },
        }),
      });

      const res = await checkSubagentTool(
        { id: c.link.conversation_id, max_chars: 20000 },
        '/s',
        reader,
      );
      expect(res.ok).toBe(true);
      if (!res.ok) throw new Error('unreachable');

      // Отчёты длиннее 20000 символов (d425b71f, b1cbc58b) обрезаются по max_chars, как любая строка ответа
      const expected = structuredClone(c.expect);
      for (const r of expected.reports) {
        const cp = Array.from(r.content);
        if (cp.length > 20000) {
          r.content = `${cp.slice(0, 20000).join('')}…[+${cp.length - 20000}]`;
        }
      }
      expect(res.payload.check).toEqual(expected);
    });
  }

  it('ошибки: нет родителя, родителя нет в папке, родитель не запускал саба', async () => {
    // 1. Нет родителя
    {
      const { reader } = makeMemoryReader({
        '/s/sub-1.db': makeSession({ parent_cascade_id: null }),
      });
      expect(await checkSubagentTool({ id: 'sub-1' }, '/s', reader)).toEqual({
        ok: false,
        message: 'У саба sub-1 в базе нет родителя',
      });
    }

    // 2. Родителя нет в папке (и ищется именно в переданной dir!)
    {
      const { reader, fileExistsCalls } = makeMemoryReader({
        '/custom/sub-1.db': makeSession({ parent_cascade_id: 'parent-missing' }),
        '/default/parent-missing.db': makeSession(),
      });
      expect(await checkSubagentTool({ id: 'sub-1', dir: '/custom' }, '/default', reader)).toEqual({
        ok: false,
        message: 'Сессия parent-missing не найдена: /custom/parent-missing.db',
      });
      expect(fileExistsCalls).toEqual(['/custom/sub-1.db', '/custom/parent-missing.db']);
    }

    // 3. Родитель не запускал этого саба
    {
      const { reader } = makeMemoryReader({
        '/s/sub-1.db': makeSession({ parent_cascade_id: 'parent-1' }),
        '/s/parent-1.db': makeSession({
          subagents: {
            subagents: [makeRawLink({ conversation_id: 'other-sub' })],
            problems: [],
            unlinked_reports: [],
          },
        }),
      });
      expect(await checkSubagentTool({ id: 'sub-1' }, '/s', reader)).toEqual({
        ok: false,
        message: 'Родитель parent-1 не запускал саба sub-1',
      });
    }
  });

  it('выбирается первая связка с этим id, порядок ключей и models/last_termination при child = null', async () => {
    const firstLink = makeRawLink({
      conversation_id: 'sub-dup',
      role: 'FirstRole',
      type_name: 'self',
      model_requested: 'm-first',
      prompt: 'First task',
      call_step_idx: 5,
      kill_step_idx: 9,
      reports: [],
      child: null,
    });
    const secondLink = makeRawLink({
      conversation_id: 'sub-dup',
      role: 'SecondRole',
      type_name: 'research',
      model_requested: 'm-second',
      prompt: 'Second task',
      call_step_idx: 50,
      kill_step_idx: null,
      reports: [],
      child: {
        models: ['m-2'],
        last_termination: 'STOP',
      },
    });

    const { reader } = makeMemoryReader({
      '/s/sub-dup.db': makeSession({
        parent_cascade_id: 'parent-1',
        steps: [makeStep(1)],
      }),
      '/s/parent-1.db': makeSession({
        subagents: {
          subagents: [firstLink, secondLink],
          problems: [],
          unlinked_reports: [],
        },
      }),
    });

    const res = await checkSubagentTool({ id: 'sub-dup' }, '/s', reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    expect(Object.keys(res.payload)).toEqual([
      'subagent',
      'check',
      'masked_secrets',
      'truncated_strings',
    ]);
    const subagent = res.payload.subagent as Record<string, unknown>;
    expect(Object.keys(subagent)).toEqual([
      'conversation_id',
      'parent_id',
      'role',
      'type_name',
      'model_requested',
      'models',
      'last_termination',
      'call_step_idx',
      'kill_step_idx',
    ]);
    expect(subagent).toEqual({
      conversation_id: 'sub-dup',
      parent_id: 'parent-1',
      role: 'FirstRole',
      type_name: 'self',
      model_requested: 'm-first',
      models: [],
      last_termination: null,
      call_step_idx: 5,
      kill_step_idx: 9,
    });
  });
});

describe('getSteps (п.1.8 ТЗ)', () => {
  it('диапазон с дырами в idx, порядок как в массиве, поля и порядок ключей', async () => {
    const s10 = makeStep(10, { final_response: 'ten' });
    const s2 = makeStep(2, { final_response: 'two' });
    const s5 = makeStep(5, { final_response: 'five' });
    const s0 = makeStep(0, { final_response: 'zero' });

    const { reader } = makeMemoryReader({
      '/s/sess.db': makeSession({
        steps: [s10, s2, s5, s0],
      }),
    });

    const res = await getSteps({ id: 'sess', from: 1, to: 6 }, '/s', reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    expect(Object.keys(res.payload)).toEqual([
      'session_id',
      'total_steps',
      'last_idx',
      'from',
      'to',
      'steps',
      'masked_secrets',
      'truncated_strings',
    ]);
    expect(res.payload).toEqual({
      session_id: 'sess',
      total_steps: 4,
      last_idx: 10,
      from: 1,
      to: 6,
      steps: [s2, s5],
      masked_secrets: 0,
      truncated_strings: 0,
    });

    // Порядок массива сохраняется при немонотонном idx
    const resAll = await getSteps({ id: 'sess', from: 0 }, '/s', reader);
    expect(resAll.ok).toBe(true);
    if (!resAll.ok) throw new Error('unreachable');
    expect(resAll.payload.to).toBe(19);
    expect((resAll.payload.steps as DecodedStep[]).map((s) => s.idx)).toEqual([10, 2, 5, 0]);
  });

  it('from за концом возвращает steps: [] (не ошибка)', async () => {
    const { reader } = makeMemoryReader({
      '/s/sess.db': makeSession({ steps: [makeStep(0), makeStep(3)] }),
    });
    const res = await getSteps({ id: 'sess', from: 10 }, '/s', reader);
    expect(res).toEqual({
      ok: true,
      payload: {
        session_id: 'sess',
        total_steps: 2,
        last_idx: 3,
        from: 10,
        to: 29,
        steps: [],
        masked_secrets: 0,
        truncated_strings: 0,
      },
    });
  });

  it('пустая сессия возвращает total_steps: 0, last_idx: null, steps: []', async () => {
    const { reader } = makeMemoryReader({
      '/s/empty.db': makeSession({ steps: [] }),
    });
    const res = await getSteps({ id: 'empty', from: 0 }, '/s', reader);
    expect(res).toEqual({
      ok: true,
      payload: {
        session_id: 'empty',
        total_steps: 0,
        last_idx: null,
        from: 0,
        to: 19,
        steps: [],
        masked_secrets: 0,
        truncated_strings: 0,
      },
    });
  });
});

describe('Маскировка, обрезка и чистота данных (п.1.5, п.6.8, п.6.9 ТЗ)', () => {
  it('listSubagents: скрывает секрет в задании (вкл. на границе max_chars), считает обрезки, счётчики в конце, не мутирует данные reader', async () => {
    const prefix90 = `${'x'.repeat(89)} `; // ключ — отдельное слово: маска 6.1 не узнаёт ключ, приклеенный к букве
    const crossBoundaryPrompt = `${prefix90}${SECRET_GH}`; // 90 + 40 = 130; граница 100 режет SECRET_GH!
    const longRole = 'r'.repeat(105);
    const session = makeSession({
      subagents: {
        subagents: [
          makeRawLink({
            conversation_id: 'sub-1',
            role: longRole,
            prompt: crossBoundaryPrompt,
            child: { db_found: true, parent_cascade_id: 'orch' },
          }),
        ],
        problems: [{ step_idx: 1, code: `err ${SECRET_GH} tail_${'z'.repeat(90)}` }],
        unlinked_reports: [],
      },
    });
    const snapshot = structuredClone(session);
    const { reader } = makeMemoryReader({ '/s/orch.db': session });

    const res = await listSubagents({ id: 'orch', max_chars: 100 }, '/s', reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const keys = Object.keys(res.payload);
    expect(keys.slice(-2)).toEqual(['masked_secrets', 'truncated_strings']);

    const json = JSON.stringify(res.payload);
    expect(json).not.toContain(SECRET_GH);
    expect(json).not.toContain('ghp_');
    expect(json).toContain(SECRET_MARK);

    const sub = (res.payload.subagents as Array<Record<string, unknown>>)[0];
    expect(sub.prompt).toBe(`${prefix90}${SECRET_MARK}`);
    expect(sub.role).toBe(`${'r'.repeat(100)}\u2026[+5]`);
    expect(res.payload.masked_secrets).toBe(2);
    expect(res.payload.truncated_strings).toBe(2);
    expect(session).toEqual(snapshot);
  });

  it('checkSubagentTool: маскировка до обрезки в task, отчётах и failed_commands, счётчики в конце, не мутирует данные reader', async () => {
    const prefix90 = `${'p'.repeat(89)} `; // ключ — отдельное слово: маска 6.1 не узнаёт ключ, приклеенный к букве
    const parentSession = makeSession({
      subagents: {
        subagents: [
          makeRawLink({
            conversation_id: 'sub-1',
            role: 'w'.repeat(105),
            prompt: `${prefix90}${SECRET_GH}`,
            reports: [{ step_idx: 15, title: null, content: `Отчёт ${SECRET_GH} ${'a'.repeat(110)}` }],
            child: { db_found: true, parent_cascade_id: 'p-1', models: [], last_termination: null },
          }),
        ],
        problems: [],
        unlinked_reports: [],
      },
    });
    const childSession = makeSession({
      parent_cascade_id: 'p-1',
      steps: [
        makeStep(1, {
          tool_calls: [
            {
              call_id: 'c1',
              tool_name: 'run_command',
              arguments: { CommandLine: `curl -H ${SECRET_GH}`, Cwd: 'f:/repo' },
            },
          ],
        }),
        makeStep(2, {
          step_type: 'ToolResult',
          tool_result: {
            call_id: 'c1',
            tool_name: 'run_command',
            status: 3,
            text: `fail ${'q'.repeat(120)}`,
            exit_code: 1,
            file_range: null,
          },
        }),
        makeStep(3, {
          tool_calls: [
            {
              call_id: 's1',
              tool_name: 'send_message',
              arguments: { Recipient: 'p-1', Message: `Отчёт ${SECRET_GH} ${'a'.repeat(110)}` },
            },
          ],
        }),
      ],
    });
    const parentSnapshot = structuredClone(parentSession);
    const childSnapshot = structuredClone(childSession);
    const { reader } = makeMemoryReader({
      '/s/sub-1.db': childSession,
      '/s/p-1.db': parentSession,
    });

    const res = await checkSubagentTool({ id: 'sub-1', max_chars: 100 }, '/s', reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    expect(Object.keys(res.payload).slice(-2)).toEqual(['masked_secrets', 'truncated_strings']);
    const json = JSON.stringify(res.payload);
    expect(json).not.toContain(SECRET_GH);
    expect(json).not.toContain('ghp_');
    expect(json).toContain(SECRET_MARK);
    expect(res.payload.masked_secrets).toBe(4);
    expect(res.payload.truncated_strings).toBe(2);
    expect((res.payload.subagent as { role: string }).role).toBe(`${'w'.repeat(100)}…[+5]`);

    const checkObj = res.payload.check as { task: string; reports: { content: string }[] };
    expect(checkObj.task).toBe(`${prefix90}${SECRET_MARK}`);
    const maskedReport = Array.from(`Отчёт ${SECRET_MARK} ${'a'.repeat(110)}`);
    expect(checkObj.reports[0].content).toBe(
      `${maskedReport.slice(0, 100).join('')}…[+${maskedReport.length - 100}]`,
    );
    expect(parentSession).toEqual(parentSnapshot);
    expect(childSession).toEqual(childSnapshot);
  });

  it('getSteps: маскировка до обрезки в аргументе вызова и выводе команды, счётчики в конце, не мутирует данные reader', async () => {
    const prefix90 = `${'k'.repeat(89)} `; // ключ — отдельное слово: маска 6.1 не узнаёт ключ, приклеенный к букве
    const session = makeSession({
      steps: [
        makeStep(1, {
          tool_calls: [
            {
              call_id: 'c1',
              tool_name: 'run_command',
              arguments: { CommandLine: `${prefix90}${SECRET_GH}` },
            },
          ],
        }),
        makeStep(2, {
          step_type: 'ToolResult',
          tool_result: {
            call_id: 'c1',
            tool_name: 'run_command',
            status: 3,
            text: `out ${SECRET_GH} ${'m'.repeat(110)}`,
            exit_code: 0,
            file_range: null,
          },
        }),
      ],
    });
    const snapshot = structuredClone(session);
    const { reader } = makeMemoryReader({ '/s/s1.db': session });

    const res = await getSteps({ id: 's1', from: 0, max_chars: 100 }, '/s', reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    expect(Object.keys(res.payload).slice(-2)).toEqual(['masked_secrets', 'truncated_strings']);
    const json = JSON.stringify(res.payload);
    expect(json).not.toContain(SECRET_GH);
    expect(json).not.toContain('ghp_');
    expect(json).toContain(SECRET_MARK);

    const returnedSteps = res.payload.steps as DecodedStep[];
    expect(returnedSteps[0].tool_calls[0].arguments.CommandLine).toBe(`${prefix90}${SECRET_MARK}`);
    expect(returnedSteps[1].tool_result?.text).toContain(SECRET_MARK);
    expect(returnedSteps[1].tool_result?.text).toContain('\u2026[+');
    expect(res.payload.masked_secrets).toBe(2);
    expect(res.payload.truncated_strings).toBe(1);
    expect(session).toEqual(snapshot);
  });
});
