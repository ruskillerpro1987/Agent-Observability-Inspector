// @vitest-environment jsdom
// Тесты карточки шага (шаг 2.3). Написаны верификатором; агент не имеет права их менять.
// Данные — реальные шаги сессии 7363ff4a (tests/fixtures/real_steps_7363ff4a.json) и синтетические границы.
import '../../../tests/_guard.mjs';
import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import type { DecodedStep, ToolResultInfo } from '../../types/domain';
import { realStep } from '../../../tests/_stream_helpers';
import { StepCard } from './StepCard';

afterEach(cleanup);

function step(over: Partial<DecodedStep> = {}): DecodedStep {
  return {
    idx: 7,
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

function result(over: Partial<ToolResultInfo> = {}): ToolResultInfo {
  return { call_id: 'call_1', tool_name: 'run_command', status: 3, text: 'ok', exit_code: null, file_range: null, ...over };
}

const card = (idx: number) => screen.getByRole('article', { name: `Шаг ${idx}` });
const expected = (v: unknown) => (typeof v === 'string' ? v : JSON.stringify(v, null, 2));

describe('StepCard: заголовок и статус', () => {
  it('C1: заголовок «Шаг N · тип · Статус», N берётся из idx шага', () => {
    render(<StepCard step={step({ idx: 123 })} />);
    const c = card(123);
    expect(within(c).getByText('Шаг 123')).toBeTruthy();
    expect(c.textContent).toContain('Ход модели');
    expect(c.textContent).toContain('Статус: выполнен');
  });

  it.each([
    ['UserPrompt', 'Промпт пользователя'],
    ['ModelTurn', 'Ход модели'],
    ['ToolResult', 'Результат инструмента'],
    ['IncomingMessage', 'Входящее сообщение'],
  ] as const)('C2: тип %s подписан «%s»', (t, label) => {
    render(<StepCard step={step({ step_type: t })} />);
    expect(card(7).querySelector('header')?.textContent).toContain(label);
  });

  it('C2b: неизвестный тип показывает свой номер', () => {
    render(<StepCard step={step({ step_type: { Unknown: 9 } })} />);
    expect(card(7).querySelector('header')?.textContent).toContain('Неизвестный тип (9)');
  });

  it.each([
    [3, 'выполнен'],
    [7, 'ошибка'],
    [6, 'отменён'],
    [42, 'статус 42'],
    [0, 'статус 0'],
  ])('C3: статус шага %i подписан «%s»', (status, label) => {
    render(<StepCard step={step({ status })} />);
    expect(card(7).querySelector('header')?.textContent).toContain(`Статус: ${label}`);
  });

  it('C3b: статус результата подписывается отдельно от статуса шага (реальный шаг 59: ошибка view_file)', () => {
    render(<StepCard step={realStep(59)} />);
    const c = card(59);
    expect(c.querySelector('header')?.textContent).toContain('Статус: ошибка');
    expect(within(within(c).getByRole('region', { name: 'Результат вызова' })).getByText('Статус результата: ошибка')).toBeTruthy();
  });

  it('C3c: реальный шаг 51: отменённая команда — статус «отменён», кода выхода нет', () => {
    render(<StepCard step={realStep(51)} />);
    const res = within(card(51)).getByRole('region', { name: 'Результат вызова' });
    expect(res.textContent).toContain('Статус результата: отменён');
    expect(res.textContent).not.toContain('Код выхода');
  });
});

describe('StepCard: промпт и ответ', () => {
  it('C4: текст промпта показан целиком в секции «Промпт»', () => {
    const text = 'Сделай  это\n  и вот это <b>не тег</b>';
    render(<StepCard step={step({ step_type: 'UserPrompt', user_prompt: text })} />);
    const sec = within(card(7)).getByRole('region', { name: 'Промпт' });
    expect(sec.querySelector('pre')?.textContent).toBe(text);
  });

  it('C4b: реальный шаг 0 (user_prompt = null): секции «Промпт» нет, карточка не падает', () => {
    render(<StepCard step={realStep(0)} />);
    const c = card(0);
    expect(c.textContent).toContain('Промпт пользователя');
    expect(within(c).queryByRole('region', { name: 'Промпт' })).toBeNull();
  });

  it('C4c: пустая строка в user_prompt — секция показывается (null и "" различаются)', () => {
    render(<StepCard step={step({ user_prompt: '' })} />);
    expect(within(card(7)).getByRole('region', { name: 'Промпт' })).toBeTruthy();
  });

  it('C5: финальный ответ реального шага 47 показан целиком, без усечения', () => {
    const s = realStep(47);
    expect((s.final_response ?? '').length).toBeGreaterThan(1000);
    render(<StepCard step={s} />);
    const sec = within(card(47)).getByRole('region', { name: 'Ответ модели' });
    expect(sec.querySelector('pre')?.textContent).toBe(s.final_response);
  });

  it('C5b: без финального ответа секции «Ответ модели» нет', () => {
    render(<StepCard step={realStep(1)} />);
    expect(within(card(1)).queryByRole('region', { name: 'Ответ модели' })).toBeNull();
  });

  it('C5c: размышления (thoughts) в карточку не попадают — это задача инспектора (шаг 2.4)', () => {
    const s = realStep(1);
    expect((s.thoughts ?? '').length).toBeGreaterThan(100);
    render(<StepCard step={s} />);
    expect(card(1).textContent).not.toContain((s.thoughts ?? '').slice(0, 60));
  });

  it('C6: HTML в тексте не превращается в разметку', () => {
    render(<StepCard step={step({ user_prompt: '<img src=x onerror=alert(1)>', final_response: '<b>жирный</b>' })} />);
    const c = card(7);
    expect(c.querySelector('img')).toBeNull();
    expect(c.querySelector('b')).toBeNull();
    expect(c.textContent).toContain('<img src=x onerror=alert(1)>');
    expect(c.textContent).toContain('<b>жирный</b>');
  });
});

describe('StepCard: вызовы инструментов', () => {
  it('C7: реальный шаг 18 — шесть вызовов показаны отдельными секциями с именем и call_id', () => {
    const s = realStep(18);
    expect(s.tool_calls).toHaveLength(6);
    render(<StepCard step={s} />);
    const secs = within(card(18)).getAllByRole('region', { name: 'Вызов инструмента' });
    expect(secs).toHaveLength(6);
    secs.forEach((sec, i) => {
      expect(sec.querySelector('h4')?.textContent).toBe(s.tool_calls[i].tool_name);
      expect(sec.querySelector('code')?.textContent).toBe(s.tool_calls[i].call_id);
    });
  });

  it.each([1, 12, 18])('C8: реальный шаг %i — каждый аргумент каждого вызова показан без потерь (ключ → значение)', (idx) => {
    const s = realStep(idx);
    render(<StepCard step={s} />);
    const secs = within(card(idx)).getAllByRole('region', { name: 'Вызов инструмента' });
    expect(secs).toHaveLength(s.tool_calls.length);
    s.tool_calls.forEach((call, i) => {
      const entries = Object.entries(call.arguments);
      const dts = Array.from(secs[i].querySelectorAll('dt'));
      const dds = Array.from(secs[i].querySelectorAll('dd'));
      expect(dts.map((d) => d.textContent)).toEqual(entries.map(([k]) => k));
      expect(dds.map((d) => d.querySelector('pre')?.textContent)).toEqual(entries.map(([, v]) => expected(v)));
    });
  });

  it('C9: реальный шаг 12 — вложенный объект ArtifactMetadata и булевы значения не теряются', () => {
    render(<StepCard step={realStep(12)} />);
    const secs = within(card(12)).getAllByRole('region', { name: 'Вызов инструмента' });
    const first = secs[0];
    const dd = (key: string) => {
      const dt = Array.from(first.querySelectorAll('dt')).find((d) => d.textContent === key);
      return dt?.nextElementSibling?.textContent;
    };
    expect(dd('Overwrite')).toBe('true');
    expect(dd('ArtifactMetadata')).toContain('"RequestFeedback": false');
    expect(dd('ArtifactMetadata')).toContain('"UserFacing": true');
  });

  it('C9b: false, 0, пустая строка и null показываются, а не пропадают', () => {
    render(
      <StepCard
        step={step({
          tool_calls: [{ call_id: 'c1', tool_name: 'run_command', arguments: { IsDaemon: false, Wait: 0, Empty: '', Nothing: null } }],
        })}
      />,
    );
    const sec = within(card(7)).getByRole('region', { name: 'Вызов инструмента' });
    expect(Array.from(sec.querySelectorAll('dt')).map((d) => d.textContent)).toEqual(['IsDaemon', 'Wait', 'Empty', 'Nothing']);
    expect(Array.from(sec.querySelectorAll('dd')).map((d) => d.textContent)).toEqual(['false', '0', '', 'null']);
  });

  it('C10: вызов без аргументов — «Без аргументов», списка нет', () => {
    render(<StepCard step={step({ tool_calls: [{ call_id: 'c1', tool_name: 'list_resources', arguments: {} }] })} />);
    const sec = within(card(7)).getByRole('region', { name: 'Вызов инструмента' });
    expect(sec.textContent).toContain('Без аргументов');
    expect(sec.querySelector('dl')).toBeNull();
  });

  it('C10b: длинный аргумент (CodeContent реального шага 12) не усекается', () => {
    const s = realStep(12);
    const code = String(s.tool_calls[0].arguments.CodeContent);
    expect(code.length).toBeGreaterThan(1000);
    render(<StepCard step={s} />);
    const sec = within(card(12)).getAllByRole('region', { name: 'Вызов инструмента' })[0];
    const dt = Array.from(sec.querySelectorAll('dt')).find((d) => d.textContent === 'CodeContent');
    expect(dt?.nextElementSibling?.textContent).toBe(code);
  });

  it('C11: у шага без вызовов и результата секций вызовов/результата нет', () => {
    render(<StepCard step={realStep(0)} />);
    expect(within(card(0)).queryByRole('region', { name: 'Вызов инструмента' })).toBeNull();
    expect(within(card(0)).queryByRole('region', { name: 'Результат вызова' })).toBeNull();
  });
});

describe('StepCard: результат вызова', () => {
  it('C12: реальный шаг 2 (view_file) — бейдж «1..154 из 154», имя инструмента, call_id', () => {
    render(<StepCard step={realStep(2)} />);
    const res = within(card(2)).getByRole('region', { name: 'Результат вызова' });
    expect(within(res).getByLabelText('Прочитанные строки').textContent).toBe('1..154 из 154');
    expect(res.querySelector('h4')?.textContent).toBe('view_file');
    expect(res.querySelector('code')?.textContent).toBe('call_1565415');
  });

  it('C12b: частичное чтение: 1..100 из 500 — бейдж показывает все три числа', () => {
    render(
      <StepCard
        step={step({
          step_type: 'ToolResult',
          tool_result: result({ tool_name: 'view_file', file_range: { start_line: 1, end_line: 100, total_lines: 500 } }),
        })}
      />,
    );
    expect(screen.getByLabelText('Прочитанные строки').textContent).toBe('1..100 из 500');
  });

  it('C12c: диапазон из середины файла: 201..300 из 900', () => {
    render(
      <StepCard
        step={step({ tool_result: result({ file_range: { start_line: 201, end_line: 300, total_lines: 900 } }) })}
      />,
    );
    expect(screen.getByLabelText('Прочитанные строки').textContent).toBe('201..300 из 900');
  });

  it('C13: без file_range бейджа нет (реальный шаг 23 — run_command)', () => {
    render(<StepCard step={realStep(23)} />);
    expect(screen.queryByLabelText('Прочитанные строки')).toBeNull();
  });

  it('C14: код выхода показывается, в том числе 0; для null его нет', () => {
    const { unmount } = render(<StepCard step={realStep(23)} />);
    expect(within(card(23)).getByText('Код выхода: 1')).toBeTruthy();
    unmount();
    render(<StepCard step={step({ tool_result: result({ exit_code: 0 }) })} />);
    expect(within(card(7)).getByText('Код выхода: 0')).toBeTruthy();
    cleanup();
    render(<StepCard step={realStep(2)} />);
    expect(card(2).textContent).not.toContain('Код выхода');
  });

  it('C15: длинный результат усечён до 300 символов с пометкой «Показано 300 из N символов» (реальный шаг 2)', () => {
    const s = realStep(2);
    const text = s.tool_result?.text ?? '';
    expect(text.length).toBe(11476);
    render(<StepCard step={s} />);
    const res = within(card(2)).getByRole('region', { name: 'Результат вызова' });
    expect(res.querySelector('pre')?.textContent).toBe(text.slice(0, 300));
    expect(res.textContent).toContain('Показано 300 из 11476 символов');
  });

  it('C15b: граница — ровно 300 символов показываются целиком без пометки, 301 — усечены', () => {
    const t300 = 'x'.repeat(299) + 'Z';
    const { unmount } = render(<StepCard step={step({ tool_result: result({ text: t300 }) })} />);
    let res = within(card(7)).getByRole('region', { name: 'Результат вызова' });
    expect(res.querySelector('pre')?.textContent).toBe(t300);
    expect(res.textContent).not.toContain('Показано');
    unmount();
    const t301 = t300 + 'Q';
    render(<StepCard step={step({ tool_result: result({ text: t301 }) })} />);
    res = within(card(7)).getByRole('region', { name: 'Результат вызова' });
    expect(res.querySelector('pre')?.textContent).toBe(t300);
    expect(res.textContent).toContain('Показано 300 из 301 символов');
  });

  it('C15c: короткий результат реального шага 13 показан целиком, без пометки', () => {
    const s = realStep(13);
    render(<StepCard step={s} />);
    const res = within(card(13)).getByRole('region', { name: 'Результат вызова' });
    expect(res.querySelector('pre')?.textContent).toBe(s.tool_result?.text);
    expect(res.textContent).not.toContain('Показано');
  });

  it('C15d: пустой текст результата не ломает карточку', () => {
    render(<StepCard step={step({ tool_result: result({ text: '' }) })} />);
    expect(within(card(7)).getByRole('region', { name: 'Результат вызова' }).querySelector('pre')?.textContent).toBe('');
  });
});
