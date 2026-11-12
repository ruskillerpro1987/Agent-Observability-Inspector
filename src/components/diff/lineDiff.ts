export type DiffLine =
  | { kind: 'same'; text: string; oldNo: number; newNo: number }
  | { kind: 'del'; text: string; oldNo: number }
  | { kind: 'add'; text: string; newNo: number };

export interface LineDiff {
  lines: DiffLine[];
  added: number;
  removed: number;
  oldNoEol: boolean;
  newNoEol: boolean;
}

export const MAX_DIFF_LINES = 20_000;

interface RawOp {
  kind: 'same' | 'del' | 'add';
  idx: number;
}

interface MiddleSnake {
  xStart: number;
  yStart: number;
  xEnd: number;
  yEnd: number;
}

function splitLines(text: string | null): { lines: string[]; noEol: boolean } {
  if (text === null || text === '') {
    return { lines: [], noEol: false };
  }
  const noEol = !text.endsWith('\n');
  const trimmed = noEol ? text : text.slice(0, -1);
  const lines = trimmed === '' ? [''] : trimmed.split('\n');
  return { lines, noEol };
}

function findMiddleSnake(
  oldLines: string[],
  a0: number,
  n: number,
  newLines: string[],
  b0: number,
  m: number,
  vf: Int32Array,
  vb: Int32Array,
): MiddleSnake {
  const delta = n - m;
  const odd = (delta & 1) !== 0;
  const maxD = Math.ceil((n + m) / 2);
  const offset = maxD + 1;

  vf[offset + 1] = 0;
  vb[offset + 1] = n + 1;

  for (let d = 0; d <= maxD; d++) {
    for (let k = -d; k <= d; k += 2) {
      const down = k === -d || (k !== d && vf[offset + k - 1] < vf[offset + k + 1]);
      const xStart = down ? vf[offset + k + 1] : vf[offset + k - 1] + 1;
      const yStart = xStart - k;
      let x = xStart;
      let y = yStart;
      while (x < n && y < m && oldLines[a0 + x] === newLines[b0 + y]) {
        x++;
        y++;
      }
      vf[offset + k] = x;

      if (odd) {
        const c = k - delta;
        if (c >= -(d - 1) && c <= d - 1 && x >= vb[offset + c]) {
          return { xStart, yStart, xEnd: x, yEnd: y };
        }
      }
    }

    for (let c = -d; c <= d; c += 2) {
      const k = delta + c;
      const left = c === -d || (c !== d && vb[offset + c + 1] <= vb[offset + c - 1]);
      const xEnd = left ? vb[offset + c + 1] - 1 : vb[offset + c - 1];
      const yEnd = xEnd - k;
      let x = xEnd;
      let y = yEnd;
      while (x > 0 && y > 0 && oldLines[a0 + x - 1] === newLines[b0 + y - 1]) {
        x--;
        y--;
      }
      vb[offset + c] = x;

      if (!odd && k >= -d && k <= d && vf[offset + k] >= x) {
        return { xStart: x, yStart: y, xEnd, yEnd };
      }
    }
  }

  return { xStart: 0, yStart: 0, xEnd: n, yEnd: m };
}

function diffRange(
  oldLines: string[],
  a0: number,
  a1: number,
  newLines: string[],
  b0: number,
  b1: number,
  vf: Int32Array,
  vb: Int32Array,
  ops: RawOp[],
): void {
  let leftA = a0;
  let rightA = a1;
  let leftB = b0;
  let rightB = b1;

  while (leftA < rightA && leftB < rightB && oldLines[leftA] === newLines[leftB]) {
    ops.push({ kind: 'same', idx: leftA });
    leftA++;
    leftB++;
  }

  let suffixCount = 0;
  while (
    leftA < rightA &&
    leftB < rightB &&
    oldLines[rightA - 1] === newLines[rightB - 1]
  ) {
    rightA--;
    rightB--;
    suffixCount++;
  }

  const n = rightA - leftA;
  const m = rightB - leftB;

  if (n === 0) {
    for (let j = leftB; j < rightB; j++) {
      ops.push({ kind: 'add', idx: j });
    }
  } else if (m === 0) {
    for (let i = leftA; i < rightA; i++) {
      ops.push({ kind: 'del', idx: i });
    }
  } else {
    const snake = findMiddleSnake(oldLines, leftA, n, newLines, leftB, m, vf, vb);
    diffRange(oldLines, leftA, leftA + snake.xStart, newLines, leftB, leftB + snake.yStart, vf, vb, ops);
    for (let x = snake.xStart; x < snake.xEnd; x++) {
      ops.push({ kind: 'same', idx: leftA + x });
    }
    diffRange(oldLines, leftA + snake.xEnd, rightA, newLines, leftB + snake.yEnd, rightB, vf, vb, ops);
  }

  for (let s = 0; s < suffixCount; s++) {
    ops.push({ kind: 'same', idx: rightA + s });
  }
}

/**
 * Computes a minimal line-by-line diff using linear-space Myers (`O((N+M)*D)`).
 * Orders deletions before additions inside each replacement hunk.
 */
export function lineDiff(
  oldText: string | null,
  newText: string | null,
): LineDiff | { tooLarge: true; oldLines: number; newLines: number } {
  const { lines: oldLines, noEol: oldNoEol } = splitLines(oldText);
  const { lines: newLines, noEol: newNoEol } = splitLines(newText);

  if (oldLines.length + newLines.length > MAX_DIFF_LINES) {
    return {
      tooLarge: true,
      oldLines: oldLines.length,
      newLines: newLines.length,
    };
  }

  const maxSize = oldLines.length + newLines.length + 4;
  const vf = new Int32Array(maxSize);
  const vb = new Int32Array(maxSize);
  const ops: RawOp[] = [];

  diffRange(oldLines, 0, oldLines.length, newLines, 0, newLines.length, vf, vb, ops);

  const lines: DiffLine[] = [];
  let oldNo = 1;
  let newNo = 1;
  let added = 0;
  let removed = 0;
  const pendingDels: number[] = [];
  const pendingAdds: number[] = [];

  const flushHunk = () => {
    for (const idx of pendingDels) {
      lines.push({ kind: 'del', text: oldLines[idx], oldNo: oldNo++ });
      removed++;
    }
    for (const idx of pendingAdds) {
      lines.push({ kind: 'add', text: newLines[idx], newNo: newNo++ });
      added++;
    }
    pendingDels.length = 0;
    pendingAdds.length = 0;
  };

  for (const op of ops) {
    if (op.kind === 'del') {
      pendingDels.push(op.idx);
    } else if (op.kind === 'add') {
      pendingAdds.push(op.idx);
    } else {
      flushHunk();
      lines.push({ kind: 'same', text: oldLines[op.idx], oldNo: oldNo++, newNo: newNo++ });
    }
  }
  flushHunk();

  return {
    lines,
    added,
    removed,
    oldNoEol,
    newNoEol,
  };
}
