// @vitest-environment jsdom
// Тесты верификатора шага 8.8: свёрнутые «Сведения» запоминаются в хранилище раскладки (ТЗ docs/tasks/step_8.8_tz.md §3).
import './_guard.mjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const KEY = 'aoi.layout.v1';

async function fresh() {
  vi.resetModules();
  return await import('../src/store/useLayoutStore');
}

const saved = (): Record<string, unknown> => JSON.parse(window.localStorage.getItem(KEY) as string);

beforeEach(() => {
  window.localStorage.clear();
  vi.restoreAllMocks();
});

describe('8.8 infoCollapsed в useLayoutStore', () => {
  it('L1 по умолчанию сведения открыты: infoCollapsed = false, импорт ничего не пишет', async () => {
    const { useLayoutStore } = await fresh();
    expect(useLayoutStore.getState().infoCollapsed).toBe(false);
    expect(window.localStorage.getItem(KEY)).toBeNull();
  });

  it('L2 toggleInfo переключает и каждый раз сохраняет все 6 полей', async () => {
    const { useLayoutStore, LEFT_DEFAULT, RIGHT_DEFAULT } = await fresh();
    useLayoutStore.getState().toggleInfo();
    expect(useLayoutStore.getState().infoCollapsed).toBe(true);
    expect(saved()).toEqual({
      theme: 'system', leftCollapsed: false, rightCollapsed: false, leftWidth: LEFT_DEFAULT, rightWidth: RIGHT_DEFAULT,
      infoCollapsed: true,
    });
    useLayoutStore.getState().toggleInfo();
    expect(useLayoutStore.getState().infoCollapsed).toBe(false);
    expect(saved().infoCollapsed).toBe(false);
  });

  it('L3 toggleInfo не трогает остальные поля', async () => {
    const { useLayoutStore } = await fresh();
    const st = useLayoutStore.getState();
    st.setTheme('dark'); st.toggleLeft(); st.setLeftWidth(333); st.setRightWidth(444);
    useLayoutStore.getState().toggleInfo();
    const s = useLayoutStore.getState();
    expect([s.theme, s.leftCollapsed, s.rightCollapsed, s.leftWidth, s.rightWidth, s.infoCollapsed])
      .toEqual(['dark', true, false, 333, 444, true]);
  });

  it('L4 сохранённое true восстанавливается после перезапуска; прочие поля тоже', async () => {
    window.localStorage.setItem(KEY, JSON.stringify({
      theme: 'light', leftCollapsed: true, rightCollapsed: false, leftWidth: 410, rightWidth: 520, infoCollapsed: true,
    }));
    const { useLayoutStore } = await fresh();
    const s = useLayoutStore.getState();
    expect([s.theme, s.leftCollapsed, s.rightCollapsed, s.leftWidth, s.rightWidth, s.infoCollapsed])
      .toEqual(['light', true, false, 410, 520, true]);
  });

  it('L5 не boolean или нет поля (старое хранилище 5 полей) → false', async () => {
    for (const v of ['yes', 1, 0, null, 'true', {}, []]) {
      window.localStorage.setItem(KEY, JSON.stringify({ theme: 'dark', infoCollapsed: v }));
      const { useLayoutStore } = await fresh();
      expect(useLayoutStore.getState().infoCollapsed, JSON.stringify(v)).toBe(false);
      expect(useLayoutStore.getState().theme).toBe('dark');
    }
    window.localStorage.setItem(KEY, JSON.stringify({ theme: 'dark', leftCollapsed: true, rightCollapsed: true, leftWidth: 300, rightWidth: 400 }));
    const { useLayoutStore } = await fresh();
    expect(useLayoutStore.getState().infoCollapsed).toBe(false);
    expect(useLayoutStore.getState().leftCollapsed).toBe(true);
    window.localStorage.setItem(KEY, JSON.stringify({ infoCollapsed: false }));
    expect((await fresh()).useLayoutStore.getState().infoCollapsed).toBe(false);
  });

  it('L6 reset сворачивание снимает и сохраняет false', async () => {
    window.localStorage.setItem(KEY, JSON.stringify({ infoCollapsed: true }));
    const { useLayoutStore } = await fresh();
    expect(useLayoutStore.getState().infoCollapsed).toBe(true);
    useLayoutStore.getState().reset();
    expect(useLayoutStore.getState().infoCollapsed).toBe(false);
    expect(saved().infoCollapsed).toBe(false);
  });
});
