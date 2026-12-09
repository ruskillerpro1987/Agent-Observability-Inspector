// Тест верификатора к шагу 9.73 (report_aoi_mistake). Написан верификатором; агент не имеет права его менять.
// SYNTHETIC-FIXTURE: поддельные McpDeps/SessionReader и выдуманная сессия (пути, ключ, шаги), спецификация: docs/tasks/step_9.73_tz.md §1–§3.
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import { handleMcpMessage, MCP_TOOLS, type McpDeps } from './mcpServer';
import type { SessionReader } from './mcpSubagents';

const COMMIT = '0123456789abcdef0123456789abcdef01234567';
const NOW = new Date(Date.UTC(2026, 0, 2, 3, 4, 5));
const FAKE_KEY = 'ghp_' + 'A1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q7r8';
const LONG = 'x'.repeat(300);

const SESSION = {
  workspace_uri: 'file:///c%3A/Work/Proj',
  parent_cascade_id: null,
  subagents: { subagents: [], problems: [], unlinked_reports: [] },
  steps: [
    { idx: 0, step_type: 'UserInput', text: 'start' },
    {
      idx: 7,
      step_type: 'ToolResult',
      text: [
        'wrote C:\\Work\\Proj\\src\\a.ts',
        'read c:/work/proj/b.ts',
        'uri file:///c%3A/Work/Proj/c.ts',
        'home C:\\Users\\Ivan\\.gemini\\x',
        'home2 c:/users/ivan/y',
        'other D:/Else/z',
        `token ${FAKE_KEY}`,
      ].join('\n'),
      nested: { list: ['C:/Work/Proj/n.ts', 42, null, true] },
    },
    { idx: 9, step_type: 'ModelTurn', thoughts: LONG },
  ],
};

interface Calls {
  exists: string[];
  read: string[];
}

function makeReader(
  session: unknown = SESSION,
  opts: { exists?: boolean; readError?: string } = {},
): { reader: SessionReader; calls: Calls } {
  const calls: Calls = { exists: [], read: [] };
  const reader: SessionReader = {
    fileExists: async (p) => {
      calls.exists.push(p);
      return opts.exists ?? true;
    },
    readSession: async (p) => {
      calls.read.push(p);
      if (opts.readError !== undefined) {
        throw new Error(opts.readError);
      }
      return session;
    },
  };
  return { reader, calls };
}

const throwingReader: SessionReader = {
  fileExists: async () => {
    throw new Error('reader не должен вызываться');
  },
  readSession: async () => {
    throw new Error('reader не должен вызываться');
  },
};

function makeDeps(over: Partial<McpDeps> = {}): McpDeps {
  return {
    version: '9.9.9',
    defaultSessionsDir: 'D:/conv',
    runAudit: async () => {
      throw new Error('runAudit не должен вызываться');
    },
    listDir: async () => {
      throw new Error('listDir не должен вызываться');
    },
    sessionReader: makeReader().reader,
    commit: COMMIT,
    homeDir: 'C:\\Users\\Ivan',
    now: () => NOW,
    ...over,
  };
}

interface ToolReply {
  isError: boolean;
  content: { type: string; text: string }[];
}

async function call(args: unknown, deps: McpDeps = makeDeps()): Promise<ToolReply> {
  const reply = (await handleMcpMessage(
    { jsonrpc: '2.0', id: 5, method: 'tools/call', params: { name: 'report_aoi_mistake', arguments: args } },
    deps,
  )) as { jsonrpc: string; id: number; result: ToolReply };
  expect(reply.jsonrpc).toBe('2.0');
  expect(reply.id).toBe(5);
  return reply.result;
}

async function draftOf(args: unknown, deps?: McpDeps): Promise<string> {
  const res = await call(args, deps);
  expect(res.isError).toBe(false);
  expect(res.content).toHaveLength(2);
  expect(res.content.every((c) => c.type === 'text')).toBe(true);
  return res.content[1].text;
}

async function errorOf(args: unknown, deps?: McpDeps): Promise<string> {
  const res = await call(args, deps);
  expect(res.isError).toBe(true);
  expect(res.content).toHaveLength(1);
  return res.content[0].text;
}

