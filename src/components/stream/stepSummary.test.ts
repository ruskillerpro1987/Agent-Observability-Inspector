import '../../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import { REAL_STEPS, realStep } from '../../../tests/_stream_helpers';
import type { DecodedStep, StepType, ToolCallInfo, ToolResultInfo } from '../../types/domain';
import {
  PATH_TOOLS,
  SUMMARY_MAX,
  TARGET_ARG,
  buildCallIndex,
  buildResultIndex,
  callLabel,
  callTarget,
  firstLine,
  shortPath,
  stepProblem,
  stepTypeShort,
  summaryOf,
} from './stepSummary';

function makeStep(over: Partial<DecodedStep> = {}): DecodedStep {
  return {
    idx: 0,
    step_type: 'ModelTurn',
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: null,
    tool_calls: [],
    tool_result: null,
    ...over,
  };
}

function makeCall(tool_name: string, args: Record<string, unknown> = {}, call_id = 'c1'): ToolCallInfo {
  return { call_id, tool_name, arguments: args };
}

function makeResult(over: Partial<ToolResultInfo> = {}): ToolResultInfo {
  return {
    call_id: 'c1',
    tool_name: 'run_command',
    status: 3,
    text: 'ok',
    exit_code: null,
    file_range: null,
    ...over,
  };
}

describe('stepSummary: константы', () => {
  it('SUMMARY_MAX, TARGET_ARG (12 записей) и PATH_TOOLS (9 записей)', () => {
    expect(SUMMARY_MAX).toBe(200);
    expect(TARGET_ARG).toEqual({
      read_file: 'Path',
      write_file: 'Path',
      edit_file: 'Path',
      view_file: 'AbsolutePath',
      view_file_outline: 'AbsolutePath',
      write_to_file: 'TargetFile',
      replace_file_content: 'TargetFile',
      multi_replace_file_content: 'TargetFile',
      list_dir: 'DirectoryPath',
      run_command: 'CommandLine',
      search_web: 'query',
      read_url_content: 'Url',
    });
    expect(Object.keys(TARGET_ARG)).toHaveLength(12);
    expect([...PATH_TOOLS].sort()).toEqual([
      'edit_file',
      'list_dir',
      'multi_replace_file_content',
      'read_file',
      'replace_file_content',
      'view_file',
      'view_file_outline',
      'write_file',
      'write_to_file',
    ]);
  });
});

describe('firstLine', () => {
  it('не-строка возвращает null', () => {
    expect(firstLine(undefined)).toBeNull();
    expect(firstLine(null)).toBeNull();
    expect(firstLine(42)).toBeNull();
    expect(firstLine(false)).toBeNull();
    expect(firstLine({ a: 'text' })).toBeNull();
    expect(firstLine(['text'])).toBeNull();
  });

  it('пустая строка и строки только из пробелов/переводов возвращают null', () => {
    expect(firstLine('')).toBeNull();
    expect(firstLine('   ')).toBeNull();
    expect(firstLine('\n\t \r\n  \n')).toBeNull();
  });

  it('пропускает ведущие пустые строки, убирает пробелы по краям и поддерживает CRLF', () => {
    expect(firstLine('\n  \n  привет  \nвторая')).toBe('привет');
    expect(firstLine('\r\n  \tпервая строка\r\nвторая')).toBe('первая строка');
  });
});

describe('shortPath', () => {
  it('сохраняет последние два сегмента через /, обрабатывает корни, хвосты и пустые разделители', () => {
    expect(shortPath('f:\\AI\\Antigravity\\src\\App.tsx')).toBe('src/App.tsx');
    expect(shortPath('F:/a.txt')).toBe('F:/a.txt');
    expect(shortPath('README.md')).toBe('README.md');
    expect(shortPath('src/components/')).toBe('src/components');
    expect(shortPath('\\\\')).toBe('\\\\');
    expect(shortPath('')).toBe('');
  });
});

