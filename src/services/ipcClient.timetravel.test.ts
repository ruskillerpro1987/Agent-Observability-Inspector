// Написан tester по ТЗ 4.2-A.
import '../../tests/_guard.mjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import golden from '../../tests/fixtures/timetravel_snapshot_golden.json';

vi.mock('@tauri-apps/api/core', () => ({ invoke: vi.fn() }));

import { invoke } from '@tauri-apps/api/core';
import { IpcCommandError, getTimeTravelSnapshot } from './ipcClient';
import { parseTimeTravelSnapshot, type ConflictReason } from '../types/timetravel';

const invokeMock = vi.mocked(invoke);

beforeEach(() => {
  invokeMock.mockReset();
});

async function caught(p: Promise<unknown>): Promise<unknown> {
  try {
    await p;
  } catch (e) {
    return e;
  }
  throw new Error('promise did not reject');
}

function makeValidSnapshot(overrides?: Partial<Record<string, unknown>>): Record<string, unknown> {
  return {
    cascade_id: 'sess-1',
    step_count: 3,
    first_idx: 0,
    last_idx: 2,
    snapshot: {
      step_idx: 2,
      files: {
        'f:/repo/a.ts': {
          path: 'f:/repo/a.ts',
          completeness: 'Full',
          content: 'const x = 1;\n',
          partial_patches: [],
          conflicts: [],
          deleted: false,
        },
      },
      gates: {
        typecheck: { step_idx: 1, exit_code: 0 },
        build: null,
        tests: { step_idx: 2, exit_code: null },
        cargo_test: null,
      },
    },
    ...overrides,
  };
}

describe('getTimeTravelSnapshot: вызов и нормализация ошибок', () => {
  it('I1: вызывает get_timetravel_snapshot с ровно двумя ключами cascadeId и stepIdx без изменения id', async () => {
    const rawId = ' ../Sess ID 42 ';
    const payload = makeValidSnapshot({ cascade_id: rawId });
    invokeMock.mockResolvedValueOnce(payload);

    const res = await getTimeTravelSnapshot(rawId, 2);
    expect(invokeMock).toHaveBeenCalledTimes(1);
    expect(invokeMock.mock.calls[0]).toEqual([
      'get_timetravel_snapshot',
      { cascadeId: rawId, stepIdx: 2 },
    ]);
    expect(Object.keys(invokeMock.mock.calls[0][1] as object).sort()).toEqual([
      'cascadeId',
      'stepIdx',
    ]);
    expect(res).toEqual(payload);
  });

  it('I2: принимает оба элемента реального эталона и все варианты ConflictReason', async () => {
    for (const item of golden) {
      const parsed = parseTimeTravelSnapshot(item);
      expect(parsed).toEqual(item);

      invokeMock.mockResolvedValueOnce(item);
      const fetched = await getTimeTravelSnapshot(item.cascade_id, item.snapshot.step_idx);
      expect(fetched).toEqual(item);
    }

    const reasons: ConflictReason[] = ['TargetNotFound', 'AmbiguousTarget', 'EmptyTarget'];
    for (const reason of reasons) {
      const withConflict = makeValidSnapshot();
      (withConflict.snapshot as Record<string, unknown>).files = {
        'f:/repo/c.ts': {
          path: 'f:/repo/c.ts',
          completeness: 'Conflict',
          content: 'base\n',
          partial_patches: [],
          conflicts: [
            {
              step_idx: 2,
              call_id: 'c1',
              tool: 'edit_file',
              reason,
              target: 'x',
              replacement: 'y',
            },
          ],
          deleted: false,
        },
      };
      expect(parseTimeTravelSnapshot(withConflict)).toEqual(withConflict);
    }

    const withPartial = makeValidSnapshot();
    (withPartial.snapshot as Record<string, unknown>).files = {
      'f:/repo/p.ts': {
        path: 'f:/repo/p.ts',
        completeness: 'Partial',
        content: null,
        partial_patches: [
          {
            step_idx: 2,
            call_id: 'c2',
            tool: 'replace_file_content',
            target: 'a',
            replacement: 'b',
          },
        ],
        conflicts: [],
        deleted: false,
      },
    };
    expect(parseTimeTravelSnapshot(withPartial)).toEqual(withPartial);
  });

  const errorCases: Array<[string, unknown, string, string | null]> = [
    ['session_not_loaded', { code: 'session_not_loaded', message: 'no session' }, 'no session', 'session_not_loaded'],
    ['empty_session', { code: 'empty_session', message: 'empty' }, 'empty', 'empty_session'],
    ['out_of_range', { code: 'out_of_range', message: 'oob' }, 'oob', 'out_of_range'],
    ['invalid_session', { code: 'invalid_session', message: 'unsorted' }, 'unsorted', 'invalid_session'],
    ['internal', { code: 'internal', message: 'poisoned' }, 'poisoned', 'internal'],
    ['строка', 'plain error', 'plain error', null],
    ['Error', new Error('boom'), 'boom', null],
    ['без code', { message: 'only msg' }, 'only msg', null],
    ['нестроковый code', { message: 'm', code: 7 }, 'm', null],
    ['без message', { foo: 1 }, '{"foo":1}', null],
    ['число', 42, '42', null],
  ];

  for (const [label, input, expectedMessage, expectedCode] of errorCases) {
    it(`E: нормализация ошибки (${label})`, async () => {
      invokeMock.mockRejectedValueOnce(input);
      const err = await caught(getTimeTravelSnapshot('sess-1', 0));
      expect(err).toBeInstanceOf(IpcCommandError);
      expect((err as IpcCommandError).message).toBe(expectedMessage);
      expect((err as IpcCommandError).code).toBe(expectedCode);
    });
  }
});

