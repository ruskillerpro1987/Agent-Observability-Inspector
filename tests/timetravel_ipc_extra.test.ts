// Написан верификатором по ТЗ 4.2-A (A4 п.3, A5 п.8). Дополняет тесты tester: закрывает выживших мутантов
// «content любого типа принимается» и «полная матрица N·M проходит лимит 5 с».
import './_guard.mjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@tauri-apps/api/core', () => ({ invoke: vi.fn() }));

import { invoke } from '@tauri-apps/api/core';
import { IpcCommandError, getTimeTravelSnapshot } from '../src/services/ipcClient';
import { parseTimeTravelSnapshot } from '../src/types/timetravel';
import { lineDiff } from '../src/components/diff/lineDiff';

const invokeMock = vi.mocked(invoke);

beforeEach(() => {
  invokeMock.mockReset();
});

type Obj = Record<string, unknown>;

function valid(): Obj {
  return {
    cascade_id: 'sess-x',
    step_count: 2,
    first_idx: 0,
    last_idx: 1,
    snapshot: {
      step_idx: 1,
      files: {
        'f:/r/a.ts': {
          path: 'f:/r/a.ts',
          completeness: 'Conflict',
          content: 'base\n',
          partial_patches: [],
          conflicts: [
            {
              step_idx: 1,
              call_id: 'c1',
              tool: 'edit_file',
              reason: 'TargetNotFound',
              target: 't',
              replacement: 'r',
            },
          ],
          deleted: false,
        },
      },
      gates: {
        typecheck: null,
        build: null,
        tests: { step_idx: 1, exit_code: 0 },
        cargo_test: null,
      },
    },
  };
}

function file(raw: Obj): Obj {
  return ((raw.snapshot as Obj).files as Obj)['f:/r/a.ts'] as Obj;
}

async function expectBad(raw: unknown, hint: string): Promise<void> {
  let err: unknown;
  try {
    parseTimeTravelSnapshot(raw);
  } catch (e) {
    err = e;
  }
  expect(err, `parse must reject: ${hint}`).toBeInstanceOf(IpcCommandError);
  expect((err as IpcCommandError).code).toBe('bad_response');
  expect((err as IpcCommandError).message).toContain(hint);

  invokeMock.mockResolvedValueOnce(raw);
  let asyncErr: unknown;
  try {
    await getTimeTravelSnapshot('sess-x', 1);
  } catch (e) {
    asyncErr = e;
  }
  expect(asyncErr, `client must reject: ${hint}`).toBeInstanceOf(IpcCommandError);
  expect((asyncErr as IpcCommandError).code).toBe('bad_response');
}

describe('verifier extra: типы полей снимка (ТЗ A4 п.3 «все поля и их типы»)', () => {
  it('V0: валидный образец принимается без изменений (база для V1–V3)', async () => {
    const raw = valid();
    expect(parseTimeTravelSnapshot(raw)).toEqual(raw);
    invokeMock.mockResolvedValueOnce(raw);
    expect(await getTimeTravelSnapshot('sess-x', 1)).toEqual(raw);
  });

  it('V1: content не строка и не null отклоняется (Full и Conflict)', async () => {
    for (const bad of [42, false, {}, ['x']]) {
      const raw = valid();
      file(raw).content = bad;
      await expectBad(raw, 'content');

      const full = valid();
      file(full).completeness = 'Full';
      file(full).conflicts = [];
      file(full).content = bad;
      await expectBad(full, 'content');
    }
  });

  it('V2: массивы и строки FileSnapshot / FileConflict проверяются по типу', async () => {
    const notArrPatches = valid();
    file(notArrPatches).partial_patches = {};
    await expectBad(notArrPatches, 'partial_patches');

    const notArrConflicts = valid();
    file(notArrConflicts).conflicts = null;
    await expectBad(notArrConflicts, 'conflicts');

    const badPath = valid();
    file(badPath).path = 7;
    await expectBad(badPath, 'path');

    const badTool = valid();
    ((file(badTool).conflicts as Obj[])[0] as Obj).tool = null;
    await expectBad(badTool, 'tool');

    const badCallId = valid();
    ((file(badCallId).conflicts as Obj[])[0] as Obj).call_id = 1;
    await expectBad(badCallId, 'call_id');
  });

  it('V3: поля верхнего уровня и GateRun: отсутствие и дробные числа отклоняются', async () => {
    const noFirst = valid();
    delete noFirst.first_idx;
    await expectBad(noFirst, 'first_idx');

    const noSnapshot = valid();
    delete noSnapshot.snapshot;
    await expectBad(noSnapshot, 'snapshot');

    const gateFrac = valid();
    ((gateFrac.snapshot as Obj).gates as Obj).tests = { step_idx: 1.5, exit_code: 0 };
    await expectBad(gateFrac, 'step_idx');

    const gateNoExit = valid();
    ((gateNoExit.snapshot as Obj).gates as Obj).tests = { step_idx: 1 };
    await expectBad(gateNoExit, 'exit_code');
  });
});

describe('verifier extra: lineDiff без полной матрицы N·M (ТЗ A5 п.8)', () => {
  it('V4: 10 000 + 10 000 строк с 10 изменениями — лучший из 3 прогонов не дольше 200 мс', () => {
    // Замер на эталоне верификатора: Myers ≈ 4 мс, полная матрица N·M ≈ 770 мс (лимит 5 с из ТЗ её пропускает).
    const base = Array.from({ length: 10_000 }, (_, i) => `row_${i}`);
    const modified = [...base];
    for (let k = 0; k < 10; k++) {
      const idx = 500 + k * 900;
      modified[idx] = `row_${idx}_changed`;
    }
    const oldText = base.join('\n') + '\n';
    const newText = modified.join('\n') + '\n';

    let best = Number.POSITIVE_INFINITY;
    for (let run = 0; run < 3; run++) {
      const t0 = performance.now();
      const res = lineDiff(oldText, newText);
      best = Math.min(best, performance.now() - t0);
      expect('tooLarge' in res).toBe(false);
      if (!('tooLarge' in res)) {
        expect(res.added).toBe(10);
        expect(res.removed).toBe(10);
      }
    }
    expect(best).toBeLessThanOrEqual(200);
  });
});
