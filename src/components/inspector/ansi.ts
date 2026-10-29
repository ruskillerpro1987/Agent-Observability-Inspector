export interface AnsiStyle {
  fg: string | null;
  bg: string | null;
  bold: boolean;
  italic: boolean;
  underline: boolean;
}

export interface AnsiSpan extends AnsiStyle {
  text: string;
}

function createDefaultStyle(): AnsiStyle {
  return {
    fg: null,
    bg: null,
    bold: false,
    italic: false,
    underline: false,
  };
}

function pushSpan(spans: AnsiSpan[], text: string, style: AnsiStyle): void {
  if (text.length === 0) {
    return;
  }
  const last = spans[spans.length - 1];
  if (
    last !== undefined &&
    last.fg === style.fg &&
    last.bg === style.bg &&
    last.bold === style.bold &&
    last.italic === style.italic &&
    last.underline === style.underline
  ) {
    last.text += text;
  } else {
    spans.push({
      text,
      fg: style.fg,
      bg: style.bg,
      bold: style.bold,
      italic: style.italic,
      underline: style.underline,
    });
  }
}

function applySgr(params: string, style: AnsiStyle): void {
  if (/[^0-9;:]/.test(params)) {
    return;
  }

  const tokens = params.length === 0 ? ['0'] : params.split(/[;:]/);
  const codes: number[] = [];
  for (let k = 0; k < tokens.length; k++) {
    const token = tokens[k].trim();
    if (token === '') {
      codes.push(0);
    } else {
      const num = parseInt(token, 10);
      codes.push(isNaN(num) ? 0 : num);
    }
  }

  let i = 0;
  while (i < codes.length) {
    const code = codes[i];
    if (code === 0) {
      style.fg = null;
      style.bg = null;
      style.bold = false;
      style.italic = false;
      style.underline = false;
    } else if (code === 1) {
      style.bold = true;
    } else if (code === 3) {
      style.italic = true;
    } else if (code === 4) {
      style.underline = true;
    } else if (code === 22) {
      style.bold = false;
    } else if (code === 23) {
      style.italic = false;
    } else if (code === 24) {
      style.underline = false;
    } else if (code >= 30 && code <= 37) {
      style.fg = 'p' + (code - 30);
    } else if (code === 39) {
      style.fg = null;
    } else if (code >= 40 && code <= 47) {
      style.bg = 'p' + (code - 40);
    } else if (code === 49) {
      style.bg = null;
    } else if (code >= 90 && code <= 97) {
      style.fg = 'p' + (code - 90 + 8);
    } else if (code >= 100 && code <= 107) {
      style.bg = 'p' + (code - 100 + 8);
    } else if (code === 38 || code === 48) {
      const isFg = code === 38;
      const mode = codes[i + 1];
      if (mode === 5) {
        if (i + 2 < codes.length) {
          const n = codes[i + 2];
          if (n >= 0 && n <= 255) {
            if (isFg) {
              style.fg = 'p' + n;
            } else {
              style.bg = 'p' + n;
            }
          }
          i += 2;
        } else {
          i += 1;
        }
      } else if (mode === 2) {
        if (i + 4 < codes.length) {
          const r = codes[i + 2];
          const g = codes[i + 3];
          const b = codes[i + 4];
          if (r >= 0 && r <= 255 && g >= 0 && g <= 255 && b >= 0 && b <= 255) {
            const hex =
              '#' +
              r.toString(16).padStart(2, '0') +
              g.toString(16).padStart(2, '0') +
              b.toString(16).padStart(2, '0');
            if (isFg) {
              style.fg = hex;
            } else {
              style.bg = hex;
            }
          }
          i += 4;
        } else {
          i = codes.length;
        }
      }
    }
    i++;
  }
}

export function parseAnsi(input: string): AnsiSpan[] {
  if (input.length === 0) {
    return [];
  }

  const spans: AnsiSpan[] = [];
  const style = createDefaultStyle();
  const len = input.length;
  let textStart = 0;
  let i = 0;

  while (i < len) {
    if (input.charCodeAt(i) === 0x1b) {
      if (i > textStart) {
        pushSpan(spans, input.slice(textStart, i), style);
      }

      if (i + 1 >= len) {
        textStart = len;
        i = len;
        break;
      }

      const nextChar = input.charAt(i + 1);
      if (nextChar === '[') {
        let j = i + 2;
        let isFinal = false;
        while (j < len) {
          const code = input.charCodeAt(j);
          if (code >= 0x40 && code <= 0x7e) {
            isFinal = true;
            const finalChar = input.charAt(j);
            const params = input.slice(i + 2, j);
            if (finalChar === 'm') {
              applySgr(params, style);
            }
            i = j + 1;
            textStart = i;
            break;
          } else if (code >= 0x20 && code <= 0x3f) {
            j++;
          } else {
            break;
          }
        }
        if (!isFinal) {
          if (j < len) {
            i = j;
            textStart = i;
          } else {
            i = len;
            textStart = len;
            break;
          }
        }
      } else if (nextChar === ']') {
        let j = i + 2;
        let terminated = false;
        while (j < len) {
          if (input.charCodeAt(j) === 7) {
            i = j + 1;
            textStart = i;
            terminated = true;
            break;
          }
          if (
            input.charCodeAt(j) === 0x1b &&
            j + 1 < len &&
            input.charAt(j + 1) === '\\'
          ) {
            i = j + 2;
            textStart = i;
            terminated = true;
            break;
          }
          j++;
        }
        if (!terminated) {
          textStart = len;
          i = len;
          break;
        }
      } else {
        i += 2;
        textStart = i;
      }
    } else {
      i++;
    }
  }

  if (textStart < len) {
    pushSpan(spans, input.slice(textStart, len), style);
  }

  return spans;
}

export function stripAnsi(input: string): string {
  if (!input.includes('\x1b')) {
    return input;
  }
  const spans = parseAnsi(input);
  let res = '';
  for (let i = 0; i < spans.length; i++) {
    res += spans[i].text;
  }
  return res;
}