describe('callTarget', () => {
  it.each([
    ['read_file', 'Path', 'src/a.ts'],
    ['write_file', 'Path', 'src/b.ts'],
    ['edit_file', 'Path', 'src/c.ts'],
    ['view_file', 'AbsolutePath', 'f:\\repo\\x.ts'],
    ['view_file_outline', 'AbsolutePath', 'f:\\repo\\y.ts'],
    ['write_to_file', 'TargetFile', 'f:\\repo\\z.ts'],
    ['replace_file_content', 'TargetFile', 'f:\\repo\\w.ts'],
    ['multi_replace_file_content', 'TargetFile', 'f:\\repo\\m.ts'],
    ['list_dir', 'DirectoryPath', 'f:\\repo\\dir'],
    ['run_command', 'CommandLine', 'npm test'],
    ['search_web', 'query', 'vitest mock'],
    ['read_url_content', 'Url', 'https://example.com'],
  ])('берёт главный аргумент для %s (%s)', (tool, key, val) => {
    expect(callTarget(makeCall(tool, { [key]: val, toolSummary: 'fallback' }))).toBe(val);
  });

  it('падает в toolSummary, если главный аргумент пустой, пробельный или не строка', () => {
    expect(callTarget(makeCall('read_file', { Path: '', toolSummary: 'Read config' }))).toBe('Read config');
    expect(callTarget(makeCall('read_file', { Path: '   \n ', toolSummary: 'Read config' }))).toBe('Read config');
    expect(callTarget(makeCall('read_file', { Path: 123, toolSummary: 'Read config' }))).toBe('Read config');
  });

  it('возвращает null, если нет ни главного аргумента, ни toolSummary', () => {
    expect(callTarget(makeCall('read_file', {}))).toBeNull();
    expect(callTarget(makeCall('read_file', { Path: '  ', toolSummary: '\n' }))).toBeNull();
    expect(callTarget(makeCall('unknown_tool', { foo: 'bar' }))).toBeNull();
  });

  it('многострочная команда берёт первую непустую строку', () => {
    expect(callTarget(makeCall('run_command', { CommandLine: '\n  echo 1\necho 2' }))).toBe('echo 1');
  });

  it('инструмент вне таблицы использует toolSummary', () => {
    expect(callTarget(makeCall('call_mcp_tool', { ServerName: 'x', toolSummary: 'Query docs' }))).toBe('Query docs');
  });

  it('ключи Object.prototype (toString, constructor) не считаются записями TARGET_ARG', () => {
    expect(callTarget(makeCall('toString', { toolSummary: 'Safe summary' }))).toBe('Safe summary');
    expect(callTarget(makeCall('constructor', {}))).toBeNull();
  });
});

describe('callLabel', () => {
  it('сокращает путь при short=true и оставляет полный при short=false', () => {
    const call = makeCall('view_file', { AbsolutePath: 'f:\\AI\\Antigravity\\src\\App.tsx' });
    expect(callLabel(call, true)).toBe('view_file src/App.tsx');
    expect(callLabel(call, false)).toBe('view_file f:\\AI\\Antigravity\\src\\App.tsx');
  });

  it('путь из toolSummary не считается путём и не сокращается при short=true', () => {
    expect(callLabel(makeCall('call_mcp_tool', { toolSummary: 'a/b/c/d.ts' }), true)).toBe('call_mcp_tool a/b/c/d.ts');
    expect(callLabel(makeCall('read_file', { Path: ' ', toolSummary: 'a/b/c/d.ts' }), true)).toBe(
      'read_file a/b/c/d.ts',
    );
  });

  it('команда не сокращается даже если похожа на путь', () => {
    expect(callLabel(makeCall('run_command', { CommandLine: 'cat f:\\a\\b\\c.txt' }), true)).toBe(
      'run_command cat f:\\a\\b\\c.txt',
    );
  });

  it('без цели возвращает только имя инструмента', () => {
    expect(callLabel(makeCall('list_resources', {}), true)).toBe('list_resources');
    expect(callLabel(makeCall('list_resources', {}), false)).toBe('list_resources');
  });
});

