// Написан tester по ТЗ 4.2-A.
import '../../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import { lineDiff, MAX_DIFF_LINES, type DiffLine, type LineDiff } from './lineDiff';

function isLineDiff(res: ReturnType<typeof lineDiff>): res is LineDiff {
  return !('tooLarge' in res);
}

function splitSpecLines(text: string | null): string[] {
  if (text === null || text === '') return [];
  const trimmed = text.endsWith('\n') ? text.slice(0, -1) : text;
  if (trimmed === '') return [''];
  return trimmed.split('\n');
}

function lcsLength(a: string[], b: string[]): number {
  const dp = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] =
        a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }
  return dp[a.length][b.length];
}

function assertLineInvariants(oldText: string | null, newText: string | null, diff: LineDiff) {
  const oldLines = splitSpecLines(oldText);
  const newLines = splitSpecLines(newText);

  const rebuiltOld: string[] = [];
  const rebuiltNew: string[] = [];
  let expectedOldNo = 1;
  let expectedNewNo = 1;
  let sameCount = 0;
  let addCount = 0;
  let delCount = 0;
  let sawAddInHunk = false;

  for (const line of diff.lines) {
    if (line.kind === 'same') {
      expect(line.oldNo).toBe(expectedOldNo++);
      expect(line.newNo).toBe(expectedNewNo++);
      rebuiltOld.push(line.text);
      rebuiltNew.push(line.text);
      sameCount++;
      sawAddInHunk = false;
    } else if (line.kind === 'del') {
      expect(sawAddInHunk, 'внутри блока замены все del обязаны идти до add').toBe(false);
      expect(line.oldNo).toBe(expectedOldNo++);
      rebuiltOld.push(line.text);
      delCount++;
    } else {
      expect(line.newNo).toBe(expectedNewNo++);
      rebuiltNew.push(line.text);
      addCount++;
      sawAddInHunk = true;
    }
  }

  expect(rebuiltOld).toEqual(oldLines);
  expect(rebuiltNew).toEqual(newLines);
  expect(diff.added).toBe(addCount);
  expect(diff.removed).toBe(delCount);
  expect(sameCount + delCount).toBe(oldLines.length);
  expect(sameCount + addCount).toBe(newLines.length);
}

function makeRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

