export type ThemeName = 'light' | 'dark';
export type ThemePreference = 'system' | ThemeName;

export const TOKEN_KEYS = [
  'bg',
  'bgPanel',
  'bgElevated',
  'border',
  'text',
  'textMuted',
  'accent',
  'accentText',
  'ok',
  'error',
  'cancelled',
  'focus',
] as const;

export type TokenKey = (typeof TOKEN_KEYS)[number];
export type ThemeTokens = Record<TokenKey, string>;

export const THEMES: Record<ThemeName, ThemeTokens> = {
  dark: {
    bg: '#17181c',
    bgPanel: '#1e2025',
    bgElevated: '#272a31',
    border: '#3a3e48',
    text: '#d7dae0',
    textMuted: '#9aa0ad',
    accent: '#3b6fe0',
    accentText: '#ffffff',
    ok: '#4ec28a',
    error: '#f2707a',
    cancelled: '#d9a441',
    focus: '#6ea8ff',
  },
  light: {
    bg: '#eef0f3',
    bgPanel: '#f7f8fa',
    bgElevated: '#ffffff',
    border: '#c3c8d1',
    text: '#1f2328',
    textMuted: '#555c67',
    accent: '#2f5fd0',
    accentText: '#ffffff',
    ok: '#17703f',
    error: '#b72a36',
    cancelled: '#8a5a00',
    focus: '#2f5fd0',
  },
};

export function resolveTheme(pref: ThemePreference, systemPrefersDark: boolean): ThemeName {
  if (pref === 'system') {
    return systemPrefersDark ? 'dark' : 'light';
  }
  return pref;
}

const HEX_REGEX = /^#[0-9a-fA-F]{6}$/;

function channelLuminance(c: number): number {
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function hexToLuminance(hex: string): number {
  if (!HEX_REGEX.test(hex)) {
    throw new Error(`Invalid hex color format: expected #rrggbb, got "${hex}"`);
  }
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;

  return 0.2126 * channelLuminance(r) + 0.7152 * channelLuminance(g) + 0.0722 * channelLuminance(b);
}

export function contrastRatio(a: string, b: string): number {
  const lumA = hexToLuminance(a);
  const lumB = hexToLuminance(b);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}

export function cssVarName(key: TokenKey): string {
  return '--aoi-' + key.replace(/([A-Z])/g, '-$1').toLowerCase();
}

export function applyTheme(el: HTMLElement, name: ThemeName): void {
  el.dataset.theme = name;
  const tokens = THEMES[name];
  for (const key of TOKEN_KEYS) {
    el.style.setProperty(cssVarName(key), tokens[key]);
  }
  el.style.setProperty('color-scheme', name);
}