describe('parseTimeTravelSnapshot и сверка ответа клиентом (bad_response)', () => {
  async function expectBadResponse(raw: unknown, fieldHint: string) {
    let syncErr: unknown;
    try {
      parseTimeTravelSnapshot(raw);
    } catch (e) {
      syncErr = e;
    }
    expect(syncErr, `parseTimeTravelSnapshot must reject ${fieldHint}`).toBeInstanceOf(
      IpcCommandError,
    );
    expect((syncErr as IpcCommandError).code).toBe('bad_response');
    expect((syncErr as IpcCommandError).message).toContain(fieldHint);

    invokeMock.mockResolvedValueOnce(raw);
    const asyncErr = await caught(getTimeTravelSnapshot('sess-1', 2));
    expect(asyncErr).toBeInstanceOf(IpcCommandError);
    expect((asyncErr as IpcCommandError).code).toBe('bad_response');
    expect((asyncErr as IpcCommandError).message).toContain(fieldHint);
  }

  it('P1: отклоняет некорректный корень и поля верхнего уровня с кодом bad_response', async () => {
    for (const badRoot of [null, 'str', 123, []]) {
      let err: unknown;
      try {
        parseTimeTravelSnapshot(badRoot);
      } catch (e) {
        err = e;
      }
      expect(err).toBeInstanceOf(IpcCommandError);
      expect((err as IpcCommandError).code).toBe('bad_response');
    }

    const noCascade = makeValidSnapshot();
    delete noCascade.cascade_id;
    await expectBadResponse(noCascade, 'cascade_id');

    await expectBadResponse(makeValidSnapshot({ step_count: 1.5 }), 'step_count');
    await expectBadResponse(makeValidSnapshot({ step_count: -1 }), 'step_count');
    await expectBadResponse(makeValidSnapshot({ first_idx: '0' }), 'first_idx');
    await expectBadResponse(makeValidSnapshot({ last_idx: 2.2 }), 'last_idx');
  });

  it('P2: отклоняет неизвестный completeness с кодом bad_response и указанием поля', async () => {
    const raw = makeValidSnapshot();
    const files = (raw.snapshot as Record<string, unknown>).files as Record<
      string,
      Record<string, unknown>
    >;
    files['f:/repo/a.ts'].completeness = 'UnknownState';
    await expectBadResponse(raw, 'completeness');
  });

  it('P3: отклоняет неизвестный reason с кодом bad_response и указанием поля', async () => {
    const raw = makeValidSnapshot();
    const files = (raw.snapshot as Record<string, unknown>).files as Record<
      string,
      Record<string, unknown>
    >;
    files['f:/repo/a.ts'].completeness = 'Conflict';
    files['f:/repo/a.ts'].conflicts = [
      {
        step_idx: 2,
        call_id: 'c1',
        tool: 'edit_file',
        reason: 'WrongReason',
        target: 'a',
        replacement: 'b',
      },
    ];
    await expectBadResponse(raw, 'reason');
  });

  it('P4: отклоняет дробный и нечисловой step_idx снимка и вложенных записей', async () => {
    const rawFrac = makeValidSnapshot();
    (rawFrac.snapshot as Record<string, unknown>).step_idx = 2.5;
    await expectBadResponse(rawFrac, 'step_idx');

    const rawNan = makeValidSnapshot();
    (rawNan.snapshot as Record<string, unknown>).step_idx = Number.NaN;
    await expectBadResponse(rawNan, 'step_idx');

    const rawPatchFrac = makeValidSnapshot();
    const files = (rawPatchFrac.snapshot as Record<string, unknown>).files as Record<
      string,
      Record<string, unknown>
    >;
    files['f:/repo/a.ts'].completeness = 'Partial';
    files['f:/repo/a.ts'].content = null;
    files['f:/repo/a.ts'].partial_patches = [
      { step_idx: 1.25, call_id: 'c', tool: 'edit_file', target: 'a', replacement: 'b' },
    ];
    await expectBadResponse(rawPatchFrac, 'step_idx');
  });

  it('P5: отклоняет ключ в files != FileSnapshot.path с кодом bad_response', async () => {
    const raw = makeValidSnapshot();
    const files = (raw.snapshot as Record<string, unknown>).files as Record<
      string,
      Record<string, unknown>
    >;
    files['f:/repo/a.ts'].path = 'f:/repo/other.ts';
    await expectBadResponse(raw, 'path');
  });

  it('P6: отклоняет ненулевой (строковый) content при completeness === Partial', async () => {
    const raw = makeValidSnapshot();
    const files = (raw.snapshot as Record<string, unknown>).files as Record<
      string,
      Record<string, unknown>
    >;
    files['f:/repo/a.ts'].completeness = 'Partial';
    files['f:/repo/a.ts'].content = 'some text';
    await expectBadResponse(raw, 'content');

    const rawEmptyStr = makeValidSnapshot();
    const files2 = (rawEmptyStr.snapshot as Record<string, unknown>).files as Record<
      string,
      Record<string, unknown>
    >;
    files2['f:/repo/a.ts'].completeness = 'Partial';
    files2['f:/repo/a.ts'].content = '';
    await expectBadResponse(rawEmptyStr, 'content');
  });

  it('P7: отклоняет отсутствие поля gates или его обязательных ключей без подстановки по умолчанию', async () => {
    const rawMissingGates = makeValidSnapshot();
    delete (rawMissingGates.snapshot as Record<string, unknown>).gates;
    await expectBadResponse(rawMissingGates, 'gates');

    const rawMissingKey = makeValidSnapshot();
    const gates = (rawMissingKey.snapshot as Record<string, unknown>).gates as Record<
      string,
      unknown
    >;
    delete gates.cargo_test;
    await expectBadResponse(rawMissingKey, 'cargo_test');
  });

  it('P8: отклоняет некорректные типы в FileSnapshot, FileConflict и GateRun', async () => {
    const badDeleted = makeValidSnapshot();
    const files1 = (badDeleted.snapshot as Record<string, unknown>).files as Record<
      string,
      Record<string, unknown>
    >;
    files1['f:/repo/a.ts'].deleted = 'false';
    await expectBadResponse(badDeleted, 'deleted');

    const badExit = makeValidSnapshot();
    const gates = (badExit.snapshot as Record<string, unknown>).gates as Record<
      string,
      Record<string, unknown>
    >;
    gates.typecheck = { step_idx: 1, exit_code: 0.5 };
    await expectBadResponse(badExit, 'exit_code');

    const badFilesType = makeValidSnapshot();
    (badFilesType.snapshot as Record<string, unknown>).files = [];
    await expectBadResponse(badFilesType, 'files');
  });

  it('M1: getTimeTravelSnapshot отклоняет чужой cascade_id с кодом bad_response', async () => {
    const payload = makeValidSnapshot({ cascade_id: 'other-session' });
    invokeMock.mockResolvedValueOnce(payload);

    const err = await caught(getTimeTravelSnapshot('expected-session', 2));
    expect(err).toBeInstanceOf(IpcCommandError);
    expect((err as IpcCommandError).code).toBe('bad_response');
    expect((err as IpcCommandError).message).toContain('cascade_id');
  });

  it('M2: getTimeTravelSnapshot отклоняет чужой snapshot.step_idx с кодом bad_response', async () => {
    const payload = makeValidSnapshot();
    (payload.snapshot as Record<string, unknown>).step_idx = 1;
    invokeMock.mockResolvedValueOnce(payload);

    const err = await caught(getTimeTravelSnapshot('sess-1', 2));
    expect(err).toBeInstanceOf(IpcCommandError);
    expect((err as IpcCommandError).code).toBe('bad_response');
    expect((err as IpcCommandError).message).toContain('step_idx');
  });
});
