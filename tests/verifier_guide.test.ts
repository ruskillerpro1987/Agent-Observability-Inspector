// Руководство проверяющего (шаг 2.13) не должно расходиться со справкой программы. Написан верификатором; агент не имеет права менять.
import './_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { EXIT_CODES, USAGE } from '../src/analysis/auditCli';

const GUIDE = readFileSync(resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'), 'utf8');
const usageOptions = USAGE.split('\n').map((l) => /^ {2}(--[a-z-]+)/.exec(l)?.[1] ?? null).filter((x): x is string => x !== null);

describe('docs/VERIFIER_GUIDE.md', () => {
  it('V1: перечислены все параметры справки (проверка, что справка не пустая)', () => {
    expect(usageOptions.length).toBeGreaterThanOrEqual(10);
    expect(usageOptions).toContain('--no-process');
  });
  it('V2: каждый параметр справки назван в руководстве в кавычках-«кодах»', () => {
    for (const o of usageOptions) {
      expect(GUIDE, o).toContain(`\`${o}`);
    }
  });
  it('V3: названы все коды выхода', () => {
    for (const c of Object.values(EXIT_CODES)) {
      expect(GUIDE, String(c)).toMatch(new RegExp(`(^|[^0-9])${c} —`));
    }
  });
  it('V4: названы разделы отчёта, по которым проверяющий принимает решение', () => {
    for (const t of ['Нарушения', 'Сверка с отчётом агента', 'Процесс', 'Проблемы выполнения', 'Обязательные действия']) {
      expect(GUIDE, t).toContain(t);
    }
  });
  it('V5: описана подготовка: двойное расширение, prompt.txt, файлы не коммитить', () => {
    expect(GUIDE).toContain('.db.db');
    expect(GUIDE).toContain('prompt.txt');
    expect(GUIDE).toContain('не коммитить');
  });
  it('V6: есть раздел о том, что аудит не проверяет', () => {
    expect(GUIDE).toContain('Что аудит не проверяет');
  });
});