describe('buildCallIndex и buildResultIndex', () => {
  it('пропускает пустой call_id, сохраняет первый при дубле и использует step.idx вместо позиции', () => {
    const cEmpty = makeCall('read_file', { Path: 'e.ts' }, '');
    const cFirst = makeCall('read_file', { Path: 'first.ts' }, 'dup');
    const cSecond = makeCall('write_file', { Path: 'second.ts' }, 'dup');
    const cOther = makeCall('run_command', { CommandLine: 'ls' }, 'u1');

    const rEmpty = makeResult({ call_id: '', tool_name: 'read_file' });
    const rFirst = makeResult({ call_id: 'dup', tool_name: 'read_file', text: 'one' });
    const rSecond = makeResult({ call_id: 'dup', tool_name: 'write_file', text: 'two' });

    const steps: DecodedStep[] = [
      makeStep({ idx: 10, tool_calls: [cEmpty, cFirst] }),
      makeStep({ idx: 25, tool_calls: [cSecond, cOther] }),
      makeStep({ idx: 40, step_type: 'ToolResult', tool_result: rEmpty }),
      makeStep({ idx: 41, step_type: 'ToolResult', tool_result: rFirst }),
      makeStep({ idx: 42, step_type: 'ToolResult', tool_result: rSecond }),
    ];

    const calls = buildCallIndex(steps);
    expect(calls.size).toBe(2);
    expect(calls.has('')).toBe(false);
    expect(calls.get('dup')).toEqual({ stepIdx: 10, call: cFirst });
    expect(calls.get('u1')).toEqual({ stepIdx: 25, call: cOther });

    const results = buildResultIndex(steps);
    expect(results.size).toBe(1);
    expect(results.has('')).toBe(false);
    expect(results.get('dup')).toEqual({ stepIdx: 41, result: rFirst });
  });
});

describe('stepTypeShort', () => {
  it('переводит все известные и неизвестные типы шагов', () => {
    expect(stepTypeShort('UserPrompt')).toBe('Задание');
    expect(stepTypeShort('ModelTurn')).toBe('Модель');
    expect(stepTypeShort('ToolResult')).toBe('Результат');
    expect(stepTypeShort('IncomingMessage')).toBe('Сообщение');
    expect(stepTypeShort({ Unknown: 17 })).toBe('Тип 17');
    expect(stepTypeShort({ Custom: 'x' } as unknown as StepType)).toBe('Тип {"Custom":"x"}');
  });
});

describe('stepProblem', () => {
  it('распознаёт код выхода, статус результата и статус шага; код 0 — не проблема', () => {
    expect(stepProblem(makeStep({ status: 3, tool_result: makeResult({ exit_code: 0, status: 3 }) }))).toBeNull();
    expect(stepProblem(makeStep({ status: 3, tool_result: makeResult({ exit_code: 2, status: 3 }) }))).toEqual({
      kind: 'error',
      text: 'код 2',
    });
    expect(stepProblem(makeStep({ status: 3, tool_result: makeResult({ exit_code: null, status: 7 }) }))).toEqual({
      kind: 'error',
      text: 'ошибка',
    });
    expect(stepProblem(makeStep({ status: 3, tool_result: makeResult({ exit_code: null, status: 6 }) }))).toEqual({
      kind: 'cancelled',
      text: 'отменён',
    });
    expect(stepProblem(makeStep({ status: 7, tool_result: null }))).toEqual({
      kind: 'error',
      text: 'ошибка',
    });
    expect(stepProblem(makeStep({ status: 6, tool_result: null }))).toEqual({
      kind: 'cancelled',
      text: 'отменён',
    });
    expect(stepProblem(makeStep({ status: 3, tool_result: null }))).toBeNull();
  });

  it('соблюдает приоритет: exit_code важнее статуса результата, результат важнее статуса шага', () => {
    expect(stepProblem(makeStep({ status: 6, tool_result: makeResult({ exit_code: 127, status: 6 }) }))).toEqual({
      kind: 'error',
      text: 'код 127',
    });
    expect(stepProblem(makeStep({ status: 6, tool_result: makeResult({ exit_code: null, status: 7 }) }))).toEqual({
      kind: 'error',
      text: 'ошибка',
    });
  });
});

