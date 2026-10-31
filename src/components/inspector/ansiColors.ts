import type { ThemeName } from '../../theme/themes';

export const ANSI_PALETTE: Record<ThemeName, readonly string[]> = {
  dark: [
    '#8a919e',
    '#f0626d',
    '#5ec27f',
    '#d9b44a',
    '#6ea0f5',
    '#c586e0',
    '#4fc1cf',
    '#c9ccd3',
    '#9aa0ad',
    '#ff7b86',
    '#7ee09c',
    '#f0cb6a',
    '#8bb5ff',
    '#dba0f2',
    '#74d6e3',
    '#f2f4f7',
  ],
  light: [
    '#3b4048',
    '#b3261e',
    '#1b7a3d',
    '#8a5a00',
    '#1f4fbf',
    '#8f3ba8',
    '#0b6b78',
    '#5b616b',
    '#50565f',
    '#c62828',
    '#2a7430',
    '#8d6200',
    '#2f5fd0',
    '#a23fc0',
    '#0f7584',
    '#1f2328',
  ],
};

const HEX_COLOR_REGEX = /^#[0-9a-fA-F]{6}$/;
const INDEXED_COLOR_REGEX = /^p(\d{1,3})$/;
const XTERM_LEVELS = [0, 95, 135, 175, 215, 255] as const;

function toHex(n: number): string {
  return n.toString(16).padStart(2, '0');
}

export function ansiColorToCss(color: string, theme: ThemeName): string | null {
  if (HEX_COLOR_REGEX.test(color)) {
    return color;
  }

  const match = INDEXED_COLOR_REGEX.exec(color);
  if (!match) {
    return null;
  }

  const n = Number(match[1]);
  if (n > 255) {
    return null;
  }

  if (n < 16) {
    return ANSI_PALETTE[theme][n];
  }

  if (n < 232) {
    const i = n - 16;
    const r = XTERM_LEVELS[Math.floor(i / 36)];
    const g = XTERM_LEVELS[Math.floor(i / 6) % 6];
    const b = XTERM_LEVELS[i % 6];
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  }

  const gray = 8 + 10 * (n - 232);
  const hex = toHex(gray);
  return `#${hex}${hex}${hex}`;
}
