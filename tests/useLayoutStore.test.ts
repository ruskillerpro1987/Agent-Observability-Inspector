// @vitest-environment jsdom
import { describe, it, expect, beforeEach, vi } from 'vitest';

const KEY = 'aoi.layout.v1';

async function fresh() {
  vi.resetModules();
  return await import('../src/store/useLayoutStore');
}

beforeEach(() => {
  window.localStorage.clear();
  vi.restoreAllMocks();
});

describe('константы', () => {
  it('ключ хранилища и границы ширин', async () => {
    const m = await fresh();
    expect(m.LAYOUT_STORAGE_KEY).toBe(KEY);
    expect([m.LEFT_MIN, m.LEFT_DEFAULT, m.LEFT_MAX]).toEqual([200, 320, 600]);
    expect([m.RIGHT_MIN, m.RIGHT_DEFAULT, m.RIGHT_MAX]).toEqual([240, 480, 1000]);
  });
});

describe('значения по умолчанию', () => {
  it('пустое хранилище → defaults', async () => {
    const { useLayoutStore, LEFT_DEFAULT, RIGHT_DEFAULT } = await fresh();
    const s = useLayoutStore.getState();
    expect({
      theme: s.theme, leftCollapsed: s.leftCollapsed, rightCollapsed: s.rightCollapsed,
      leftWidth: s.leftWidth, rightWidth: s.rightWidth,
    }).toEqual({ theme: 'system', leftCollapsed: false, rightCollapsed: false, leftWidth: LEFT_DEFAULT, rightWidth: RIGHT_DEFAULT });
  });
  it('импорт модуля ничего не пишет в хранилище', async () => {
    await fresh();
    expect(window.localStorage.getItem(KEY)).toBeNull();
  });
});

describe('действия', () => {
  it('setTheme', async () => {
    const { useLayoutStore } = await fresh();
    useLayoutStore.getState().setTheme('dark');
    expect(useLayoutStore.getState().theme).toBe('dark');
    useLayoutStore.getState().setTheme('light');
    expect(useLayoutStore.getState().theme).toBe('light');
    useLayoutStore.getState().setTheme('system');
    expect(useLayoutStore.getState().theme).toBe('system');
  });
  it('toggleLeft / toggleRight независимы и обратимы', async () => {
    const { useLayoutStore } = await fresh();
    const st = () => useLayoutStore.getState();
    st().toggleLeft();
    expect([st().leftCollapsed, st().rightCollapsed]).toEqual([true, false]);
    st().toggleRight();
    expect([st().leftCollapsed, st().rightCollapsed]).toEqual([true, true]);
    st().toggleLeft();
    expect([st().leftCollapsed, st().rightCollapsed]).toEqual([false, true]);
    st().toggleRight();
    expect([st().leftCollapsed, st().rightCollapsed]).toEqual([false, false]);
  });
  it('setLeftWidth: значение в диапазоне сохраняется, округляется до целого', async () => {
    const { useLayoutStore } = await fresh();
    useLayoutStore.getState().setLeftWidth(410);
    expect(useLayoutStore.getState().leftWidth).toBe(410);
    useLayoutStore.getState().setLeftWidth(410.6);
    expect(useLayoutStore.getState().leftWidth).toBe(411);
  });
  it('setLeftWidth: границы 200..600 включительно, за границей — зажим', async () => {
    const { useLayoutStore } = await fresh();
    const set = (n: number) => { useLayoutStore.getState().setLeftWidth(n); return useLayoutStore.getState().leftWidth; };
    expect(set(200)).toBe(200);
    expect(set(600)).toBe(600);
    expect(set(199)).toBe(200);
    expect(set(601)).toBe(600);
    expect(set(-50)).toBe(200);
    expect(set(99999)).toBe(600);
  });
  it('setRightWidth: границы RIGHT_MIN..RIGHT_MAX включительно, за границей — зажим', async () => {
    const { useLayoutStore, RIGHT_MIN, RIGHT_MAX } = await fresh();
    const set = (n: number) => { useLayoutStore.getState().setRightWidth(n); return useLayoutStore.getState().rightWidth; };
    expect(set(RIGHT_MIN)).toBe(RIGHT_MIN);
    expect(set(RIGHT_MAX)).toBe(RIGHT_MAX);
    expect(set(RIGHT_MIN - 1)).toBe(RIGHT_MIN);
    expect(set(RIGHT_MAX + 1)).toBe(RIGHT_MAX);
    expect(set(0)).toBe(RIGHT_MIN);
    expect(set(99999)).toBe(RIGHT_MAX);
    expect(set(450.4)).toBe(450);
  });
  it('ширины левой и правой панелей независимы', async () => {
    const { useLayoutStore, RIGHT_DEFAULT } = await fresh();
    useLayoutStore.getState().setLeftWidth(250);
    expect(useLayoutStore.getState().rightWidth).toBe(RIGHT_DEFAULT);
    useLayoutStore.getState().setRightWidth(500);
    expect(useLayoutStore.getState().leftWidth).toBe(250);
  });
  it('NaN и ±Infinity игнорируются (состояние и хранилище не меняются)', async () => {
    const { useLayoutStore } = await fresh();
    useLayoutStore.getState().setLeftWidth(300);
    useLayoutStore.getState().setRightWidth(400);
    const before = window.localStorage.getItem(KEY);
    for (const bad of [NaN, Infinity, -Infinity]) {
      useLayoutStore.getState().setLeftWidth(bad);
      useLayoutStore.getState().setRightWidth(bad);
    }
    expect(useLayoutStore.getState().leftWidth).toBe(300);
    expect(useLayoutStore.getState().rightWidth).toBe(400);
    expect(window.localStorage.getItem(KEY)).toBe(before);
  });
  it('схлопывание не меняет ширину (после разворота ширина прежняя)', async () => {
    const { useLayoutStore } = await fresh();
    useLayoutStore.getState().setLeftWidth(430);
    useLayoutStore.getState().setRightWidth(520);
    useLayoutStore.getState().toggleLeft();
    useLayoutStore.getState().toggleRight();
    expect(useLayoutStore.getState().leftWidth).toBe(430);
    expect(useLayoutStore.getState().rightWidth).toBe(520);
    useLayoutStore.getState().toggleLeft();
    expect(useLayoutStore.getState().leftWidth).toBe(430);
  });
  it('reset возвращает defaults и перезаписывает хранилище', async () => {
    const { useLayoutStore, LEFT_DEFAULT, RIGHT_DEFAULT } = await fresh();
    const st = useLayoutStore.getState();
    st.setTheme('dark'); st.toggleLeft(); st.toggleRight(); st.setLeftWidth(500); st.setRightWidth(600); st.toggleInfo();
    useLayoutStore.getState().reset();
    const s = useLayoutStore.getState();
    expect([s.theme, s.leftCollapsed, s.rightCollapsed, s.leftWidth, s.rightWidth, s.infoCollapsed])
      .toEqual(['system', false, false, LEFT_DEFAULT, RIGHT_DEFAULT, false]);
    expect(JSON.parse(window.localStorage.getItem(KEY) as string)).toEqual({
      theme: 'system', leftCollapsed: false, rightCollapsed: false, leftWidth: LEFT_DEFAULT, rightWidth: RIGHT_DEFAULT,
      infoCollapsed: false,
    });
  });
});

