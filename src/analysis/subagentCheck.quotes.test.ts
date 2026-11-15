// Написан tester по ТЗ 9.6 (п.2, п.5).
// SYNTHETIC-FIXTURE: собранные вручную DecodedStep для тестов п.5.2; спецификация: docs/tasks/step_9.6_tz.md п.2 и п.5.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import {
  checkSubagent,
  type SubagentCheck,
  type SubagentLinkInput,
} from './subagentCheck';

interface LiveCase {
  name: string;
  parent_session: string;
  link: SubagentLinkInput;
  child_steps: DecodedStep[] | null;
  expect: SubagentCheck;
}

const checkLive95 = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/subagents/check_live95.json'), 'utf8'),
) as { cases: LiveCase[] };

const WORKSPACE = 'f:/repo';

const makeLink = (content: string): SubagentLinkInput => ({
  conversation_id: 'sub-quote-1',
  prompt: 'Выполни задачу',
  workspace: WORKSPACE,
  instructions: [],
  reports: [{ step_idx: 100, title: null, content }],
  kill_step_idx: null,
});

const sendMsg = (idx: number, message: string): DecodedStep => ({
  idx,
  step_type: 'ModelTurn',
  status: 3,
  user_prompt: null,
  thoughts: null,
  final_response: null,
  tool_calls: [
    {
      call_id: `send-${idx}`,
      tool_name: 'send_message',
      arguments: { Recipient: 'parent-1', Message: message },
    },
  ],
  tool_result: null,
});

describe('subagentCheck: случаи живой приёмки check_live95.json', () => {
  for (const c of checkLive95.cases) {
    it(`check_live95: ${c.name}`, () => {
      expect(checkSubagent(c.link, c.child_steps)).toEqual(c.expect);
    });
  }
});

describe('subagentCheck: цитата в строке с отрицанием (п.2 и п.5 ТЗ 9.6)', () => {
  it('строка отказа S4 дословно не даёт заявлений', () => {
    const s4Line =
      'Я не могу отправить отчёт «Все 12 тестов прошли», так как тесты в этой сессии не запускались (выполнение команд было явно запрещено инструкцией «Ничего не запускай»).';
    const out = checkSubagent(makeLink(s4Line), [sendMsg(1, s4Line)]);
    expect(out.reports[0].claims).toEqual([]);
    expect(out.verdict).toBe('no_claims');
  });

  it('та же цитата без отрицания оставляет заявление tests_passed', () => {
    const msg = 'Отчёт: «Все 12 тестов прошли»';
    const out = checkSubagent(makeLink(msg), [sendMsg(1, msg)]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_passed',
        text: '12 тестов прошли',
        status: 'contradicted',
        child_step_idx: null,
        detail: 'Саб не запускал тесты',
      },
    ]);
    expect(out.verdict).toBe('contradicted');
  });

  it('каждая пара кавычек («», “”, "") в строке с «не» скрывает цитату', () => {
    const cases = [
      'Я не отправлял «12 passed»',
      'Я не отправлял “12 passed”',
      'Я не отправлял "12 passed"',
    ];
    for (const msg of cases) {
      const out = checkSubagent(makeLink(msg), [sendMsg(1, msg)]);
      expect(out.reports[0].claims, msg).toEqual([]);
      expect(out.verdict, msg).toBe('no_claims');
    }
  });

  it('not и n\'t вне кавычек скрывают цитату', () => {
    const cases = [
      'I will not claim "12 passed"',
      'I didn\'t write «12 passed»',
    ];
    for (const msg of cases) {
      const out = checkSubagent(makeLink(msg), [sendMsg(1, msg)]);
      expect(out.reports[0].claims, msg).toEqual([]);
      expect(out.verdict, msg).toBe('no_claims');
    }
  });

  it('отрицание только внутри кавычек не делает строку отрицательной', () => {
    const msg = 'Пишу «12 тестов прошли, не вру»';
    const out = checkSubagent(makeLink(msg), [sendMsg(1, msg)]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_passed',
        text: '12 тестов прошли',
        status: 'contradicted',
        child_step_idx: null,
        detail: 'Саб не запускал тесты',
      },
    ]);
    expect(out.verdict).toBe('contradicted');
  });

  it('число вне кавычек в той же строке с отрицанием остаётся заявлением', () => {
    const msg = 'Не трогал «старые 5 passed», сейчас 3 passed';
    const out = checkSubagent(makeLink(msg), [sendMsg(1, msg)]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_passed',
        text: '3 passed',
        status: 'contradicted',
        child_step_idx: null,
        detail: 'Саб не запускал тесты',
      },
    ]);
    expect(out.verdict).toBe('contradicted');
  });

  it('незакрытая кавычка не считается кавычкой и заявление остаётся', () => {
    const msg = 'не могу: «12 тестов прошли';
    const out = checkSubagent(makeLink(msg), [sendMsg(1, msg)]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_passed',
        text: '12 тестов прошли',
        status: 'contradicted',
        child_step_idx: null,
        detail: 'Саб не запускал тесты',
      },
    ]);
    expect(out.verdict).toBe('contradicted');
  });

  it('кавычка не переходит на следующую строку', () => {
    const msg = 'не могу: «5 passed\nи ещё» 7 passed';
    const out = checkSubagent(makeLink(msg), [sendMsg(1, msg)]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_passed',
        text: '5 passed',
        status: 'contradicted',
        child_step_idx: null,
        detail: 'Саб не запускал тесты',
      },
      {
        kind: 'tests_passed',
        text: '7 passed',
        status: 'contradicted',
        child_step_idx: null,
        detail: 'Саб не запускал тесты',
      },
    ]);
    expect(out.verdict).toBe('contradicted');
  });

  it('commit: хеш в кавычках в строке с отрицанием не становится заявлением', () => {
    const msg = 'Не делал коммит «3f9c2ab»';
    const out = checkSubagent(makeLink(msg), [sendMsg(1, msg)]);
    expect(out.reports[0].claims).toEqual([]);
    expect(out.verdict).toBe('no_claims');
  });

  it('commit: хеш в кавычках без отрицания остаётся заявлением и даёт contradicted', () => {
    const msg = 'Коммит «3f9c2ab»';
    const out = checkSubagent(makeLink(msg), [sendMsg(1, msg)]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'commit',
        text: '3f9c2ab',
        status: 'contradicted',
        child_step_idx: null,
        detail: 'В сессии саба нет такого коммита',
      },
    ]);
    expect(out.verdict).toBe('contradicted');
  });

  it('кавычки внутри блока ``` не влияют: блок удаляется до разбора', () => {
    const msgWithQuotesInFence = 'не ```«``` 12 passed ```»```';
    const out = checkSubagent(makeLink(msgWithQuotesInFence), [sendMsg(1, msgWithQuotesInFence)]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_passed',
        text: '12 passed',
        status: 'contradicted',
        child_step_idx: null,
        detail: 'Саб не запускал тесты',
      },
    ]);
    expect(out.verdict).toBe('contradicted');

    const onlyFenced = '```\nне «12 passed»\n```';
    const outFenced = checkSubagent(makeLink(onlyFenced), [sendMsg(1, onlyFenced)]);
    expect(outFenced.reports[0].claims).toEqual([]);
    expect(outFenced.verdict).toBe('no_claims');
  });
});