describe('lineDiff', () => {
  it('L1: null и "" дают 0 строк и noEol === false; добавление и удаление с нуля точны', () => {
    for (const [a, b] of [
      [null, null],
      ['', ''],
      [null, ''],
      ['', null],
    ] as const) {
      const r = lineDiff(a, b);
      expect(isLineDiff(r)).toBe(true);
      if (isLineDiff(r)) {
        expect(r).toEqual({
          lines: [],
          added: 0,
          removed: 0,
          oldNoEol: false,
          newNoEol: false,
        });
      }
    }

    const ins = lineDiff(null, 'one\ntwo\n');
    expect(isLineDiff(ins)).toBe(true);
    if (isLineDiff(ins)) {
      expect(ins).toEqual({
        lines: [
          { kind: 'add', text: 'one', newNo: 1 },
          { kind: 'add', text: 'two', newNo: 2 },
        ],
        added: 2,
        removed: 0,
        oldNoEol: false,
        newNoEol: false,
      });
    }

    const del = lineDiff('one\ntwo\n', null);
    expect(isLineDiff(del)).toBe(true);
    if (isLineDiff(del)) {
      expect(del).toEqual({
        lines: [
          { kind: 'del', text: 'one', oldNo: 1 },
          { kind: 'del', text: 'two', oldNo: 2 },
        ],
        added: 0,
        removed: 2,
        oldNoEol: false,
        newNoEol: false,
      });
    }
  });

  it('L2: разбиение по \\n, завершающий \\n не создаёт пустую строку, а \\r сохраняется внутри строки', () => {
    const trailingEmpty = lineDiff('a\n', 'a\n\n');
    expect(isLineDiff(trailingEmpty)).toBe(true);
    if (isLineDiff(trailingEmpty)) {
      expect(trailingEmpty.lines).toEqual([
        { kind: 'same', text: 'a', oldNo: 1, newNo: 1 },
        { kind: 'add', text: '', newNo: 2 },
      ]);
      expect(trailingEmpty.added).toBe(1);
      expect(trailingEmpty.removed).toBe(0);
    }

    const crlfVsLf = lineDiff('a\r\n', 'a\n');
    expect(isLineDiff(crlfVsLf)).toBe(true);
    if (isLineDiff(crlfVsLf)) {
      expect(crlfVsLf.lines).toEqual([
        { kind: 'del', text: 'a\r', oldNo: 1 },
        { kind: 'add', text: 'a', newNo: 1 },
      ]);
      expect(crlfVsLf.added).toBe(1);
      expect(crlfVsLf.removed).toBe(1);
      expect(crlfVsLf.oldNoEol).toBe(false);
      expect(crlfVsLf.newNoEol).toBe(false);
    }
  });

  it('L3: минимальный дифф: в блоке замены все del идут до add, нумерация 1-based без пропусков', () => {
    const oldText = 'head\nold1\nold2\ntail\n';
    const newText = 'head\nnew1\nnew2\nnew3\ntail\n';
    const r = lineDiff(oldText, newText);
    expect(isLineDiff(r)).toBe(true);
    if (isLineDiff(r)) {
      const expected: DiffLine[] = [
        { kind: 'same', text: 'head', oldNo: 1, newNo: 1 },
        { kind: 'del', text: 'old1', oldNo: 2 },
        { kind: 'del', text: 'old2', oldNo: 3 },
        { kind: 'add', text: 'new1', newNo: 2 },
        { kind: 'add', text: 'new2', newNo: 3 },
        { kind: 'add', text: 'new3', newNo: 4 },
        { kind: 'same', text: 'tail', oldNo: 4, newNo: 5 },
      ];
      expect(r.lines).toEqual(expected);
      expect(r.removed).toBe(2);
      expect(r.added).toBe(3);
      assertLineInvariants(oldText, newText, r);
    }
  });

  it('L4: различие только в завершающем \\n даёт 0 правок и отражается в oldNoEol / newNoEol', () => {
    const r1 = lineDiff('a\nb', 'a\nb\n');
    expect(isLineDiff(r1)).toBe(true);
    if (isLineDiff(r1)) {
      expect(r1).toEqual({
        lines: [
          { kind: 'same', text: 'a', oldNo: 1, newNo: 1 },
          { kind: 'same', text: 'b', oldNo: 2, newNo: 2 },
        ],
        added: 0,
        removed: 0,
        oldNoEol: true,
        newNoEol: false,
      });
    }

    const r2 = lineDiff('a\n', 'a');
    expect(isLineDiff(r2)).toBe(true);
    if (isLineDiff(r2)) {
      expect(r2.added).toBe(0);
      expect(r2.removed).toBe(0);
      expect(r2.oldNoEol).toBe(false);
      expect(r2.newNoEol).toBe(true);
    }

    const r3 = lineDiff('', 'a');
    expect(isLineDiff(r3)).toBe(true);
    if (isLineDiff(r3)) {
      expect(r3.oldNoEol).toBe(false);
      expect(r3.newNoEol).toBe(true);
      expect(r3.added).toBe(1);
    }
  });

  it('L5: ограничение MAX_DIFF_LINES === 20_000 — на границе считается, свыше возвращает { tooLarge: true }', () => {
    expect(MAX_DIFF_LINES).toBe(20_000);

    const lines10k = Array.from({ length: 10_000 }, (_, i) => `line_${i}`).join('\n') + '\n';
    const atLimit = lineDiff(lines10k, lines10k);
    expect(isLineDiff(atLimit)).toBe(true);
    if (isLineDiff(atLimit)) {
      expect(atLimit.lines).toHaveLength(10_000);
      expect(atLimit.added).toBe(0);
      expect(atLimit.removed).toBe(0);
    }

    const lines10kPlus1 = `${lines10k}extra\n`;
    expect(lineDiff(lines10k, lines10kPlus1)).toEqual({
      tooLarge: true,
      oldLines: 10_000,
      newLines: 10_001,
    });

    const lines20kPlus1 = Array.from({ length: 20_001 }, (_, i) => `x_${i}`).join('\n');
    expect(lineDiff(lines20kPlus1, null)).toEqual({
      tooLarge: true,
      oldLines: 20_001,
      newLines: 0,
    });
  });

  it('L6: детерминированность — повторные вызовы на неоднозначных входах дают идентичный результат', () => {
    const a = 'x\ny\nz\nx\ny\n';
    const b = 'y\nx\nz\ny\nx\n';
    const first = lineDiff(a, b);
    for (let i = 0; i < 5; i++) {
      expect(lineDiff(a, b)).toEqual(first);
    }
  });

  it('L7: производительность — 10_000 + 10_000 строк с 10 изменениями укладываются в <= 5000 мс', () => {
    const base = Array.from({ length: 10_000 }, (_, i) => `row_${i}`);
    const modified = [...base];
    for (let k = 0; k < 10; k++) {
      const idx = 500 + k * 900;
      modified[idx] = `row_${idx}_changed`;
    }
    const oldText = base.join('\n') + '\n';
    const newText = modified.join('\n') + '\n';

    const t0 = performance.now();
    const res = lineDiff(oldText, newText);
    const elapsedMs = performance.now() - t0;

    expect(elapsedMs).toBeLessThanOrEqual(5000);
    expect(isLineDiff(res)).toBe(true);
    if (isLineDiff(res)) {
      expect(res.added).toBe(10);
      expect(res.removed).toBe(10);
      expect(res.lines.filter((l) => l.kind === 'same')).toHaveLength(9_990);
    }
  });

  it('L8: перебор LCS с фиксированным сидом на 60 случайных парах — same === LCS, восстановление и порядок del<add', () => {
    const rng = makeRng(0x42a1_5eed);
    const tokens = ['A', 'B', 'C', 'D'];
    const genText = (len: number, noEol: boolean) => {
      if (len === 0) return '';
      const arr = Array.from({ length: len }, () => tokens[Math.floor(rng() * tokens.length)]);
      return noEol ? arr.join('\n') : arr.join('\n') + '\n';
    };

    for (let i = 0; i < 60; i++) {
      const lenA = Math.floor(rng() * 13);
      const lenB = Math.floor(rng() * 13);
      const oldText = genText(lenA, rng() < 0.3);
      const newText = genText(lenB, rng() < 0.3);
      const res = lineDiff(oldText, newText);
      expect(isLineDiff(res)).toBe(true);
      if (isLineDiff(res)) {
        const expectedLcs = lcsLength(splitSpecLines(oldText), splitSpecLines(newText));
        const actualSame = res.lines.filter((l) => l.kind === 'same').length;
        expect(actualSame, `case ${i}`).toBe(expectedLcs);
        assertLineInvariants(oldText, newText, res);
      }
    }
  });
});
