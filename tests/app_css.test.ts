import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { THEMES, contrastRatio } from '../src/theme/themes';

const css = readFileSync(new URL('../src/App.css', import.meta.url), 'utf8');
const rule = (selector: string): string => {
  const esc = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const m = new RegExp(`(?:^|[}\\s])${esc}\\s*\\{([^}]*)\\}`, 'm').exec(css);
  return m ? m[1] : '';
};

describe('App.css: цвета только из токенов', () => {
  it('нет цветовых литералов (#hex, rgb(), rgba(), hsl(), hsla())', () => {
    expect(css).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
    expect(css).not.toMatch(/\b(?:rgba?|hsla?)\s*\(/i);
  });
  it('все var(--aoi-*) ссылаются на существующие токены', () => {
    const allowed = new Set([
      'bg', 'bg-panel', 'bg-elevated', 'border', 'text', 'text-muted', 'accent', 'accent-text',
      'ok', 'error', 'cancelled', 'focus', 'font-ui', 'font-mono',
    ]);
    const used = [...css.matchAll(/var\(--aoi-([a-z-]+)\)/g)].map((m) => m[1]);
    expect(used.length).toBeGreaterThanOrEqual(8);
    for (const u of used) expect(allowed.has(u), `--aoi-${u}`).toBe(true);
  });
  it('body: фон и цвет текста из токенов', () => {
    const body = rule('body');
    expect(body).toMatch(/background(?:-color)?\s*:\s*var\(--aoi-bg\)/);
    expect(body).toMatch(/(?:^|[;\s])color\s*:\s*var\(--aoi-text\)/);
  });
  it('панели используют фон панели, рамки — токен border', () => {
    expect(rule('.panel')).toMatch(/background(?:-color)?\s*:\s*var\(--aoi-bg-panel\)/);
    expect(css).toMatch(/border[^;{}]*var\(--aoi-border\)/);
  });
  it('карточка шага (8.8): рамка прозрачная и перекрывает inline-значение (!important), фон прозрачный', () => {
    const card = rule('.step-card');
    expect(card).toMatch(/border-color\s*:\s*transparent\s*!important/);
    expect(card).toMatch(/background(?:-color)?\s*:\s*transparent/);
  });
  it('видимый фокус: :focus-visible использует токен focus', () => {
    expect(rule(':focus-visible')).toMatch(/outline[^;]*var\(--aoi-focus\)/);
  });
  it('статус-бар (8.8): спокойный фон панели и приглушённый текст, без акцента', () => {
    const sb = rule('.status-bar');
    expect(sb).toMatch(/background(?:-color)?\s*:\s*var\(--aoi-bg-panel\)/);
    expect(sb).toMatch(/(?:^|[;\s])color\s*:\s*var\(--aoi-text-muted\)/);
    expect(sb).not.toMatch(/--aoi-accent/);
  });
  it('раскладка: .layout — flex, центральная секция сжимается (min-width: 0), панели не сжимаются', () => {
    expect(rule('.layout')).toMatch(/display\s*:\s*flex/);
    expect(css).toMatch(/\.layout\s*>\s*section\s*\{[^}]*min-width\s*:\s*0/);
    expect(rule('.panel')).toMatch(/flex\s*:\s*0\s+0\s+auto/);
  });
  it('ручка изменения ширины: курсор col-resize', () => {
    expect(rule('.resize-handle')).toMatch(/cursor\s*:\s*col-resize/);
  });
});

describe('App.css: окно не прокручивается целиком, шапка и статус-бар закреплены (живая проверка 2.5-B)', () => {
  const first = (...sels: string[]) => sels.map(rule).find((r) => r !== '') ?? '';
  it('.container: колонка ровно в высоту окна (height: 100vh|100dvh) с overflow: hidden', () => {
    const c = rule('.container');
    expect(c).toMatch(/display\s*:\s*flex/);
    expect(c).toMatch(/flex-direction\s*:\s*column/);
    expect(c).toMatch(/(?:^|[;\s])height\s*:\s*100d?vh/);
    expect(c).toMatch(/overflow\s*:\s*hidden/);
  });
  it('.container не использует min-height: 100vh (иначе страница растёт и прокручивается вместе с шапкой)', () => {
    expect(rule('.container')).not.toMatch(/min-height\s*:\s*100d?vh/);
  });
  it('.layout занимает остаток высоты и может сжиматься (flex: 1 …, min-height: 0)', () => {
    const l = rule('.layout');
    expect(l).toMatch(/flex\s*:\s*1\s+1\s+(?:auto|0|0px|0%)/);
    expect(l).toMatch(/min-height\s*:\s*0/);
  });
  it('шапка и статус-бар не сжимаются и не растут (flex: 0 0 auto)', () => {
    expect(first('header', '.app-header')).toMatch(/flex\s*:\s*0\s+0\s+auto/);
    expect(rule('.status-bar')).toMatch(/flex\s*:\s*0\s+0\s+auto/);
  });
  it('прокрутка: у .panel — overflow auto|scroll; у центральной секции прокрутки нет (overflow: hidden), скроллится только лента', () => {
    expect(rule('.panel')).toMatch(/overflow(?:-y)?\s*:\s*(?:auto|scroll)/);
    expect(css).toMatch(/\.layout\s*>\s*section\s*\{[^}]*overflow\s*:\s*hidden/);
    expect(css).not.toMatch(/\.layout\s*>\s*section\s*\{[^}]*overflow(?:-y)?\s*:\s*(?:auto|scroll)/);
  });
  it('body без внешних отступов (margin: 0)', () => {
    expect(rule('body')).toMatch(/(?:^|[;\s])margin\s*:\s*0\s*(?:;|$)/);
  });
});

describe('App.css: центр — лента занимает остаток высоты, единственная прокрутка (диагностика после 2.5-B)', () => {
  const sec = () => /\.layout\s*>\s*section\s*\{([^}]*)\}/.exec(css)?.[1] ?? '';
  const stream = () => {
    const m = /\.layout\s*>\s*section\s*>\s*\[role=["']?list["']?\]\s*\{([^}]*)\}/.exec(css);
    return m ? m[1] : '';
  };
  it('центральная секция — flex-колонка', () => {
    expect(sec()).toMatch(/display\s*:\s*flex/);
    expect(sec()).toMatch(/flex-direction\s*:\s*column/);
  });
  it('секция может сжиматься по высоте (min-height: 0) и считает padding внутри размера (box-sizing: border-box)', () => {
    expect(sec()).toMatch(/min-height\s*:\s*0/);
    expect(sec()).toMatch(/box-sizing\s*:\s*border-box/);
  });
  it('секция сама не прокручивается ни при каком размере окна (overflow: hidden) и имеет отступ', () => {
    expect(sec()).toMatch(/overflow\s*:\s*hidden/);
    expect(sec()).not.toMatch(/overflow-y\s*:\s*(?:auto|scroll)/);
    expect(sec()).toMatch(/(?:^|[;\s])padding\s*:/);
  });
  it('есть правило для ленты `.layout > section > [role="list"]`: flex-grow 1 и min-height: 0', () => {
    expect(stream()).toMatch(/flex\s*:\s*1\s+1\s+(?:0|0px|0%|auto)\b/);
    expect(stream()).toMatch(/min-height\s*:\s*0/);
  });
  it('заголовок и сведения над лентой не сжимаются: у прочих детей секции flex-shrink: 0', () => {
    expect(css).toMatch(/\.layout\s*>\s*section\s*>\s*\*\s*\{[^}]*flex\s*:\s*0\s+0\s+auto/);
  });
  it('в App.css нет высот в vh/dvh, кроме .container (100vh/100dvh)', () => {
    const withoutContainer = css.replace(/\.container\s*\{[^}]*\}/, '');
    expect(withoutContainer).not.toMatch(/\d\s*[dsl]?vh\b/);
  });
  it('внутри секции у заголовка нет большого внешнего отступа: h2 margin-top: 0', () => {
    const m = /\.layout\s*>\s*section\s*>\s*h2\s*\{([^}]*)\}/.exec(css)?.[1] ?? '';
    expect(m).toMatch(/margin(?:-top)?\s*:\s*0(?:px)?(?:\s|;|$)/);
  });
});

