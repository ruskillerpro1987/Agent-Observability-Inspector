// Написан tester по ТЗ 4.2-A.
// Контракт шага 4.2-A: TS-типы Time-Travel обязаны принимать эталон Rust IPC (tests/fixtures/timetravel_snapshot_golden.json).
// Никаких `as`-приведений: они отключили бы проверку.
import './_guard.mjs';
import { describe, expect, it } from 'vitest';
import golden from './fixtures/timetravel_snapshot_golden.json';
import {
  CONFLICT_REASON_VARIANTS,
  FILE_COMPLETENESS_VARIANTS,
  type ConflictReason,
  type FileCompleteness,
  type FileConflict,
  type FilePatch,
  type FileSnapshot,
  type GateRun,
  type GateSummary,
  type SessionSnapshot,
  type TimeTravelSnapshot,
} from '../src/types/timetravel';

function narrowCompleteness(value: string): FileCompleteness {
  if (value === 'Full' || value === 'Partial' || value === 'Conflict') {
    return value;
  }
  throw new Error(`unexpected FileCompleteness in golden: ${value}`);
}

function narrowReason(value: string): ConflictReason {
  if (value === 'TargetNotFound' || value === 'AmbiguousTarget' || value === 'EmptyTarget') {
    return value;
  }
  throw new Error(`unexpected ConflictReason in golden: ${value}`);
}

type GoldenFile = Omit<FileSnapshot, 'completeness' | 'conflicts'> & {
  completeness: string;
  conflicts: Array<Omit<FileConflict, 'reason'> & { reason: string }>;
};

type GoldenItem = Omit<TimeTravelSnapshot, 'snapshot'> & {
  snapshot: Omit<SessionSnapshot, 'files'> & {
    files: Record<string, GoldenFile | undefined>;
  };
};

// Без `as`: в массиве JSON из 2 объектов с разными ключами TS добавляет отсутствующим ключам `?: undefined`,
// но присутствующие поля проверяются строго по GoldenFile/GoldenItem.
const goldenItems: GoldenItem[] = golden;

const snapshots: TimeTravelSnapshot[] = goldenItems.map((item) => ({
  ...item,
  snapshot: {
    ...item.snapshot,
    files: Object.fromEntries(
      Object.entries(item.snapshot.files).flatMap(([key, file]) =>
        file === undefined
          ? []
          : [
              [
                key,
                {
                  ...file,
                  completeness: narrowCompleteness(file.completeness),
                  conflicts: file.conflicts.map((conflict) => ({
                    ...conflict,
                    reason: narrowReason(conflict.reason),
                  })),
                },
              ],
            ],
      ),
    ),
  },
}));

const timeTravelSnapshotKeys: Record<keyof TimeTravelSnapshot, true> = {
  cascade_id: true,
  step_count: true,
  first_idx: true,
  last_idx: true,
  snapshot: true,
};
const sessionSnapshotKeys: Record<keyof SessionSnapshot, true> = {
  step_idx: true,
  files: true,
  gates: true,
};
const gateSummaryKeys: Record<keyof GateSummary, true> = {
  typecheck: true,
  build: true,
  tests: true,
  cargo_test: true,
};
const gateRunKeys: Record<keyof GateRun, true> = {
  step_idx: true,
  exit_code: true,
};
const fileSnapshotKeys: Record<keyof FileSnapshot, true> = {
  path: true,
  completeness: true,
  content: true,
  partial_patches: true,
  conflicts: true,
  deleted: true,
};
const filePatchKeys: Record<keyof FilePatch, true> = {
  step_idx: true,
  call_id: true,
  tool: true,
  target: true,
  replacement: true,
};
const fileConflictKeys: Record<keyof FileConflict, true> = {
  step_idx: true,
  call_id: true,
  tool: true,
  reason: true,
  target: true,
  replacement: true,
};

const samplePatch: FilePatch = {
  step_idx: 1,
  call_id: 'call_1',
  tool: 'edit_file',
  target: 'old',
  replacement: 'new',
};

const sorted = (o: object): string[] => Object.keys(o).sort();

