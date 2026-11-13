// Доп. тест верификатора к шагу 6.1. Написан верификатором; агент не имеет права его менять.
// SYNTHETIC-FIXTURE: выдуманные значения, спецификация: docs/tasks/step_6.1_tz.md п.1.1 R5 (в).
// X1: значение без кавычек кончается перед скобкой: ( ) [ ] { } < > в него не входят, даже если цифра стоит до скобки.
//     Мутации, разрешающие скобки в самом значении (при той же проверке цифры), без этого теста выживали.
import './_guard.mjs';
import { describe, expect, it } from 'vitest';
import { maskSecrets } from '../src/analysis/secretMask';

const M = '[скрыто]';

describe('Доп. тест верификатора: маскировка 6.1', () => {
  it('X1: значение без кавычек обрывается на скобке', () => {
    expect(maskSecrets('token=abc12345(x)')).toEqual({ text: `token=${M}(x)`, count: 1 });
    expect(maskSecrets('token=abc12345[0]')).toEqual({ text: `token=${M}[0]`, count: 1 });
    expect(maskSecrets('token=abc12345{y}')).toEqual({ text: `token=${M}{y}`, count: 1 });
    expect(maskSecrets('token=abc12345<z>')).toEqual({ text: `token=${M}<z>`, count: 1 });
    expect(maskSecrets('token=abc12345)')).toEqual({ text: `token=${M})`, count: 1 });
    expect(maskSecrets('token=abc12345]')).toEqual({ text: `token=${M}]`, count: 1 });
  });
});