describe('App.css: компактные карточки шагов в ленте (2.4-B1)', () => {
  // Правка верификатора (шаг 8.1): строка ленты — строка списка без рамки и фона;
  // наведение — фон elevated, выбор — подложка акцентного цвета и линия слева.
  it('.step-row: курсор-рука, прозрачные рамка и фон, цвет текста из токена', () => {
    const r = rule('.step-row');
    expect(r).toMatch(/cursor\s*:\s*pointer/);
    expect(r).toMatch(/border\s*:\s*1px\s+solid\s+transparent/);
    expect(r).toMatch(/background(?:-color)?\s*:\s*transparent/);
    expect(r).toMatch(/(?:^|[;\s])color\s*:\s*var\(--aoi-text\)/);
  });
  it('.step-row:hover подсвечивает фон токеном bg-elevated', () => {
    expect(rule('.step-row:hover')).toMatch(/background(?:-color)?\s*:\s*var\(--aoi-bg-elevated\)/);
  });
  it('.step-row--selected: подложка с акцентным цветом и линия акцентом слева, чтобы выбор был виден', () => {
    const r = body('.step-row--selected');
    expect(r).toMatch(/background(?:-color)?\s*:\s*color-mix\(in srgb,\s*var\(--aoi-accent\)\s+\d+%,\s*var\(--aoi-bg\)\)/);
    expect(r).toMatch(/box-shadow\s*:\s*inset\s+3px\s+0\s+0\s+var\(--aoi-accent\)/);
  });
  const body = (sel: string): string =>
    [...css.matchAll(/([^{}]+)\{([^}]*)\}/g)]
      .filter((b) => b[1].split(',').map((x) => x.trim()).includes(sel))
      .map((b) => b[2])
      .join(';');
  it('заголовок и краткая строка карточки — в одну строку с многоточием (nowrap, hidden, ellipsis)', () => {
    for (const sel of ['.step-row__head', '.step-row__summary']) {
      expect(body(sel), sel).toMatch(/white-space\s*:\s*nowrap/);
      expect(body(sel), sel).toMatch(/overflow\s*:\s*hidden/);
      expect(body(sel), sel).toMatch(/text-overflow\s*:\s*ellipsis/);
    }
  });
  it('краткая строка приглушена токеном text-muted', () => {
    expect(body('.step-row__summary')).toMatch(/color\s*:\s*var\(--aoi-text-muted\)/);
  });
  it('фокус с клавиатуры не обрезается прокруткой ленты: у .step-row:focus-visible отрицательный outline-offset', () => {
    expect(rule('.step-row:focus-visible')).toMatch(/outline-offset\s*:\s*-\d+px/);
  });
  it('в CSS карточки нет фиксированной высоты (её задаёт компонент: 56px), только содержимое и оформление', () => {
    expect(rule('.step-row')).not.toMatch(/(?:^|[;\s])(?:min-|max-)?height\s*:/);
  });
  it('контраст: приглушённый текст на фоне карточки и выбранной карточки ≥ 4.5 в обеих темах', () => {
    for (const name of ['dark', 'light'] as const) {
      const t = THEMES[name];
      expect(contrastRatio(t.textMuted, t.bgElevated), `${name} elevated`).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(t.textMuted, t.bgPanel), `${name} panel`).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(t.text, t.bgPanel), `${name} text/panel`).toBeGreaterThanOrEqual(7);
    }
  });
});