describe('сохранение', () => {
  it('каждое действие пишет в localStorage ровно 6 полей (с шага 8.8 — и infoCollapsed)', async () => {
    const { useLayoutStore, LEFT_DEFAULT, RIGHT_DEFAULT } = await fresh();
    useLayoutStore.getState().setTheme('dark');
    expect(JSON.parse(window.localStorage.getItem(KEY) as string)).toEqual({
      theme: 'dark', leftCollapsed: false, rightCollapsed: false, leftWidth: LEFT_DEFAULT, rightWidth: RIGHT_DEFAULT,
      infoCollapsed: false,
    });
    useLayoutStore.getState().toggleLeft();
    useLayoutStore.getState().toggleRight();
    useLayoutStore.getState().setLeftWidth(333);
    useLayoutStore.getState().setRightWidth(444);
    expect(JSON.parse(window.localStorage.getItem(KEY) as string)).toEqual({
      theme: 'dark', leftCollapsed: true, rightCollapsed: true, leftWidth: 333, rightWidth: 444,
      infoCollapsed: false,
    });
    useLayoutStore.getState().toggleInfo();
    expect(JSON.parse(window.localStorage.getItem(KEY) as string)).toEqual({
      theme: 'dark', leftCollapsed: true, rightCollapsed: true, leftWidth: 333, rightWidth: 444,
      infoCollapsed: true,
    });
  });
  it('в хранилище попадает уже зажатое значение', async () => {
    const { useLayoutStore } = await fresh();
    useLayoutStore.getState().setLeftWidth(5000);
    expect(JSON.parse(window.localStorage.getItem(KEY) as string).leftWidth).toBe(600);
  });
  it('сохранённое состояние восстанавливается после перезагрузки модуля', async () => {
    window.localStorage.setItem(KEY, JSON.stringify({
      theme: 'light', leftCollapsed: true, rightCollapsed: true, leftWidth: 410, rightWidth: 520,
    }));
    const { useLayoutStore } = await fresh();
    const s = useLayoutStore.getState();
    expect([s.theme, s.leftCollapsed, s.rightCollapsed, s.leftWidth, s.rightWidth])
      .toEqual(['light', true, true, 410, 520]);
  });
  it('цикл: действие → «перезапуск» → то же состояние', async () => {
    let m = await fresh();
    m.useLayoutStore.getState().setTheme('dark');
    m.useLayoutStore.getState().toggleRight();
    m.useLayoutStore.getState().setLeftWidth(280);
    m = await fresh();
    const s = m.useLayoutStore.getState();
    expect([s.theme, s.leftCollapsed, s.rightCollapsed, s.leftWidth, s.rightWidth])
      .toEqual(['dark', false, true, 280, m.RIGHT_DEFAULT]);
  });
});

