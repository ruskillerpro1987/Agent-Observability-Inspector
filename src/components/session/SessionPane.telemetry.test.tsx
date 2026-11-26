// @vitest-environment jsdom
// Интеграционные тесты подключения TelemetryHeader в SessionPane (шаг 5.2-B, п.1 и п.4 ТЗ).
import '../../../tests/_guard.mjs';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import fixture from '../../../tests/fixtures/telemetry/telemetry_rows.json';
import { useSessionStore } from '../../store/useSessionStore';
import type { SessionDetails } from '../../types/sessions';
import type { ModelCall, SessionTelemetry } from '../../types/telemetry';
import { SessionPane } from './SessionPane';

vi.mock('../stream/StepStream', () => ({
  StepStream: () => <div role="list" aria-label="Лента шагов" data-testid="stream" />,
}));
vi.mock('../audit/AuditPanel', () => ({
  AuditPanel: ({ steps, sessionId }: { steps: unknown[]; sessionId: string }) => (
    <div data-testid="audit" data-sid={sessionId} data-n={steps.length} />
  ),
}));
vi.mock('../diff/FilesPanel', () => ({
  FilesPanel: ({ cascadeId, stepIdxs }: { cascadeId: string; stepIdxs: number[] }) => (
    <div data-testid="files-panel" data-cascade-id={cascadeId} data-step-idxs={JSON.stringify(stepIdxs)} />
  ),
}));

const NBSP = '\u00A0';
const EXACT = { normalizer: (s: string) => s };
const SID = '7363ff4a-5f34-40b5-85c8-0b899c254816';

function buildRealTelemetry7363(): SessionTelemetry {
  const db = fixture.fixture_db_7363ff4a;
  const row0 = fixture.gen_metadata[6];
  const e0 = row0.expected;
  const firstCall: ModelCall = {
    gen_idx: row0.origin.gen_metadata_idx,
    step_indices: [...e0.step_indices],
    model: {
      display_name: e0.display_name,
      response_model: e0.response_model,
      model_enum: e0.model_enum,
      label: e0.response_model,
    },
    usage: { ...e0.usage },
    context: { ...e0.context },
    time_to_first_token_ms: e0.time_to_first_token_ms,
    streaming_duration_ms: e0.streaming_duration_ms,
    retries: e0.retries,
    error: e0.error,
  };
  const lastCall: ModelCall = {
    ...firstCall,
    gen_idx: db.last_call.gen_idx,
    step_indices: [...db.last_call.step_indices],
    context: { ...db.last_call.context },
  };
  // SYNTHETIC-FIXTURE: промежуточные gen_idx 1..21 для соответствия calls.length === gen_metadata_rows === 23 из fixture_db_7363ff4a.
  const middleCalls: ModelCall[] = Array.from({ length: db.gen_metadata_rows - 2 }, (_, i) => ({
    ...firstCall,
    gen_idx: i + 1,
    step_indices: [i + 4],
    context: null,
  }));

  return {
    calls: [firstCall, ...middleCalls, lastCall],
    executions: db.executions.map((e) => ({
      exec_idx: e.exec_idx,
      termination_reason: e.termination_reason,
      termination_name: 'EXECUTOR_TERMINATION_REASON_NO_TOOL_CALL',
      generator_invocations: e.generator_invocations,
      last_step_idx: e.last_step_idx,
      execution_error: e.execution_error,
    })),
    models: db.models.map((m) => ({
      label: m.label,
      calls: m.calls,
      usage: { ...db.totals },
    })),
    totals: { ...db.totals },
    calls_with_usage: db.calls_with_usage,
    compactions: [],
    undecoded: [],
  };
}

// SYNTHETIC-FIXTURE: телеметрия с кнопками шагов (compactions + executions) для проверки перехода из SessionPane (п.1, п.4 ТЗ).
function buildJumpTelemetry(): SessionTelemetry {
  const row0 = fixture.gen_metadata[6];
  const e0 = row0.expected;
  const call: ModelCall = {
    gen_idx: 0,
    step_indices: [...e0.step_indices],
    model: {
      display_name: e0.display_name,
      response_model: e0.response_model,
      model_enum: e0.model_enum,
      label: e0.response_model,
    },
    usage: { ...e0.usage },
    context: { ...e0.context },
    time_to_first_token_ms: e0.time_to_first_token_ms,
    streaming_duration_ms: e0.streaming_duration_ms,
    retries: e0.retries,
    error: e0.error,
  };
  return {
    calls: [call],
    executions: [
      {
        exec_idx: 0,
        termination_reason: 2,
        termination_name: 'EXECUTOR_TERMINATION_REASON_USER_CANCELED',
        generator_invocations: 1,
        last_step_idx: 5,
        execution_error: null,
      },
    ],
    models: [{ label: call.model.label, calls: 1, usage: { ...e0.usage } }],
    totals: { ...e0.usage },
    calls_with_usage: 1,
    compactions: [
      {
        gen_idx: 0,
        step_indices: [2, 999],
        truncation_reason: 1,
        estimated_tokens_used: 39058,
      },
    ],
    undecoded: [],
  };
}