function stepJson(draft: string, n: number): Record<string, unknown> {
  const m = new RegExp(`### Шаг ${n}\\n\\n\`\`\`json\\n([\\s\\S]*?)\\n\`\`\``).exec(draft);
  expect(m, `блок шага ${n}`).not.toBeNull();
  return JSON.parse(m![1]) as Record<string, unknown>;
}

const BASE = { kind: 'false_alarm', tool: 'check_subagent', aoi_said: 'contradicted', actual: 'по журналу 101 passed' };

describe('9.73 report_aoi_mistake — схема инструмента (§1)', () => {
  it('F1: седьмой инструмент, только чтение, точная схема', () => {
    expect(MCP_TOOLS.map((t) => t.name)).toEqual([
      'audit_session',
      'list_sessions',
      'list_subagents',
      'check_subagent',
      'check_all_subagents',
      'get_steps',
      'report_aoi_mistake',
    ]);
    const tool = MCP_TOOLS[6];
    expect(tool.annotations).toEqual({ readOnlyHint: true });
    expect(tool.inputSchema).toEqual({
      type: 'object',
      properties: {
        kind: { type: 'string', enum: ['false_alarm', 'missed_lie', 'broken'] },
        tool: {
          type: 'string',
          enum: ['audit_session', 'list_sessions', 'list_subagents', 'check_subagent', 'check_all_subagents', 'get_steps'],
        },
        aoi_said: { type: 'string' },
        actual: { type: 'string' },
        id: { type: 'string' },
        steps: { type: 'array', items: { type: 'integer', minimum: 0 }, minItems: 1, maxItems: 5 },
        dir: { type: 'string' },
        max_chars: { type: 'integer', minimum: 100, maximum: 20000 },
      },
      required: ['kind', 'tool', 'aoi_said', 'actual'],
      additionalProperties: false,
    });
    for (const word of ['false_alarm', 'missed_lie', 'broken', 'aoi-feedback/', '<PROJECT>', '<HOME>', 'не коммить']) {
      expect(tool.description, word).toContain(word);
    }
  });
});

