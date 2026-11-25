import { create } from 'zustand';
import type { ThemePreference } from '../theme/themes';

export const LAYOUT_STORAGE_KEY = 'aoi.layout.v1';

export const LEFT_MIN = 200;
export const LEFT_DEFAULT = 320;
export const LEFT_MAX = 600;

export const RIGHT_MIN = 240;
export const RIGHT_DEFAULT = 480;
export const RIGHT_MAX = 1000;

export interface LayoutState {
  theme: ThemePreference;
  leftCollapsed: boolean;
  rightCollapsed: boolean;
  leftWidth: number;
  rightWidth: number;
  infoCollapsed: boolean;
}

export interface LayoutActions {
  setTheme: (theme: ThemePreference) => void;
  toggleLeft: () => void;
  toggleRight: () => void;
  setLeftWidth: (width: number) => void;
  setRightWidth: (width: number) => void;
  toggleInfo: () => void;
  reset: () => void;
}

export type LayoutStore = LayoutState & LayoutActions;

interface LayoutPersistedData {
  theme: ThemePreference;
  leftCollapsed: boolean;
  rightCollapsed: boolean;
  leftWidth: number;
  rightWidth: number;
  infoCollapsed: boolean;
}

function safeLoad(): LayoutPersistedData {
  const defaults: LayoutPersistedData = {
    theme: 'system',
    leftCollapsed: false,
    rightCollapsed: false,
    leftWidth: LEFT_DEFAULT,
    rightWidth: RIGHT_DEFAULT,
    infoCollapsed: false,
  };

  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return defaults;
    }
    const raw = window.localStorage.getItem(LAYOUT_STORAGE_KEY);
    if (!raw) {
      return defaults;
    }
    const parsed = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      return defaults;
    }

    const theme: ThemePreference =
      parsed.theme === 'light' || parsed.theme === 'dark' || parsed.theme === 'system'
        ? parsed.theme
        : defaults.theme;

    const leftCollapsed =
      typeof parsed.leftCollapsed === 'boolean'
        ? parsed.leftCollapsed
        : defaults.leftCollapsed;

    const rightCollapsed =
      typeof parsed.rightCollapsed === 'boolean'
        ? parsed.rightCollapsed
        : defaults.rightCollapsed;

    const leftWidth =
      typeof parsed.leftWidth === 'number' && Number.isFinite(parsed.leftWidth)
        ? Math.min(LEFT_MAX, Math.max(LEFT_MIN, Math.round(parsed.leftWidth)))
        : defaults.leftWidth;

    const rightWidth =
      typeof parsed.rightWidth === 'number' && Number.isFinite(parsed.rightWidth)
        ? Math.min(RIGHT_MAX, Math.max(RIGHT_MIN, Math.round(parsed.rightWidth)))
        : defaults.rightWidth;

    const infoCollapsed =
      typeof parsed.infoCollapsed === 'boolean'
        ? parsed.infoCollapsed
        : defaults.infoCollapsed;

    return {
      theme,
      leftCollapsed,
      rightCollapsed,
      leftWidth,
      rightWidth,
      infoCollapsed,
    };
  } catch {
    return defaults;
  }
}

function safeSave(state: LayoutState): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const payload: LayoutPersistedData = {
        theme: state.theme,
        leftCollapsed: state.leftCollapsed,
        rightCollapsed: state.rightCollapsed,
        leftWidth: state.leftWidth,
        rightWidth: state.rightWidth,
        infoCollapsed: state.infoCollapsed,
      };
      window.localStorage.setItem(LAYOUT_STORAGE_KEY, JSON.stringify(payload));
    }
  } catch {
    // getItem/setItem exceptions and storage quotas must not break the app
  }
}

export const useLayoutStore = create<LayoutStore>((set, get) => ({
  ...safeLoad(),

  setTheme: (theme: ThemePreference) => {
    set({ theme });
    safeSave(get());
  },

  toggleLeft: () => {
    set((state) => ({ leftCollapsed: !state.leftCollapsed }));
    safeSave(get());
  },

  toggleRight: () => {
    set((state) => ({ rightCollapsed: !state.rightCollapsed }));
    safeSave(get());
  },

  setLeftWidth: (leftW: number) => {
    if (typeof leftW !== 'number' || !Number.isFinite(leftW)) {
      return;
    }
    const leftWidth = Math.min(LEFT_MAX, Math.max(LEFT_MIN, Math.round(leftW)));
    set({ leftWidth });
    safeSave(get());
  },

  setRightWidth: (rightW: number) => {
    if (typeof rightW !== 'number' || !Number.isFinite(rightW)) {
      return;
    }
    const rightWidth = Math.min(RIGHT_MAX, Math.max(RIGHT_MIN, Math.round(rightW)));
    set({ rightWidth });
    safeSave(get());
  },

  toggleInfo: () => {
    set((state) => ({ infoCollapsed: !state.infoCollapsed }));
    safeSave(get());
  },

  reset: () => {
    set({
      theme: 'system',
      leftCollapsed: false,
      rightCollapsed: false,
      leftWidth: LEFT_DEFAULT,
      rightWidth: RIGHT_DEFAULT,
      infoCollapsed: false,
    });
    safeSave(get());
  },
}));
