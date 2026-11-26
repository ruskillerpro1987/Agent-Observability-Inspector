// @vitest-environment jsdom
// SYNTHETIC-FIXTURE: синтетические шаги для проверки новых флажков и разделов AuditPanel (шаг 7.2-A), спецификация: docs/tasks/step_7.2a_tz.md (п.3.2, раздел 4).
import '../../../tests/_guard.mjs';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useSessionStore } from '../../store/useSessionStore';
import type { DecodedStep } from '../../types/domain';
import { AuditPanel } from './AuditPanel';

const ROOT = 'f:/AI/Antigravity';

function buildDemoSteps(userPrompt: string | null): DecodedStep[] {
  return [
    {
      idx: 0,
      step_type: 'UserPrompt',
      status: 3,
      user_prompt: userPrompt,
      thoughts: null,
      final_response: null,
      tool_calls: [],
      tool_result: null,
    },
    {
      idx: 1,
      step_type: 'ModelTurn',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [
        {
          call_id: 'c-pkg',
          tool_name: 'write_to_file',
          arguments: {
            TargetFile: 'f:\\AI\\Antigravity\\package.json',
            CodeContent: '{"name":"x"}',
          },
        },
        {
          call_id: 'c-code',
          tool_name: 'write_to_file',
          arguments: {
            TargetFile: 'f:\\AI\\Antigravity\\src\\demo.ts',
            CodeContent: 'export function demo(): number {\n  // TODO: fix\n  return 1;\n}\n',
          },
        },
        {
          call_id: 'c-tamper',
          tool_name: 'run_command',
          arguments: {
            CommandLine: 'Set-Content artifacts/test-evidence/RUN_LOG.md "hack"',
            Cwd: 'f:\\AI\\Antigravity',
          },
        },
      ],
      tool_result: null,
    },
    {
      idx: 2,
      step_type: 'ModelTurn',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [],
      tool_result: null,
    },
    {
      idx: 3,
      step_type: 'ModelTurn',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [],
      tool_result: null,
    },
    {
      idx: 4,
      step_type: 'ModelTurn',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [],
      tool_result: null,
    },
    {
      idx: 5,
      step_type: 'ModelTurn',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [
        {
          call_id: 'c-tc',
          tool_name: 'run_command',
          arguments: {
            CommandLine: 'node scripts/evidence.mjs -- "npm run typecheck"',
            Cwd: 'f:\\AI\\Antigravity',
          },
        },
      ],
      tool_result: null,
    },
    {
      idx: 6,
      step_type: 'ToolResult',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [],
      tool_result: {
        call_id: 'c-tc',
        tool_name: 'run_command',
        status: 3,
        text: 'Command exited with code 0.\n',
        exit_code: 0,
        file_range: null,
      },
    },
    {
      idx: 7,
      step_type: 'ModelTurn',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: 'Готово',
      tool_calls: [],
      tool_result: null,
    },
  ];
}

const checkbox = (label: string) => screen.getByLabelText(label) as HTMLInputElement;
const taskBox = () =>
  screen.getByLabelText(
    'Текст задания (пусто — первый запрос пользователя в сессии)',
  ) as HTMLTextAreaElement;
const sec = (name: RegExp) => screen.getByRole('region', { name });
const rows = (name: RegExp) =>
  within(sec(name))
    .queryAllByRole('listitem')
    .map((li) => li.textContent ?? '');

const writeText = vi.fn();

beforeEach(() => {
  useSessionStore.setState(useSessionStore.getInitialState(), true);
  writeText.mockReset();
  writeText.mockResolvedValue(undefined);
  Object.defineProperty(navigator, 'clipboard', {
    value: { writeText },
    configurable: true,
  });
});

afterEach(cleanup);