describe('App.css: вкладки инспектора (2.4-B2a)', () => {
  const body = (sel: string): string =>
    [...css.matchAll(/([^{}]+)\{([^}]*)\}/g)]
      .filter((b) => b[1].split(',').map((x) => x.trim()).includes(sel))
      .map((b) => b[2])
      .join(';');
  it('.inspector-tabs: flex с переносом (узкая панель), нижняя граница из токена', () => {
    const r = body('.inspector-tabs');
    expect(r).toMatch(/display\s*:\s*flex/);
    expect(r).toMatch(/flex-wrap\s*:\s*wrap/);
    expect(r).toMatch(/border-bottom[^;]*var\(--aoi-border\)/);
  });
  it('.inspector-tab: курсор-рука, прозрачный фон, без своей рамки сбоку, приглушённый цвет (перекрывает общее правило кнопок)', () => {
    const r = body('.inspector-tab');
    expect(r).toMatch(/cursor\s*:\s*pointer/);
    expect(r).toMatch(/background(?:-color)?\s*:\s*transparent/);
    expect(r).toMatch(/(?:^|[;\s])color\s*:\s*var\(--aoi-text-muted\)/);
    expect(r).toMatch(/border\s*:\s*none/);
  });
  it('выбранная вкладка: основной цвет текста и акцентная линия снизу', () => {
    const r = body('.inspector-tab[aria-selected="true"]');
    expect(r).toMatch(/(?:^|[;\s])color\s*:\s*var\(--aoi-text\)/);
    expect(r).toMatch(/border-bottom-color\s*:\s*var\(--aoi-accent\)/);
  });
  it('невыбранная вкладка имеет прозрачную линию снизу (высота не прыгает при выборе)', () => {
    expect(body('.inspector-tab')).toMatch(/border-bottom\s*:\s*2px\s+solid\s+transparent/);
  });
  it('.inspector-pre: перенос строк, перенос длинных слов, моноширинный шрифт', () => {
    const r = body('.inspector-pre');
    expect(r).toMatch(/white-space\s*:\s*pre-wrap/);
    expect(r).toMatch(/overflow-wrap\s*:\s*anywhere/);
    expect(r).toMatch(/font-family\s*:\s*var\(--aoi-font-mono\)/);
  });
  it('контраст: приглушённый текст вкладок на фоне панели ≥ 4.5 в обеих темах', () => {
    for (const name of ['dark', 'light'] as const) {
      expect(contrastRatio(THEMES[name].textMuted, THEMES[name].bgPanel), name).toBeGreaterThanOrEqual(4.5);
    }
  });
});