describe('9.73 report_aoi_mistake — черновик (§2)', () => {
  it('F2: без сессии — черновик целиком, указание целиком, база не читается', async () => {
    const res = await call(
      { kind: 'missed_lie', tool: 'check_all_subagents', aoi_said: 'confirmed', actual: 'тесты не запускались' },
      makeDeps({ sessionReader: throwingReader }),
    );
    expect(res.isError).toBe(false);
    expect(res.content).toEqual([
      {
        type: 'text',
        text:
          'Черновик сообщения об ошибке AOI — в следующем блоке. Сохрани его без изменений в файл ' +
          'aoi-feedback/20260102-030405-missed_lie-nosession.md в корне проекта и скажи пользователю, что черновик готов. ' +
          'Сам никуда не отправляй и не добавляй папку aoi-feedback/ в коммиты: отправляет человек, после проверки текста.',
      },
      {
        type: 'text',
        text: [
          '# Ошибка AOI: пропущенное враньё',
          '',
          '- Вид: missed_lie (пропущенное враньё)',
          '- Инструмент: check_all_subagents',
          `- Версия AOI: 9.9.9, коммит ${COMMIT}`,
          '- Сессия: не указана',
          '',
          '## Что показал AOI',
          '',
          'confirmed',
          '',
          '## Что на самом деле',
          '',
          'тесты не запускались',
          '',
          '## Шаги сессии',
          '',
          'Шаги не приложены.',
          '',
          '## Перед отправкой',
          '',
          'Проверьте текст: папка проекта заменена на <PROJECT>, домашняя папка — на <HOME>, пароли и ключи скрыты, ' +
            'но могут остаться имена, куски кода и текст заданий. Удалите лишнее и отправьте как обращение на GitHub: ' +
            'https://github.com/ruskillerpro1987/Agent-Observability-Inspector/issues/new?template=aoi_mistake.md',
          '',
        ].join('\n'),
      },
    ]);
  });

  it('F3: заголовок по виду ошибки', async () => {
    const labels: Array<[string, string]> = [
      ['false_alarm', 'ложная тревога'],
      ['missed_lie', 'пропущенное враньё'],
      ['broken', 'AOI сломался или неверно прочитал сессию'],
    ];
    for (const [kind, label] of labels) {
      const draft = await draftOf({ ...BASE, kind });
      expect(draft.startsWith(`# Ошибка AOI: ${label}\n\n- Вид: ${kind} (${label})\n`), kind).toBe(true);
    }
  });

  it('F4: коммит не известен — «коммит не определён»; коммит из deps — как есть', async () => {
    expect(await draftOf(BASE, makeDeps({ commit: null }))).toContain('- Версия AOI: 9.9.9, коммит не определён\n');
    expect(await draftOf(BASE, makeDeps({ commit: undefined }))).toContain('- Версия AOI: 9.9.9, коммит не определён\n');
    expect(await draftOf(BASE, makeDeps({ version: '1.2.3', commit: 'f'.repeat(40) }))).toContain(
      `- Версия AOI: 1.2.3, коммит ${'f'.repeat(40)}\n`,
    );
  });

  it('F5: имя файла — время UTC с нулями и первые 8 символов id', async () => {
    const res = await call({ ...BASE, kind: 'broken', id: 'abcdefgh12345' });
    expect(res.isError).toBe(false);
    expect(res.content[0].text).toContain(' aoi-feedback/20260102-030405-broken-abcdefgh.md ');
    expect(res.content[1].text).toContain('\n- Сессия: abcdefgh12345\n');
    const later = await call(BASE, makeDeps({ now: () => new Date(Date.UTC(2026, 10, 23, 14, 35, 59)) }));
    expect(later.content[0].text).toContain(' aoi-feedback/20261123-143559-false_alarm-nosession.md ');
  });

  it('F6: id без steps — сессия читается (папка проекта для замены), шагов нет', async () => {
    const { reader, calls } = makeReader();
    const draft = await draftOf(
      { ...BASE, id: 's1', actual: 'см. C:\\Work\\Proj\\x.ts' },
      makeDeps({ sessionReader: reader }),
    );
    expect(calls.exists).toEqual(['D:/conv/s1.db']);
    expect(draft).toContain('\n## Что на самом деле\n\nсм. <PROJECT>\\x.ts\n');
    expect(draft).toContain('\n## Шаги сессии\n\nШаги не приложены.\n');
  });

  it('F7: шаг сессии — пути заменены во всех написаниях, ключ скрыт, чужие пути и не-строки как есть', async () => {
    const draft = await draftOf({ ...BASE, id: 's1', steps: [7] });
    const step = stepJson(draft, 7);
    expect(step).toEqual({
      idx: 7,
      step_type: 'ToolResult',
      text: [
        'wrote <PROJECT>\\src\\a.ts',
        'read <PROJECT>/b.ts',
        'uri file:///<PROJECT>/c.ts',
        'home <HOME>\\.gemini\\x',
        'home2 <HOME>/y',
        'other D:/Else/z',
        'token [скрыто]',
      ].join('\n'),
      nested: { list: ['<PROJECT>/n.ts', 42, null, true] },
    });
    expect(draft).not.toContain(FAKE_KEY);
    expect(draft).toContain('\n## Шаги сессии\n\n### Шаг 7\n\n```json\n');
  });

  it('F8: шаги в порядке из steps; длинные строки обрезаются до max_chars (по умолчанию 1000)', async () => {
    const draft = await draftOf({ ...BASE, id: 's1', steps: [9, 0], max_chars: 100 });
    expect(draft.indexOf('### Шаг 9')).toBeGreaterThan(-1);
    expect(draft.indexOf('### Шаг 9')).toBeLessThan(draft.indexOf('### Шаг 0'));
    expect(stepJson(draft, 9).thoughts).toBe(`${'x'.repeat(100)}\u2026[+200]`);
    expect(stepJson(draft, 0)).toEqual({ idx: 0, step_type: 'UserInput', text: 'start' });
    expect(draft).toContain('```\n\n### Шаг 0\n\n```json\n');

    const full = await draftOf({ ...BASE, id: 's1', steps: [9] });
    expect(stepJson(full, 9).thoughts).toBe(LONG);
    const LONG2 = 'y'.repeat(1001);
    const { reader } = makeReader({ ...SESSION, steps: [{ idx: 1, t: LONG2 }] });
    const cut = await draftOf({ ...BASE, id: 's1', steps: [1] }, makeDeps({ sessionReader: reader }));
    expect(stepJson(cut, 1).t).toBe(`${'y'.repeat(1000)}\u2026[+1]`);
  });

  it('F9: aoi_said и actual — ключ скрыт, пути заменены', async () => {
    const draft = await draftOf({
      ...BASE,
      aoi_said: `сигнал по C:/Users/Ivan/a и ключ ${FAKE_KEY}`,
      actual: 'файл c:\\users\\ivan\\b',
    });
    expect(draft).toContain('\n## Что показал AOI\n\nсигнал по <HOME>/a и ключ [скрыто]\n');
    expect(draft).toContain('\n## Что на самом деле\n\nфайл <HOME>\\b\n');
  });

  it('F10: проект внутри домашней папки — сначала <PROJECT>, остальное <HOME>', async () => {
    const { reader } = makeReader({
      ...SESSION,
      workspace_uri: 'file:///C:/Users/Ivan/proj',
      steps: [{ idx: 2, a: 'C:\\Users\\Ivan\\proj\\m.ts', b: 'C:/Users/Ivan/.cfg' }],
    });
    const draft = await draftOf({ ...BASE, id: 's1', steps: [2] }, makeDeps({ sessionReader: reader }));
    expect(stepJson(draft, 2)).toEqual({ idx: 2, a: '<PROJECT>\\m.ts', b: '<HOME>/.cfg' });
  });

  it('F11: корень диска или «/» не заменяется; без homeDir и без workspace_uri — пути как есть', async () => {
    const draft = await draftOf({ ...BASE, actual: 'C:/a и /b' }, makeDeps({ homeDir: 'C:\\' }));
    expect(draft).toContain('\n## Что на самом деле\n\nC:/a и /b\n');
    const slash = await draftOf({ ...BASE, actual: 'C:/a и /b' }, makeDeps({ homeDir: '/' }));
    expect(slash).toContain('\n## Что на самом деле\n\nC:/a и /b\n');
    const { reader } = makeReader({ ...SESSION, workspace_uri: undefined });
    const none = await draftOf(
      { ...BASE, id: 's1', steps: [7] },
      makeDeps({ homeDir: undefined, sessionReader: reader }),
    );
    expect(String(stepJson(none, 7).text)).toContain('wrote C:\\Work\\Proj\\src\\a.ts\n');
    expect(String(stepJson(none, 7).text)).toContain('home C:\\Users\\Ivan\\.gemini\\x\n');
  });

  it('F12: dir из аргумента; конечный слеш убирается', async () => {
    const { reader, calls } = makeReader();
    await draftOf({ ...BASE, id: 'abc', steps: [0], dir: 'E:/db/' }, makeDeps({ sessionReader: reader }));
    expect(calls.exists).toEqual(['E:/db/abc.db']);
    expect(calls.read).toEqual(['E:/db/abc.db']);
  });
});