describe('устойчивость к плохим данным', () => {
  it('битый JSON → defaults, без исключения', async () => {
    window.localStorage.setItem(KEY, '{not json');
    const { useLayoutStore } = await fresh();
    expect(useLayoutStore.getState().leftWidth).toBe(320);
    expect(useLayoutStore.getState().theme).toBe('system');
  });
  it('не объект (null, число, массив, строка) → defaults', async () => {
    for (const raw of ['null', '42', '[1,2]', '"dark"']) {
      window.localStorage.setItem(KEY, raw);
      const { useLayoutStore, LEFT_DEFAULT, RIGHT_DEFAULT } = await fresh();
      const s = useLayoutStore.getState();
      expect([s.theme, s.leftCollapsed, s.rightCollapsed, s.leftWidth, s.rightWidth], raw)
        .toEqual(['system', false, false, LEFT_DEFAULT, RIGHT_DEFAULT]);
    }
  });
  it('неизвестная тема → system; остальные поля сохраняются', async () => {
    window.localStorage.setItem(KEY, JSON.stringify({ theme: 'solarized', leftWidth: 410 }));
    const { useLayoutStore } = await fresh();
    expect(useLayoutStore.getState().theme).toBe('system');
    expect(useLayoutStore.getState().leftWidth).toBe(410);
  });
  it('поля неверного типа заменяются на defaults по отдельности', async () => {
    window.localStorage.setItem(KEY, JSON.stringify({
      theme: 'dark', leftCollapsed: 'yes', rightCollapsed: 1, leftWidth: '300', rightWidth: null,
    }));
    const { useLayoutStore, LEFT_DEFAULT, RIGHT_DEFAULT } = await fresh();
    const s = useLayoutStore.getState();
    expect([s.theme, s.leftCollapsed, s.rightCollapsed, s.leftWidth, s.rightWidth])
      .toEqual(['dark', false, false, LEFT_DEFAULT, RIGHT_DEFAULT]);
  });
  it('ширины вне диапазона зажимаются при загрузке', async () => {
    window.localStorage.setItem(KEY, JSON.stringify({ leftWidth: 10, rightWidth: 9999 }));
    const { useLayoutStore, LEFT_MIN, LEFT_MAX, RIGHT_MIN, RIGHT_MAX } = await fresh();
    expect(useLayoutStore.getState().leftWidth).toBe(LEFT_MIN);
    expect(useLayoutStore.getState().rightWidth).toBe(RIGHT_MAX);
    window.localStorage.setItem(KEY, JSON.stringify({ leftWidth: 9999, rightWidth: 10 }));
    const again = await fresh();
    expect(again.useLayoutStore.getState().leftWidth).toBe(LEFT_MAX);
    expect(again.useLayoutStore.getState().rightWidth).toBe(RIGHT_MIN);
  });
  it('нечисловая ширина (NaN из JSON невозможен, но Infinity-строка и null) → default', async () => {
    window.localStorage.setItem(KEY, '{"leftWidth":1e999,"rightWidth":-1e999}');
    const { useLayoutStore, LEFT_DEFAULT, RIGHT_DEFAULT } = await fresh();
    expect(useLayoutStore.getState().leftWidth).toBe(LEFT_DEFAULT);
    expect(useLayoutStore.getState().rightWidth).toBe(RIGHT_DEFAULT);
  });
  it('getItem бросает → defaults, без исключения', async () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('denied'); });
    const { useLayoutStore } = await fresh();
    expect(useLayoutStore.getState().leftWidth).toBe(320);
  });
  it('setItem бросает → действия работают, исключения нет', async () => {
    const { useLayoutStore } = await fresh();
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('quota'); });
    expect(() => useLayoutStore.getState().toggleLeft()).not.toThrow();
    expect(() => useLayoutStore.getState().setTheme('dark')).not.toThrow();
    expect(useLayoutStore.getState().leftCollapsed).toBe(true);
    expect(useLayoutStore.getState().theme).toBe('dark');
  });
});