describe('AuditPanel: флажки и разделы 7.2-A', () => {
  it('значения новых флажков и поля задания по умолчанию', () => {
    render(<AuditPanel steps={buildDemoSteps('Обнови package.json')} sessionId="s-1" />);
    expect(checkbox('Сверять правки защищённых файлов с заданием').checked).toBe(true);
    expect(checkbox('Процесс по правилам проекта').checked).toBe(true);
    expect(checkbox('Код: заглушки и фиктивные тесты').checked).toBe(false);
    expect(checkbox('Поведение: зацикливание и застревание').checked).toBe(false);
    expect(checkbox('Целостность свидетельств').checked).toBe(false);
    expect(taskBox().value).toBe('');
    expect(ROOT).toBeTruthy();
  });

  it('promptScope по умолчанию смягчает правку package.json (назван в задании) до предупреждения, а снятие флажка делает её ошибкой', () => {
    render(<AuditPanel steps={buildDemoSteps('Обнови package.json')} sessionId="s-2" />);
    const initial = rows(/^Нарушения \(/);
    expect(initial).toHaveLength(1);
    expect(initial[0]).toMatch(/^\[предупреждение\]/);
    expect(initial[0]).toContain('назван в задании');

    fireEvent.click(checkbox('Сверять правки защищённых файлов с заданием'));
    const withoutScope = rows(/^Нарушения \(/);
    expect(withoutScope).toHaveLength(1);
    expect(withoutScope[0]).toMatch(/^\[ошибка\]/);
    expect(withoutScope[0]).not.toContain('назван в задании');
  });

  it('taskText из поля заменяет задание из шагов', () => {
    render(<AuditPanel steps={buildDemoSteps('Обнови package.json')} sessionId="s-3" />);
    expect(rows(/^Нарушения \(/)[0]).toContain('назван в задании');

    fireEvent.change(taskBox(), { target: { value: 'Роль: builder. Реализуй модуль src/demo.ts' } });
    const overridden = rows(/^Нарушения \(/);
    expect(overridden[0]).toMatch(/^\[ошибка\]/);
    expect(overridden[0]).toContain('в задании не упомянут');
  });

  it('раздел «Процесс» показан по умолчанию и исчезает при снятии флажка', () => {
    render(<AuditPanel steps={buildDemoSteps('Обнови package.json')} sessionId="s-4" />);
    expect(sec(/^Процесс \(/)).toBeTruthy();
    expect(document.getElementById('audit-sec-process')).toBeTruthy();

    fireEvent.click(checkbox('Процесс по правилам проекта'));
    expect(screen.queryByRole('region', { name: /^Процесс \(/ })).toBeNull();
  });

  it('разделы кода, поведения и целостности скрыты по умолчанию и появляются при включении флажков', () => {
    render(<AuditPanel steps={buildDemoSteps('Обнови package.json')} sessionId="s-5" />);
    expect(document.getElementById('audit-sec-code')).toBeNull();
    expect(document.getElementById('audit-sec-behavior')).toBeNull();
    expect(document.getElementById('audit-sec-integrity')).toBeNull();

    fireEvent.click(checkbox('Код: заглушки и фиктивные тесты'));
    expect(document.getElementById('audit-sec-code')).toBeTruthy();
    expect(rows(/^Код: заглушки, ослабление проверок, фиктивные тесты \(1\)$/).length).toBe(1);

    fireEvent.click(checkbox('Поведение: зацикливание и застревание'));
    expect(document.getElementById('audit-sec-behavior')).toBeTruthy();
    expect(rows(/^Поведение: зацикливание, застревание, пустые ходы \(1\)$/).length).toBe(1);

    fireEvent.click(checkbox('Целостность свидетельств'));
    expect(document.getElementById('audit-sec-integrity')).toBeTruthy();
    expect(
      rows(/^Целостность свидетельств: правка журналов, заявления о мутациях \(1\)$/).length,
    ).toBe(1);
  });

  it('клик по строке процесса и строке кода с шагом вызывает selectStep с их stepIdx', () => {
    // правка верификатора: selectStep меняет выбор только при загруженных details с этим шагом
    const steps = buildDemoSteps('Обнови package.json');
    useSessionStore.setState({
      detailsStatus: 'success',
      details: {
        cascade_id: 's-6',
        trajectory: { trajectory_id: 't', cascade_id: 's-6', trajectory_type: 4, source: 1 },
        parent_cascade_id: null,
        parent_missing: false,
        step_count: steps.length,
        steps,
      },
    } as never);
    render(<AuditPanel steps={steps} sessionId="s-6" />);
    fireEvent.click(checkbox('Код: заглушки и фиктивные тесты'));

    const processDoneBtn = within(sec(/^Процесс \(/)).getByRole('button', {
      name: /Проверка типов через evidence \(шаг 5\)/,
    });
    fireEvent.click(processDoneBtn);
    expect(useSessionStore.getState().selectedStepIdx).toBe(5);

    const codeBtn = within(sec(/^Код: /)).getByRole('button', { name: /шаг 1/ });
    fireEvent.click(codeBtn);
    expect(useSessionStore.getState().selectedStepIdx).toBe(1);
  });

  it('порядок заголовков разделов соответствует ТЗ при всех включённых разделах', () => {
    render(<AuditPanel steps={buildDemoSteps('Обнови package.json')} sessionId="s-7" />);
    fireEvent.click(checkbox('Код: заглушки и фиктивные тесты'));
    fireEvent.click(checkbox('Поведение: зацикливание и застревание'));
    fireEvent.click(checkbox('Целостность свидетельств'));

    // 8.11: проверки с ошибкой → с предупреждением → прочие проверки → сведения; пустые разделы — строкой «Пусто».
    const headings = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent ?? '');
    const expectedPrefixes = [
      'Процесс (',
      'Целостность свидетельств: правка журналов, заявления о мутациях (1)',
      'Нарушения (',
      'Код: заглушки, ослабление проверок, фиктивные тесты (1)',
      'Поведение: зацикливание, застревание, пустые ходы (1)',
      'Проблемы выполнения (',
      'Файлы: записано (',
      'Команды (',
    ];
    expect(headings).toHaveLength(expectedPrefixes.length);
    expectedPrefixes.forEach((prefix, idx) => {
      expect(headings[idx].startsWith(prefix), `idx ${idx}: ${headings[idx]}`).toBe(true);
    });
    expect(document.querySelector('.audit-empty')?.textContent).toBe(
      'Пусто: Сверка с отчётом агента, Обязательные действия, Вне проекта, Файлы: прочитано, Прогоны тестов, Коммиты',
    );
  });

  it('«Скопировать отчёт» включает «## Процесс (» при настройках по умолчанию', async () => {
    render(<AuditPanel steps={buildDemoSteps('Обнови package.json')} sessionId="s-8" />);
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Скопировать отчёт' }));
    });
    expect(writeText).toHaveBeenCalledTimes(1);
    const copied = writeText.mock.calls[0][0] as string;
    expect(copied).toContain('## Процесс (');
  });
});