describe('timetravel contract', () => {
  it('C1: эталон состоит из 2 снимков (7363ff4a и выдержка 55a0438d) и непуст', () => {
    expect(golden).toHaveLength(2);
    expect(snapshots[0].cascade_id).toBe('7363ff4a-5f34-40b5-85c8-0b899c254816');
    expect(snapshots[0].last_idx).toBe(102);
    expect(snapshots[0].snapshot.step_idx).toBe(102);
    expect(snapshots[1].cascade_id).toBe('55a0438d-795f-4fd9-9c8d-90f46d23ee3e');
    expect(snapshots[1].step_count).toBe(44);
    expect(snapshots[1].first_idx).toBe(16);
    expect(snapshots[1].last_idx).toBe(470);
    expect(snapshots[1].snapshot.step_idx).toBe(470);
  });

  it('C2: ключи TimeTravelSnapshot, SessionSnapshot и GateSummary совпадают с эталоном', () => {
    for (const item of golden) {
      expect(sorted(item)).toEqual(sorted(timeTravelSnapshotKeys));
      expect(sorted(item.snapshot)).toEqual(sorted(sessionSnapshotKeys));
      expect(sorted(item.snapshot.gates)).toEqual(sorted(gateSummaryKeys));
    }
  });

  it('C3: у каждого FileSnapshot и FileConflict ровно ожидаемые ключи, в массиве есть Full, Partial, Conflict и TargetNotFound', () => {
    const seenCompleteness = new Set<string>();
    const seenReasons = new Set<string>();

    for (const item of golden) {
      const files = Object.entries(item.snapshot.files);
      expect(files.length).toBeGreaterThan(0);
      for (const [key, file] of files) {
        expect(sorted(file)).toEqual(sorted(fileSnapshotKeys));
        expect(file.path).toBe(key);
        expect(FILE_COMPLETENESS_VARIANTS).toContain(file.completeness);
        seenCompleteness.add(file.completeness);

        for (const conflict of file.conflicts) {
          expect(sorted(conflict)).toEqual(sorted(fileConflictKeys));
          expect(CONFLICT_REASON_VARIANTS).toContain(conflict.reason);
          seenReasons.add(conflict.reason);
        }
      }
    }

    expect(seenCompleteness).toEqual(new Set(['Full', 'Partial', 'Conflict']));
    expect(seenReasons.has('TargetNotFound')).toBe(true);
  });

  it('C4: FILE_COMPLETENESS_VARIANTS и CONFLICT_REASON_VARIANTS зафиксированы точно и без лишних значений', () => {
    expect([...FILE_COMPLETENESS_VARIANTS]).toEqual(['Full', 'Partial', 'Conflict']);
    expect([...CONFLICT_REASON_VARIANTS]).toEqual([
      'TargetNotFound',
      'AmbiguousTarget',
      'EmptyTarget',
    ]);
  });

  it('C5: ключи GateRun и FilePatch зафиксированы, числовые поля целые, Partial имеет content === null', () => {
    expect(sorted(samplePatch)).toEqual(sorted(filePatchKeys));
    expect(snapshots[0].snapshot.gates.tests).toEqual({ step_idx: 40, exit_code: 0 });

    for (const item of snapshots) {
      expect(Number.isInteger(item.step_count)).toBe(true);
      expect(Number.isInteger(item.first_idx)).toBe(true);
      expect(Number.isInteger(item.last_idx)).toBe(true);
      expect(Number.isInteger(item.snapshot.step_idx)).toBe(true);

      for (const gate of Object.values(item.snapshot.gates)) {
        if (gate !== null) {
          expect(sorted(gate)).toEqual(sorted(gateRunKeys));
          expect(Number.isInteger(gate.step_idx)).toBe(true);
          expect(gate.exit_code === null || Number.isInteger(gate.exit_code)).toBe(true);
        }
      }

      for (const file of Object.values(item.snapshot.files)) {
        if (file.completeness === 'Partial') {
          expect(file.content).toBeNull();
        }
      }
    }
  });
});