describe('summaryOf', () => {
  it('соблюдает приоритет 1–6: промпт → ответ → вызовы → результат → размышления → ""', () => {
    const calls = buildCallIndex([
      makeStep({ idx: 1, tool_calls: [makeCall('read_file', { Path: 'a/b/c.ts' }, 'cid')] }),
    ]);
    const base: DecodedStep = makeStep({
      user_prompt: 'P',
      final_response: 'F',
      tool_calls: [makeCall('write_file', { Path: 'x/y.ts' })],
      tool_result: makeResult({ call_id: 'cid', tool_name: 'read_file' }),
      thoughts: 'T',
    });

    expect(summaryOf(base, calls)).toBe('P');
    expect(summaryOf({ ...base, user_prompt: ' \n ' }, calls)).toBe('F');
    expect(summaryOf({ ...base, user_prompt: null, final_response: '' }, calls)).toBe('write_file x/y.ts');
    expect(summaryOf({ ...base, user_prompt: null, final_response: null, tool_calls: [] }, calls)).toBe(
      'read_file b/c.ts',
    );
    expect(
      summaryOf({ ...base, user_prompt: null, final_response: null, tool_calls: [], tool_result: null }, calls),
    ).toBe('Размышления: T');
    expect(makeStep()).toBeDefined();
    expect(summaryOf(makeStep(), calls)).toBe('');
  });

  it('для результата использует имя инструмента без calls или когда call_id не найден/пуст', () => {
    const calls = buildCallIndex([makeStep({ idx: 1, tool_calls: [makeCall('view_file', { AbsolutePath: 'a/b/c.ts' }, 'k1')] })]);
    const resStep = makeStep({ tool_result: makeResult({ call_id: 'k1', tool_name: 'view_file' }) });

    expect(summaryOf(resStep)).toBe('view_file');
    expect(summaryOf(resStep, calls)).toBe('view_file b/c.ts');
    expect(summaryOf(makeStep({ tool_result: makeResult({ call_id: 'missing', tool_name: 'list_dir' }) }), calls)).toBe(
      'list_dir',
    );
    expect(summaryOf(makeStep({ tool_result: makeResult({ call_id: '', tool_name: 'list_dir' }) }), calls)).toBe(
      'list_dir',
    );
  });

  it('пропускает вызовы с пустым tool_name', () => {
    const s = makeStep({
      tool_calls: [makeCall('', { Path: 'a.ts' }), makeCall('read_file', { Path: 'src/x.ts' })],
    });
    expect(summaryOf(s)).toBe('read_file src/x.ts');
  });

  it('обрезает итог ровно на SUMMARY_MAX (200/201), включая приставку «Размышления: »', () => {
    const prefix = 'Размышления: ';
    const exactLen = SUMMARY_MAX - prefix.length;
    const s200 = makeStep({ thoughts: 'а'.repeat(exactLen) });
    expect(summaryOf(s200)).toHaveLength(200);
    expect(summaryOf(s200)).toBe(`${prefix}${'а'.repeat(exactLen)}`);

    const s201 = makeStep({ thoughts: 'б'.repeat(exactLen + 1) });
    expect(summaryOf(s201)).toHaveLength(201);
    expect(summaryOf(s201)).toBe(`${prefix}${'б'.repeat(exactLen)}…`);
  });

  it('не мутирует переданный шаг', () => {
    const s = Object.freeze(
      makeStep({
        final_response: 'ответ\nдальше',
        tool_calls: Object.freeze([Object.freeze(makeCall('read_file', Object.freeze({ Path: 'a/b.ts' })))]) as never,
      }),
    ) as DecodedStep;
    expect(() => summaryOf(s)).not.toThrow();
  });

  it('реальные шаги 7363ff4a (1, 2, 23, 51) с индексом вызовов', () => {
    const calls = buildCallIndex(REAL_STEPS);
    expect(summaryOf(realStep(1), calls)).toBe(
      'view_file Antigravity/PROJECT_RULES.md, view_file orchestration/SKILL.md',
    );
    expect(summaryOf(realStep(2), calls)).toBe('view_file Antigravity/PROJECT_RULES.md');
    expect(summaryOf(realStep(23), calls)).toBe('run_command Get-Item "non_existent_file_test_error_12345.xyz"');
    expect(summaryOf(realStep(51), calls)).toBe('run_command');
  });
});