function seedSession(stepIdxs: number[], telemetry?: SessionTelemetry): void {
  const steps = stepIdxs.map((idx) => ({ idx, tool_result: null })) as unknown as SessionDetails['steps'];
  useSessionStore.setState({
    detailsStatus: 'success',
    selectedStepIdx: null,
    details: {
      cascade_id: SID,
      trajectory: { trajectory_id: `t-${SID}`, cascade_id: SID, trajectory_type: 4, source: 1 },
      parent_cascade_id: null,
      parent_missing: false,
      step_count: steps.length,
      steps,
      ...(telemetry !== undefined ? { telemetry } : {}),
    },
  });
}

const pane = () => screen.getByRole('region', { name: 'Выбранная сессия' });
const telemetryRegion = () => within(pane()).getByRole('region', { name: 'Телеметрия модели' });
const viewBtn = (name: string) => screen.getByRole('button', { name });

beforeEach(() => {
  useSessionStore.setState(useSessionStore.getInitialState(), true);
});

afterEach(cleanup);

describe('SessionPane: шапка телеметрии (шаг 5.2-B)', () => {
  it('P1: шапка телеметрии видна во всех видах (Лента, Аудит, Файлы) между <dl> и переключателем вида', () => {
    seedSession([1, 2, 3, 102], buildRealTelemetry7363());
    render(<SessionPane />);

    const checkPosition = () => {
      const p = pane();
      const dl = p.querySelector('dl') as HTMLElement;
      const tel = telemetryRegion();
      const sw = screen.getByRole('group', { name: 'Вид сессии' });
      expect(dl.compareDocumentPosition(tel) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      expect(tel.compareDocumentPosition(sw) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      expect(within(tel).getByText('Модели: gemini-3.8-flash-n (23)', EXACT)).toBeTruthy();
    };

    checkPosition();
    expect(screen.getByTestId('stream')).toBeTruthy();

    fireEvent.click(viewBtn('Аудит'));
    checkPosition();
    expect(screen.getByTestId('audit')).toBeTruthy();

    fireEvent.click(viewBtn('Файлы'));
    checkPosition();
    expect(screen.getByTestId('files-panel')).toBeTruthy();
  });

  it('P2: при отсутствии details.telemetry показывается «Нет данных телеметрии»', () => {
    seedSession([1, 2], undefined);
    render(<SessionPane />);

    const tel = telemetryRegion();
    expect(tel.textContent).toBe('Нет данных телеметрии');
  });

  it('P3: нажатие кнопки шага из вида «Аудит» переключает на «Лента» и выставляет selectedStepIdx в сторе', () => {
    seedSession([1, 2, 5], buildJumpTelemetry());
    render(<SessionPane />);

    fireEvent.click(viewBtn('Аудит'));
    expect(screen.getByTestId('audit')).toBeTruthy();
    expect(viewBtn('Аудит').getAttribute('aria-pressed')).toBe('true');
    expect(useSessionStore.getState().selectedStepIdx).toBeNull();

    const stepBtn = within(telemetryRegion()).getByRole('button', { name: 'шаг 5' });
    fireEvent.click(stepBtn);

    expect(viewBtn('Лента').getAttribute('aria-pressed')).toBe('true');
    expect(viewBtn('Аудит').getAttribute('aria-pressed')).toBe('false');
    expect(screen.getByTestId('stream')).toBeTruthy();
    expect(screen.queryByTestId('audit')).toBeNull();
    expect(useSessionStore.getState().selectedStepIdx).toBe(5);
  });

  it('P4: нажатие кнопки шага из вида «Файлы» тоже переключает на «Лента» и выставляет selectedStepIdx; отсутствующий шаг disabled', () => {
    seedSession([1, 2, 5], buildJumpTelemetry());
    render(<SessionPane />);

    fireEvent.click(viewBtn('Файлы'));
    expect(screen.getByTestId('files-panel')).toBeTruthy();

    const missingBtn = within(telemetryRegion()).getByRole('button', {
      name: 'шаг 999',
    }) as HTMLButtonElement;
    expect(missingBtn.disabled).toBe(true);
    expect(missingBtn.getAttribute('title')).toBe('шага нет в сессии');
    fireEvent.click(missingBtn);
    expect(viewBtn('Файлы').getAttribute('aria-pressed')).toBe('true');
    expect(useSessionStore.getState().selectedStepIdx).toBeNull();

    const validBtn = within(telemetryRegion()).getByRole('button', { name: 'шаг 2' });
    fireEvent.click(validBtn);
    expect(viewBtn('Лента').getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByTestId('stream')).toBeTruthy();
    expect(useSessionStore.getState().selectedStepIdx).toBe(2);
  });

  it('P5: настоящие данные fixture_db_7363ff4a в SessionPane показывают точные итоги, модель, «Сжатий контекста не было» и 2 запуска без строк запусков', () => {
    seedSession([1, 2, 3, 102], buildRealTelemetry7363());
    render(<SessionPane />);

    const tel = telemetryRegion();
    expect(within(tel).getByText('Модели: gemini-3.8-flash-n (23)', EXACT)).toBeTruthy();
    expect(
      within(tel).getByText(
        `Токены: вход 106${NBSP}100, из кэша 1${NBSP}122${NBSP}706, выход 34${NBSP}392 (размышления 22${NBSP}340, ответ 12${NBSP}052)`,
        EXACT,
      ),
    ).toBeTruthy();
    expect(within(tel).getByText('Сжатий контекста не было', EXACT)).toBeTruthy();
    expect(within(tel).getByText('Запусков агента: 2', EXACT)).toBeTruthy();
    expect(tel.textContent).not.toContain('Запуск 0:');
    expect(tel.textContent).not.toContain('Запуск 1:');
  });
});