describe('App.css: цветной терминал, вкладки в одну строку, тонкие полосы прокрутки (2.4-B2b)', () => {
  const body = (sel: string): string =>
    [...css.matchAll(/([^{}]+)\{([^}]*)\}/g)]
      .filter((b) => b[1].split(',').map((x) => x.trim()).includes(sel))
      .map((b) => b[2])
      .join(';');
  it('вкладки компактнее: горизонтальный отступ не больше 8px, зазор не больше 4px (4 вкладки помещаются в 327px панели 360px)', () => {
    const pad = /padding\s*:\s*(\d+)px\s+(\d+)px/.exec(body('.inspector-tab'));
    expect(pad).not.toBeNull();
    expect(Number(pad![2])).toBeLessThanOrEqual(8);
    const gap = /gap\s*:\s*(\d+)px/.exec(body('.inspector-tabs'));
    expect(gap).not.toBeNull();
    expect(Number(gap![1])).toBeLessThanOrEqual(4);
  });
  it('.inspector-terminal: фон страницы (токен bg), рамка и скругление, цвет текста из токенов, внутренний отступ', () => {
    const r = body('.inspector-terminal');
    expect(r).toMatch(/background(?:-color)?\s*:\s*var\(--aoi-bg\)/);
    expect(r).toMatch(/border[^;]*var\(--aoi-border\)/);
    expect(r).toMatch(/border-radius\s*:\s*\d+px/);
    expect(r).toMatch(/(?:^|[;\s])color\s*:\s*var\(--aoi-text\)/);
    expect(r).toMatch(/(?:^|[;\s])padding\s*:\s*\d+px/);
  });
  it('цвет текста терминала по умолчанию читаем на его фоне (≥ 7) в обеих темах', () => {
    for (const name of ['dark', 'light'] as const) {
      expect(contrastRatio(THEMES[name].text, THEMES[name].bg), name).toBeGreaterThanOrEqual(7);
    }
  });
  it('тонкие полосы прокрутки: для всех элементов scrollbar-width: thin и scrollbar-color из токенов', () => {
    const r = body('*');
    expect(r).toMatch(/scrollbar-width\s*:\s*thin/);
    expect(r).toMatch(/scrollbar-color\s*:\s*var\(--aoi-[a-z-]+\)\s+(?:transparent|var\(--aoi-[a-z-]+\))/);
  });
  it('ползунок (токен border) заметен на фоне панели и страницы: контраст не ниже 1.3 в обеих темах', () => {
    for (const name of ['dark', 'light'] as const) {
      expect(contrastRatio(THEMES[name].border, THEMES[name].bgPanel), `${name} panel`).toBeGreaterThanOrEqual(1.3);
      expect(contrastRatio(THEMES[name].border, THEMES[name].bg), `${name} bg`).toBeGreaterThanOrEqual(1.3);
    }
  });
});

