// Раскладка карточки задана CSS-файлом (шаг 2.3-E). Написан верификатором; агент не имеет права его менять.
// Высоты оценки (estimateStepHeight) откалиброваны в настоящем Chromium именно под эти правила, поэтому файл сверяется целиком.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const norm = (s: string) => s.replace(/\s+/g, ' ').trim();
const css = norm(readFileSync(resolve(process.cwd(), 'src/components/stream/StepCard.css'), 'utf8'));

const EXPECTED = norm(`
.step-card { font-size: 13px; line-height: 18px; }
.step-card header, .step-card section, .step-card p, .step-card h4, .step-card dl, .step-card dt, .step-card dd, .step-card pre { margin: 0; }
.step-card header { padding-bottom: 4px; }
.step-card section { padding-top: 6px; }
.step-card h4 { font-size: 13px; line-height: 18px; }
.step-card dd { padding-left: 12px; }
.step-card pre { font-size: 12px; line-height: 16px; padding: 4px 0; box-sizing: border-box; }
`);

describe('StepCard.css', () => {
  it('K1: содержимое файла совпадает с эталонной раскладкой (с точностью до пробелов)', () => {
    expect(css).toBe(EXPECTED);
  });

  it('K2: StepCard.tsx подключает файл стилей и вешает класс step-card на корень карточки', () => {
    const src = readFileSync(resolve(process.cwd(), 'src/components/stream/StepCard.tsx'), 'utf8');
    expect(src).toMatch(/import\s+['"]\.\/StepCard\.css['"]/);
    expect(src).toMatch(/className=["']step-card["']/);
  });
});