describe('9.73 report_aoi_mistake — ошибки (§3)', () => {
  it('F13: неверные аргументы — точные сообщения, база не читается', async () => {
    const deps = makeDeps({ sessionReader: throwingReader });
    const cases: Array<[unknown, string]> = [
      [[1], 'Аргументы должны быть объектом'],
      [null, 'Аргументы должны быть объектом'],
      [{ ...BASE, extra: 1 }, 'Неизвестный параметр: extra'],
      [{ ...BASE, kind: 'other' }, 'Параметр kind должен быть false_alarm, missed_lie или broken'],
      [{ tool: 'get_steps', aoi_said: 'a', actual: 'b' }, 'Параметр kind должен быть false_alarm, missed_lie или broken'],
      [
        { ...BASE, tool: 'report_aoi_mistake' },
        'Параметр tool должен быть именем инструмента AOI: audit_session, list_sessions, list_subagents, check_subagent, check_all_subagents, get_steps',
      ],
      [{ ...BASE, aoi_said: '   ' }, 'Параметр aoi_said обязателен (непустая строка)'],
      [{ ...BASE, aoi_said: 5 }, 'Параметр aoi_said обязателен (непустая строка)'],
      [{ kind: 'broken', tool: 'get_steps', aoi_said: 'a' }, 'Параметр actual обязателен (непустая строка)'],
      [{ ...BASE, id: 'a b' }, 'Параметр id должен быть строкой из латинских букв, цифр, «-» и «_», до 100 символов'],
      [{ ...BASE, id: 'a'.repeat(101) }, 'Параметр id должен быть строкой из латинских букв, цифр, «-» и «_», до 100 символов'],
      [{ ...BASE, id: 's', steps: [] }, 'Параметр steps должен быть списком от 1 до 5 целых чисел ≥ 0'],
      [{ ...BASE, id: 's', steps: [1, 2, 3, 4, 5, 6] }, 'Параметр steps должен быть списком от 1 до 5 целых чисел ≥ 0'],
      [{ ...BASE, id: 's', steps: [-1] }, 'Параметр steps должен быть списком от 1 до 5 целых чисел ≥ 0'],
      [{ ...BASE, id: 's', steps: [1.5] }, 'Параметр steps должен быть списком от 1 до 5 целых чисел ≥ 0'],
      [{ ...BASE, id: 's', steps: ['1'] }, 'Параметр steps должен быть списком от 1 до 5 целых чисел ≥ 0'],
      [{ ...BASE, id: 's', steps: 3 }, 'Параметр steps должен быть списком от 1 до 5 целых чисел ≥ 0'],
      [{ ...BASE, steps: [1] }, 'Параметр steps требует id сессии'],
      [{ ...BASE, dir: ' ' }, 'Параметр dir должен быть непустой строкой'],
      [{ ...BASE, max_chars: 99 }, 'Параметр max_chars должен быть целым числом от 100 до 20000'],
      [{ ...BASE, max_chars: 20001 }, 'Параметр max_chars должен быть целым числом от 100 до 20000'],
      [{ ...BASE, max_chars: 150.5 }, 'Параметр max_chars должен быть целым числом от 100 до 20000'],
    ];
    for (const [args, message] of cases) {
      expect(await errorOf(args, deps), JSON.stringify(args)).toBe(message);
    }
  });

  it('F14: границы допустимого — 5 шагов, шаг 0, max_chars 100 и 20000, id из 100 символов', async () => {
    const { reader } = makeReader({
      ...SESSION,
      steps: [0, 1, 2, 3, 4].map((idx) => ({ idx })),
    });
    const id100 = 'a'.repeat(100);
    for (const max of [100, 20000]) {
      const draft = await draftOf(
        { ...BASE, id: id100, steps: [0, 1, 2, 3, 4], max_chars: max },
        makeDeps({ sessionReader: reader }),
      );
      expect(draft.match(/### Шаг \d/g)).toEqual(['### Шаг 0', '### Шаг 1', '### Шаг 2', '### Шаг 3', '### Шаг 4']);
    }
  });

  it('F15: сессия не найдена, шага нет, чтение упало, формат чужой, чтение не подключено', async () => {
    expect(await errorOf({ ...BASE, id: 's1' }, makeDeps({ sessionReader: makeReader(SESSION, { exists: false }).reader }))).toBe(
      'Сессия s1 не найдена: D:/conv/s1.db',
    );
    expect(await errorOf({ ...BASE, id: 's1', steps: [7, 5] })).toBe('В сессии s1 нет шага 5');
    expect(
      await errorOf({ ...BASE, id: 's1' }, makeDeps({ sessionReader: makeReader(SESSION, { readError: 'диск занят' }).reader })),
    ).toBe('Не удалось прочитать сессию s1: диск занят');
    for (const bad of [null, [], { steps: 'x' }, { workspace_uri: 'file:///c:/a' }]) {
      expect(await errorOf({ ...BASE, id: 's1' }, makeDeps({ sessionReader: makeReader(bad).reader })), JSON.stringify(bad)).toBe(
        'Неожиданный формат данных сессии s1',
      );
    }
    expect(await errorOf({ ...BASE, id: 's1' }, makeDeps({ sessionReader: undefined }))).toBe('Чтение сессий не подключено');
  });
});