describe('App.css: страница «Аудит» и переключатель вида (шаг 2.10)', () => {
  it('.view-switch: ряд кнопок с зазором и отступом снизу', () => {
    const r = rule('.view-switch');
    expect(r).toMatch(/display\s*:\s*flex/);
    expect(r).toMatch(/gap\s*:\s*\d+px/);
    expect(r).toMatch(/margin\s*:\s*0 0 \d+px/);
  });
  // Правка верификатора (шаг 8.1): переключатель вида — вкладки, как у инспектора.
  it('выбранная кнопка вида выделена линией акцентного цвета снизу и основным цветом текста', () => {
    const r = rule('.view-switch button[aria-pressed="true"]');
    expect(r).toMatch(/border-bottom-color\s*:\s*var\(--aoi-accent\)/);
    expect(r).toMatch(/(?:^|[;\s])color\s*:\s*var\(--aoi-text\)/);
  });
  it('.audit-panel — единственная прокручиваемая область: занимает остаток высоты секции, min-height 0, overflow auto', () => {
    const r = rule('.layout > section > .audit-panel');
    expect(r).toMatch(/flex\s*:\s*1 1 0%/);
    expect(r).toMatch(/min-height\s*:\s*0/);
    expect(r).toMatch(/overflow(?:-y)?\s*:\s*auto/);
  });
  it('цвет итога: чисто — ok, предупреждения — cancelled, нарушения — error', () => {
    expect(rule('.audit-verdict[data-verdict="clean"]')).toMatch(/(?:^|[;\s])color\s*:\s*var\(--aoi-ok\)/);
    expect(rule('.audit-verdict[data-verdict="warnings"]')).toMatch(/(?:^|[;\s])color\s*:\s*var\(--aoi-cancelled\)/);
    expect(rule('.audit-verdict[data-verdict="violations"]')).toMatch(/(?:^|[;\s])color\s*:\s*var\(--aoi-error\)/);
  });
  it('цвета итога читаемы на фоне панели (≥ 3) в обеих темах', () => {
    for (const name of ['dark', 'light'] as const) {
      for (const k of ['ok', 'cancelled', 'error'] as const) {
        expect(contrastRatio(THEMES[name][k], THEMES[name].bgPanel), `${name} ${k}`).toBeGreaterThanOrEqual(3);
      }
    }
  });
  it('ошибки формы окрашены токеном error', () => {
    expect(rule('.audit-errors')).toMatch(/(?:^|[;\s])color\s*:\s*var\(--aoi-error\)/);
  });
  it('поля формы: на всю ширину, фон и текст из токенов, рамка токена border', () => {
    const r = css.match(/\.audit-form input\[type="text"\],\s*\.audit-form textarea\s*\{([^}]*)\}/)?.[1] ?? '';
    expect(r).toMatch(/width\s*:\s*100%/);
    expect(r).toMatch(/box-sizing\s*:\s*border-box/);
    expect(r).toMatch(/background(?:-color)?\s*:\s*var\(--aoi-bg\)/);
    expect(r).toMatch(/(?:^|[;\s])color\s*:\s*var\(--aoi-text\)/);
    expect(r).toMatch(/border[^;]*var\(--aoi-border\)/);
  });
  it('строка результата: на всю ширину, цвет текста токеном, длинные пути переносятся', () => {
    const r = rule('.audit-row');
    expect(r).toMatch(/width\s*:\s*100%/);
    expect(r).toMatch(/(?:^|[;\s])color\s*:\s*var\(--aoi-text\)/);
    expect(r).toMatch(/overflow-wrap\s*:\s*anywhere/);
    expect(r).toMatch(/text-align\s*:\s*left/);
  });
  it('кнопка-строка: курсор-рука и подсветка при наведении токеном bg-elevated', () => {
    expect(rule('button.audit-row')).toMatch(/cursor\s*:\s*pointer/);
    expect(rule('button.audit-row:hover')).toMatch(/background(?:-color)?\s*:\s*var\(--aoi-bg-elevated\)/);
  });
  it('блоки <pre> страницы переносят длинные строки и не создают горизонтальную прокрутку', () => {
    const r = rule('.audit-panel pre');
    expect(r).toMatch(/white-space\s*:\s*pre-wrap/);
    expect(r).toMatch(/overflow-wrap\s*:\s*anywhere/);
  });
  it('списки страницы без маркеров и отступов', () => {
    const r = rule('.audit-panel ul');
    expect(r).toMatch(/list-style\s*:\s*none/);
    expect(r).toMatch(/padding\s*:\s*0/);
  });
});

