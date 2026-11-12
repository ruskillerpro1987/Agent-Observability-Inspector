// @vitest-environment jsdom
// Написан tester по ТЗ 4.2-B (B3, B4, B6).
import '../../../tests/_guard.mjs';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getTimeTravelSnapshot, IpcCommandError } from '../../services/ipcClient';
import { useSessionStore } from '../../store/useSessionStore';
import type { SessionDetails } from '../../types/sessions';
import type { FileSnapshot, GateSummary, TimeTravelSnapshot } from '../../types/timetravel';
import { FilesPanel } from './FilesPanel';

vi.mock('../../services/ipcClient', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../services/ipcClient')>();
  return {
    ...actual,
    getTimeTravelSnapshot: vi.fn(),
  };
});

const mockGetSnapshot = vi.mocked(getTimeTravelSnapshot);

interface Deferred<T> {
  promise: Promise<T>;
  resolve: (value: T) => void;
  reject: (err: unknown) => void;
}

function createDeferred<T>(): Deferred<T> {
  let resolve!: (value: T) => void;
  let reject!: (err: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

const CID = '7363ff4a-5f34-40b5-85c8-0b899c254816';
const STEPS = [0, 5, 9];

// SYNTHETIC-FIXTURE: снимки TimeTravelSnapshot и FileSnapshot для юнит-тестов FilesPanel, спецификация: step_4.2b_tz.md B3/B4/B6
function makeFile(path: string, over: Partial<FileSnapshot> = {}): FileSnapshot {
  return {
    path,
    completeness: 'Full',
    content: '',
    partial_patches: [],
    conflicts: [],
    deleted: false,
    ...over,
  };
}

function makeGates(over: Partial<GateSummary> = {}): GateSummary {
  return {
    typecheck: null,
    build: null,
    tests: null,
    cargo_test: null,
    ...over,
  };
}

function makeSnapshot(
  stepIdx: number,
  filesList: FileSnapshot[],
  gates: GateSummary = makeGates(),
  cascadeId = CID,
): TimeTravelSnapshot {
  const files: Record<string, FileSnapshot> = {};
  for (const f of filesList) {
    files[f.path] = f;
  }
  return {
    cascade_id: cascadeId,
    step_count: STEPS.length,
    first_idx: STEPS[0],
    last_idx: STEPS[STEPS.length - 1],
    snapshot: {
      step_idx: stepIdx,
      files,
      gates,
    },
  };
}

function seedDetails(stepIdxs: number[] = STEPS, selectedStepIdx: number | null = null) {
  const steps = stepIdxs.map((idx) => ({ idx })) as unknown as SessionDetails['steps'];
  useSessionStore.setState({
    detailsStatus: 'success',
    selectedStepIdx,
    details: {
      cascade_id: CID,
      trajectory: { trajectory_id: 'traj-1', cascade_id: CID, trajectory_type: 4, source: 1 },
      parent_cascade_id: null,
      parent_missing: false,
      step_count: steps.length,
      steps,
    },
  });
}

beforeEach(() => {
  mockGetSnapshot.mockReset();
  useSessionStore.setState(useSessionStore.getInitialState(), true);
  seedDetails();
});

afterEach(cleanup);

describe('FilesPanel (B3, B4, B6)', () => {
  it('F1: при selectedStepIdx=null открывает последний шаг, показывает «Загрузка снимка…» до обоих ответов и проверяет аргументы вызовов', async () => {
    const dCurr = createDeferred<TimeTravelSnapshot>();
    const dBase = createDeferred<TimeTravelSnapshot>();
    mockGetSnapshot.mockImplementation((_cid, idx) => {
      if (idx === 9) return dCurr.promise;
      if (idx === 5) return dBase.promise;
      throw new Error(`unexpected idx ${idx}`);
    });

    render(<FilesPanel cascadeId={CID} stepIdxs={STEPS} />);

    expect(mockGetSnapshot).toHaveBeenCalledTimes(2);
    expect(mockGetSnapshot).toHaveBeenNthCalledWith(1, CID, 9);
    expect(mockGetSnapshot).toHaveBeenNthCalledWith(2, CID, 5);

    expect(screen.getByRole('status').textContent).toBe('Загрузка снимка…');
    expect(screen.queryByRole('list', { name: 'Файлы на шаге' })).toBeNull();
    expect(screen.queryByRole('region', { name: 'Просмотр файла' })).toBeNull();

    // Разрешается только первый из двух — ожидание продолжается
    await act(async () => {
      dCurr.resolve(makeSnapshot(9, [makeFile('src/a.ts', { content: 'x\n' })]));
    });
    expect(screen.getByRole('status').textContent).toBe('Загрузка снимка…');
    expect(screen.queryByRole('list', { name: 'Файлы на шаге' })).toBeNull();

    await act(async () => {
      dBase.resolve(makeSnapshot(5, [makeFile('src/a.ts', { content: 'y\n' })]));
    });

    expect(screen.queryByRole('status')).toBeNull();
    const list = screen.getByRole('list', { name: 'Файлы на шаге' });
    expect(within(list).getAllByRole('listitem')).toHaveLength(1);
    expect(screen.getByText('Шаг 9 (3 из 3)')).toBeTruthy();
  });

  it('F2: двусторонняя синхронизация с selectedStepIdx хранилища', async () => {
    seedDetails(STEPS, 5);
    mockGetSnapshot.mockImplementation(async (_cid, idx) =>
      makeSnapshot(idx, [makeFile(`src/step_${idx}.ts`, { content: `v${idx}\n` })]),
    );

    render(<FilesPanel cascadeId={CID} stepIdxs={STEPS} />);

    await act(async () => {});
    expect(screen.getByText('Шаг 5 (2 из 3)')).toBeTruthy();
    expect(mockGetSnapshot).toHaveBeenCalledWith(CID, 5);
    expect(mockGetSnapshot).toHaveBeenCalledWith(CID, 0);

    mockGetSnapshot.mockClear();
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Вперёд' }));
    });
    expect(useSessionStore.getState().selectedStepIdx).toBe(9);
    expect(screen.getByText('Шаг 9 (3 из 3)')).toBeTruthy();
    expect(mockGetSnapshot).toHaveBeenCalledWith(CID, 9);
    expect(mockGetSnapshot).toHaveBeenCalledWith(CID, 5);

    mockGetSnapshot.mockClear();
    await act(async () => {
      useSessionStore.getState().selectStep(0);
    });
    expect(screen.getByText('Шаг 0 (1 из 3)')).toBeTruthy();
    expect(mockGetSnapshot).toHaveBeenCalledTimes(1);
    expect(mockGetSnapshot).toHaveBeenCalledWith(CID, 0);
  });

  it('F3: на первой позиции в режиме «С предыдущим шагом» базовый запрос не делается и используется «нет в начальном состоянии»', async () => {
    seedDetails(STEPS, 0);
    mockGetSnapshot.mockResolvedValue(
      makeSnapshot(0, [makeFile('src/init.ts', { content: 'a\nb\n' })]),
    );

    render(<FilesPanel cascadeId={CID} stepIdxs={STEPS} />);
    await act(async () => {});

    expect(mockGetSnapshot).toHaveBeenCalledTimes(1);
    expect(mockGetSnapshot).toHaveBeenCalledWith(CID, 0);

    const item = within(screen.getByRole('list', { name: 'Файлы на шаге' })).getByRole('listitem');
    expect(item.textContent).toContain('+2');
    expect(item.textContent).toContain('−0');

    fireEvent.click(within(item).getByRole('button', { name: 'src/init.ts' }));
    const viewer = screen.getByRole('region', { name: 'Просмотр файла' });
    expect(viewer.textContent).toContain('нет в начальном состоянии');
    const lines = within(viewer).getAllByTestId('diff-line');
    expect(lines).toHaveLength(2);
    expect(lines.every((l) => l.getAttribute('data-kind') === 'add')).toBe(true);
  });

  it('F4: режим «С шага…» — select базового шага, «нет в снимке шага X» и валидация base >= current', async () => {
    seedDetails(STEPS, 5);
    mockGetSnapshot.mockImplementation(async (_cid, idx) => {
      if (idx === 0) return makeSnapshot(0, []);
      if (idx === 5) return makeSnapshot(5, [makeFile('src/added_at_5.ts', { content: 'hello\n' })]);
      return makeSnapshot(9, [makeFile('src/at_9.ts', { content: 'world\n' })]);
    });

    render(<FilesPanel cascadeId={CID} stepIdxs={STEPS} />);
    await act(async () => {});

    const group = screen.getByRole('radiogroup', { name: 'Сравнение' });
    const prevRadio = within(group).getByRole('radio', { name: 'С предыдущим шагом' }) as HTMLInputElement;
    const customRadio = within(group).getByRole('radio', { name: 'С шага…' }) as HTMLInputElement;
    expect(prevRadio.checked).toBe(true);
    expect(customRadio.checked).toBe(false);

    mockGetSnapshot.mockClear();
    await act(async () => {
      fireEvent.click(customRadio);
    });

    const baseSelect = screen.getByRole('combobox', { name: 'Базовый шаг' }) as HTMLSelectElement;
    expect(baseSelect.value).toBe('0');
    expect([...baseSelect.options].map((o) => o.value)).toEqual(['0', '5', '9']);
    // Правка верификатора: пара (5, 0) та же, что в режиме «С предыдущим шагом»; повторный запрос
    // допустим, но не обязателен (B3.3). Если запросы были — только к шагам 5 и 0.
    for (const call of mockGetSnapshot.mock.calls) {
      expect([0, 5]).toContain(call[1]);
    }

    fireEvent.click(screen.getByRole('button', { name: 'src/added_at_5.ts' }));
    expect(screen.getByRole('region', { name: 'Просмотр файла' }).textContent).toContain(
      'нет в снимке шага 0',
    );

    // Выбираем базовый шаг равный текущему (5 === 5)
    mockGetSnapshot.mockClear();
    await act(async () => {
      fireEvent.change(baseSelect, { target: { value: '5' } });
    });
    expect(screen.getByText('Базовый шаг должен быть раньше текущего')).toBeTruthy();
    expect(screen.queryByRole('list', { name: 'Файлы на шаге' })).toBeNull();
    expect(screen.queryByRole('region', { name: 'Просмотр файла' })).toBeNull();
    for (const call of mockGetSnapshot.mock.calls) {
      expect(call[1]).toBe(5);
    }

    // Выбираем базовый шаг больше текущего (9 > 5)
    mockGetSnapshot.mockClear();
    await act(async () => {
      fireEvent.change(baseSelect, { target: { value: '9' } });
    });
    expect(screen.getByText('Базовый шаг должен быть раньше текущего')).toBeTruthy();
    expect(screen.queryByRole('list', { name: 'Файлы на шаге' })).toBeNull();
    expect(screen.queryByRole('region', { name: 'Просмотр файла' })).toBeNull();
    expect(mockGetSnapshot).not.toHaveBeenCalledWith(CID, 9);
  });

  it('F5: отброс устаревших ответов и ошибок после переключения шага', async () => {
    seedDetails(STEPS, 5);
    const d5 = createDeferred<TimeTravelSnapshot>();
    const d0 = createDeferred<TimeTravelSnapshot>();
    const d9 = createDeferred<TimeTravelSnapshot>();
    const d5Base = createDeferred<TimeTravelSnapshot>();

    let phase = 1;
    mockGetSnapshot.mockImplementation((_cid, idx) => {
      if (phase === 1) {
        if (idx === 5) return d5.promise;
        if (idx === 0) return d0.promise;
      } else {
        if (idx === 9) return d9.promise;
        if (idx === 5) return d5Base.promise;
      }
      throw new Error(`unexpected call phase=${phase} idx=${idx}`);
    });

    render(<FilesPanel cascadeId={CID} stepIdxs={STEPS} />);

    // Переключаемся на шаг 9, пока запросы шага 5 ещё висят
    phase = 2;
    fireEvent.click(screen.getByRole('button', { name: 'Вперёд' }));

    // Сначала завершаются запросы нового шага 9
    await act(async () => {
      d9.resolve(makeSnapshot(9, [makeFile('src/new_step_9.ts', { content: 'fresh\n' })]));
      d5Base.resolve(makeSnapshot(5, []));
    });
    expect(screen.getByRole('button', { name: 'src/new_step_9.ts' })).toBeTruthy();

    // Потом приходят устаревший успех и устаревшая ошибка от шага 5 — должны быть отброшены
    await act(async () => {
      d5.resolve(makeSnapshot(5, [makeFile('src/stale_step_5.ts', { content: 'stale\n' })]));
      d0.reject(new IpcCommandError('устаревший сбой', 'stale_err'));
    });

    expect(screen.queryByRole('alert')).toBeNull();
    expect(screen.getByRole('button', { name: 'src/new_step_9.ts' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'src/stale_step_5.ts' })).toBeNull();
  });

  it('F6: ошибка запроса (с кодом и без кода) скрывает файлы, просмотр и проверки; новый шаг очищает ошибку', async () => {
    seedDetails(STEPS, 5);
    mockGetSnapshot
      .mockResolvedValueOnce(makeSnapshot(5, [makeFile('src/ok.ts', { content: 'ok\n' })]))
      .mockResolvedValueOnce(makeSnapshot(0, []));

    render(<FilesPanel cascadeId={CID} stepIdxs={STEPS} />);
    await act(async () => {});

    expect(screen.getByRole('list', { name: 'Файлы на шаге' })).toBeTruthy();
    expect(screen.getByRole('list', { name: 'Проверки' })).toBeTruthy();

    // Ошибка базового запроса с кодом
    mockGetSnapshot
      .mockResolvedValueOnce(makeSnapshot(9, [makeFile('src/x.ts', { content: 'x\n' })]))
      .mockRejectedValueOnce(new IpcCommandError('кэш сброшен', 'session_not_loaded'));

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Вперёд' }));
    });

    expect(screen.getByRole('alert').textContent).toBe('Ошибка session_not_loaded: кэш сброшен');
    expect(screen.queryByRole('list', { name: 'Файлы на шаге' })).toBeNull();
    expect(screen.queryByRole('region', { name: 'Просмотр файла' })).toBeNull();
    expect(screen.queryByRole('list', { name: 'Проверки' })).toBeNull();
    expect(screen.queryByText('Выберите файл')).toBeNull();

    // Ошибка без кода
    mockGetSnapshot.mockRejectedValueOnce(new IpcCommandError('канал закрыт', null));
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'В начало' }));
    });
    expect(screen.getByRole('alert').textContent).toBe('Ошибка: канал закрыт');

    // Успех на следующем шаге убирает ошибку
    mockGetSnapshot
      .mockResolvedValueOnce(makeSnapshot(5, [makeFile('src/recovered.ts', { content: 'ok\n' })]))
      .mockResolvedValueOnce(makeSnapshot(0, []));
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Вперёд' }));
    });
    expect(screen.queryByRole('alert')).toBeNull();
    expect(screen.getByRole('button', { name: 'src/recovered.ts' })).toBeTruthy();
  });

  it('F7: список файлов — сортировка, значки, deleted, +/− с U+2212, скрытие неизменённых и флажок', async () => {
    seedDetails([0, 5], 5);

    const unchanged = makeFile('src/unchanged.ts', { content: 'same\n' });
    const hugeOld = Array.from({ length: 10_000 }, (_, i) => `a${i}`).join('\n') + '\n';
    const hugeNew = Array.from({ length: 10_001 }, (_, i) => `b${i}`).join('\n') + '\n';
    const fromPartialBase = makeFile('src/from_partial.ts', {
      completeness: 'Partial',
      content: null,
      partial_patches: [{ step_idx: 0, call_id: 'p0', tool: 'edit_file', target: 'a', replacement: 'b' }],
    });

    const baseSnap = makeSnapshot(0, [
      unchanged,
      makeFile('src/a/edited.ts', { content: 'old1\nold2\n' }),
      makeFile('src/huge.ts', { content: hugeOld }),
      fromPartialBase,
    ]);

    const currSnap = makeSnapshot(5, [
      makeFile('src/z_partial.ts', {
        completeness: 'Partial',
        content: null,
        partial_patches: [{ step_idx: 5, call_id: 'p1', tool: 'edit_file', target: 'x', replacement: 'y' }],
      }),
      makeFile('src/a/edited.ts', { content: 'old1\nnew2\nnew3\n', deleted: true }),
      unchanged,
      makeFile('src/m_conflict.ts', {
        completeness: 'Conflict',
        content: 'conflict_body\n',
        conflicts: [{ step_idx: 5, call_id: 'c1', tool: 'edit_file', reason: 'EmptyTarget', target: '', replacement: 'z' }],
      }),
      makeFile('src/huge.ts', { content: hugeNew }),
      makeFile('src/from_partial.ts', { completeness: 'Full', content: 'now_known\n' }),
    ]);

    mockGetSnapshot.mockImplementation(async (_cid, idx) => (idx === 5 ? currSnap : baseSnap));

    render(<FilesPanel cascadeId={CID} stepIdxs={[0, 5]} />);
    await act(async () => {});

    const checkbox = screen.getByRole('checkbox', { name: 'Показать без изменений' }) as HTMLInputElement;
    expect(checkbox.checked).toBe(false);

    const list = screen.getByRole('list', { name: 'Файлы на шаге' });
    const items = within(list).getAllByRole('listitem');
    expect(items.map((li) => within(li).getByRole('button').textContent)).toEqual([
      'src/a/edited.ts',
      'src/from_partial.ts',
      'src/huge.ts',
      'src/m_conflict.ts',
      'src/z_partial.ts',
    ]);

    // src/a/edited.ts: Full, deleted, +2, −1 (U+2212)
    expect(within(items[0]).getByText('Полный')).toBeTruthy();
    expect(within(items[0]).getByText('удалён')).toBeTruthy();
    expect(items[0].textContent).toContain('+2');
    expect(items[0].textContent).toContain('\u22121');

    // src/from_partial.ts: base.content === null -> счётчиков нет
    expect(within(items[1]).getByText('Полный')).toBeTruthy();
    expect(items[1].textContent).not.toMatch(/[+\u2212]\d+/);

    // src/huge.ts: tooLarge -> счётчиков нет
    expect(within(items[2]).getByText('Полный')).toBeTruthy();
    expect(items[2].textContent).not.toMatch(/[+\u2212]\d+/);

    // src/m_conflict.ts: базы нет, current.content не null -> +1, −0, Конфликт
    expect(within(items[3]).getByText('Конфликт')).toBeTruthy();
    expect(items[3].textContent).toContain('+1');
    expect(items[3].textContent).toContain('\u22120');

    // src/z_partial.ts: Partial -> Частичный, счётчиков нет
    expect(within(items[4]).getByText('Частичный')).toBeTruthy();
    expect(items[4].textContent).not.toMatch(/[+\u2212]\d+/);

    // Включаем «Показать без изменений» -> появляется src/unchanged.ts
    fireEvent.click(checkbox);
    expect(checkbox.checked).toBe(true);
    const allItems = within(screen.getByRole('list', { name: 'Файлы на шаге' })).getAllByRole('listitem');
    expect(allItems.map((li) => within(li).getByRole('button').textContent)).toContain('src/unchanged.ts');

    // Когда видимых файлов нет -> «Нет изменённых файлов»
    fireEvent.click(checkbox);
    mockGetSnapshot.mockImplementation(async (_cid, idx) => makeSnapshot(idx, [unchanged]));
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'В начало' }));
    });
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Вперёд' }));
    });
    expect(screen.getByText('Нет изменённых файлов')).toBeTruthy();
  });

  it('F8: выбор файла — «Выберите файл», aria-pressed, сохранение выбора при смене шага и сброс при исчезновении', async () => {
    seedDetails(STEPS, 5);
    mockGetSnapshot.mockImplementation(async (_cid, idx) => {
      if (idx === 0) return makeSnapshot(0, []);
      if (idx === 5) {
        return makeSnapshot(5, [
          makeFile('src/keep.ts', { content: 'v5\n' }),
          makeFile('src/drop.ts', { content: 'only5\n' }),
        ]);
      }
      return makeSnapshot(9, [makeFile('src/keep.ts', { content: 'v9\n' })]);
    });

    render(<FilesPanel cascadeId={CID} stepIdxs={STEPS} />);
    await act(async () => {});

    expect(screen.getByText('Выберите файл')).toBeTruthy();

    const keepBtn = screen.getByRole('button', { name: 'src/keep.ts' });
    fireEvent.click(keepBtn);
    expect(keepBtn.getAttribute('aria-pressed')).toBe('true');
    expect(screen.queryByText('Выберите файл')).toBeNull();
    expect(screen.getByRole('region', { name: 'Просмотр файла' }).textContent).toContain('v5');

    // Переход на шаг 9, где src/keep.ts есть -> выбор сохраняется
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Вперёд' }));
    });
    expect(screen.getByRole('button', { name: 'src/keep.ts' }).getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('region', { name: 'Просмотр файла' }).textContent).toContain('v9');

    // Назад на шаг 5, выбираем src/drop.ts, затем переход на шаг 9 (где его нет) -> сброс
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Назад' }));
    });
    fireEvent.click(screen.getByRole('button', { name: 'src/drop.ts' }));
    expect(screen.getByRole('button', { name: 'src/drop.ts' }).getAttribute('aria-pressed')).toBe('true');

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Вперёд' }));
    });
    expect(screen.getByText('Выберите файл')).toBeTruthy();
    expect(screen.queryByRole('region', { name: 'Просмотр файла' })).toBeNull();
  });

  it('F9: проверки (гейты) — порядок и форматы для code / null exit_code / null gate', async () => {
    seedDetails([0], 0);
    mockGetSnapshot.mockResolvedValue(
      makeSnapshot(
        0,
        [],
        makeGates({
          typecheck: { step_idx: 3, exit_code: 0 },
          build: { step_idx: 4, exit_code: null },
          tests: { step_idx: 5, exit_code: 2 },
          cargo_test: null,
        }),
      ),
    );

    render(<FilesPanel cascadeId={CID} stepIdxs={[0]} />);
    await act(async () => {});

    const gatesList = screen.getByRole('list', { name: 'Проверки' });
    const items = within(gatesList).getAllByRole('listitem');
    expect(items.map((li) => li.textContent)).toEqual([
      'typecheck: шаг 3, код 0',
      'build: шаг 4, код неизвестен',
      'tests: шаг 5, код 2',
      'cargo test: не запускался',
    ]);
  });
});