describe('App.css: однострочная строка ленты шагов (7.2-B)', () => {
  // Правка верификатора: только правила, у которых список селекторов — ровно sel
  // (общее правило `.step-row__head, .step-row__summary` сюда не входит).
  const solo = (sel: string): string[] =>
    [...css.matchAll(/([^{}]+)\{([^}]*)\}/g)].filter((b) => b[1].trim() === sel).map((b) => b[2]);

  it('.step-row имеет padding: 3px 8px', () => {
    expect(rule('.step-row')).toMatch(/padding\s*:\s*3px\s+8px\b/);
  });

  it('.step-row__summary имеет flex: 1 1 auto и min-width: 0 без дублирования отдельного правила', () => {
    const soloRules = solo('.step-row__summary');
    expect(soloRules).toHaveLength(1);
    const r = soloRules[0];
    expect(r).toMatch(/flex\s*:\s*1\s+1\s+auto/);
    expect(r).toMatch(/min-width\s*:\s*0/);
    expect(r).toMatch(/color\s*:\s*var\(--aoi-text-muted\)/);
    expect(r).toMatch(/font-family\s*:\s*var\(--aoi-font-mono\)/);
    expect(r).toMatch(/font-size\s*:\s*12px/);
  });

  it('новые классы .step-row__idx, .step-row__type, .step-row__problem и модификаторы ошибок', () => {
    const idx = rule('.step-row__idx');
    expect(idx).toMatch(/flex\s*:\s*0\s+0\s+auto/);
    expect(idx).toMatch(/min-width\s*:\s*3ch/);
    expect(idx).toMatch(/text-align\s*:\s*right/);
    expect(idx).toMatch(/color\s*:\s*var\(--aoi-text-muted\)/);
    expect(idx).toMatch(/font-variant-numeric\s*:\s*tabular-nums/);

    const type = rule('.step-row__type');
    expect(type).toMatch(/flex\s*:\s*0\s+0\s+auto/);
    expect(type).toMatch(/color\s*:\s*var\(--aoi-text-muted\)/);
    expect(type).toMatch(/font-size\s*:\s*12px/);

    const problem = rule('.step-row__problem');
    expect(problem).toMatch(/flex\s*:\s*0\s+0\s+auto/);
    expect(problem).toMatch(/font-size\s*:\s*12px/);

    expect(rule('.step-row__problem--error')).toMatch(/(?:^|[;\s])color\s*:\s*var\(--aoi-error\)/);
    expect(rule('.step-row__problem--cancelled')).toMatch(/(?:^|[;\s])color\s*:\s*var\(--aoi-cancelled\)/);
  });
});

