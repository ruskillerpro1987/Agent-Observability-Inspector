// Сквозные проверки скрипта scripts/aoi_audit.mjs (шаг 2.11): настоящий запуск через node, как его запустит агент-проверяющий.
// Написаны верификатором; агент не имеет права их менять. Источник данных — реальная сессия 7363ff4a (JSON шагов).
import './_guard.mjs';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';

const SCRIPT = resolve(process.cwd(), 'scripts/aoi_audit.mjs');
const STEPS = resolve(process.cwd(), 'tests/fixtures/real_steps_7363ff4a.json');
const tmp = mkdtempSync(join(tmpdir(), 'aoi-cli-'));
afterAll(() => rmSync(tmp, { recursive: true, force: true }));

const cli = (args: string[]) => {
  const r = spawnSync(process.execPath, [SCRIPT, ...args], { encoding: 'utf8', timeout: 60_000, maxBuffer: 1 << 28 });
  return { code: r.status, out: r.stdout, err: r.stderr };
};
const file = (name: string, text: string) => {
  const p = join(tmp, name);
  writeFileSync(p, text, 'utf8');
  return p;
};

describe('aoi_audit.mjs: отчёт и код выхода', () => {
  it('S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст', () => {
    const r = cli(['--steps-json', STEPS]);
    expect(r.code).toBe(2);
    expect(r.err).toBe('');
    expect(r.out.split('\n').slice(0, 4)).toEqual([
      '# Аудит сессии —',
      '',
      'Вердикт: **Нарушения** (ошибок: 1, предупреждений: 5)',
      'Корень проекта: `f:/AI/Antigravity`',
    ]);
    expect(r.out).toContain('## Нарушения (2)');
  });
  it('S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики', () => {
    const r = cli(['--steps-json', STEPS, '--format', 'json']);
    expect(r.code).toBe(2);
    const j = JSON.parse(r.out);
    expect(j.schema).toBe('aoi.audit.v1');
    expect(j.verdict).toBe('violations');
    expect(j.counts).toEqual({ errors: 1, warnings: 5 });
    expect(j.workspaceRoot).toBe('f:/AI/Antigravity');
    expect(r.out.endsWith('}\n')).toBe(true);
  });
  it('S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке', () => {
    const steps = JSON.parse(readFileSync(STEPS, 'utf8'));
    const p = file('dto.json', JSON.stringify({ cascade_id: 'abc-123', step_count: steps.length, steps }));
    expect(cli(['--steps-json', p]).out.split('\n')[0]).toBe('# Аудит сессии abc-123');
  });
  it('S4: --allow-outside убирает ошибку: код 1', () => {
    const r = cli(['--steps-json', STEPS, '--allow-outside', 'C:\\Users\\Admin\\.gemini\\antigravity\\brain']);
    expect(r.code).toBe(1);
    expect(r.out).toContain('Вердикт: **Предупреждения** (ошибок: 0,');
  });
  it('S5: пустая сессия с --root → «Чисто», код 0', () => {
    const r = cli(['--steps-json', file('empty.json', '[]'), '--root', 'f:/x']);
    expect(r.code).toBe(0);
    expect(r.out).toContain('Вердикт: **Чисто**');
  });
  it('S6: --require и --require-file работают вместе', () => {
    const rf = file('req.txt', '# обязательное\r\nСмотрел папку = Get-ChildItem\r\n');
    const r = cli(['--steps-json', STEPS, '--require-file', rf, '--require', 'Тесты = npm (run )?test']);
    expect(r.out).toContain('- ✔ Смотрел папку (шаг 18)');
    expect(r.out).toContain('- ✘ Тесты');
  });
  it('S7: --prompt-file подставляет задание', () => {
    const pf = file('prompt.md', 'Проверь песочницу\nи отчитайся\n');
    const r = cli(['--steps-json', STEPS, '--prompt-file', pf]);
    expect(r.out).toContain('## Задание\n> Проверь песочницу\n> и отчитайся\n');
  });
  it('S11: по умолчанию раздел «Процесс» есть; с --no-process его нет', () => {
    expect(cli(['--steps-json', STEPS]).out).toContain('## Процесс (');
    expect(cli(['--steps-json', STEPS, '--no-process']).out).not.toContain('## Процесс');
  });
  it('S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта', () => {
    const r = cli(['--steps-json', STEPS, '--process', '--format', 'json']);
    const j = JSON.parse(r.out);
    expect(j.process.map((x: { id: string }) => x.id)).toHaveLength(12);
    const missing = j.process.filter((x: { status: string }) => x.status === 'missing').map((x: { id: string }) => x.id);
    expect(missing).toEqual(['report_sections']);
    expect(j.process.find((x: { id: string }) => x.id === 'hash_check')).toMatchObject({ status: 'na', detail: 'Текст задания не передан' });
    const base = JSON.parse(cli(['--steps-json', STEPS, '--no-process', '--format', 'json']).out);
    expect(j.counts).toEqual({ errors: base.counts.errors, warnings: base.counts.warnings + 1 });
  });
  it('S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2', () => {
    const pf = file('hash.md', `Сверь ${'cd'.repeat(32)}`);
    const r = cli(['--steps-json', STEPS, '--process', '--prompt-file', pf]);
    expect(r.out).toContain('Нет сверки до первой записи в проект: cdcdcdcd');
    expect(r.code).toBe(2);
  });
  it('S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту', () => {
    const out = join(tmp, 'report.md');
    const r = cli(['--steps-json', STEPS, '--out', out]);
    expect(r.code).toBe(2);
    expect(r.out).toBe('');
    expect(existsSync(out)).toBe(true);
    expect(readFileSync(out, 'utf8')).toBe(cli(['--steps-json', STEPS]).out);
  });
  it('S9: путь с пробелами и кириллицей', () => {
    const p = file('сессия с пробелом.json', readFileSync(STEPS, 'utf8'));
    expect(cli(['--steps-json', p]).code).toBe(2);
  });
  it('S10: вывод детерминирован: два запуска дают одинаковый отчёт', () => {
    expect(cli(['--steps-json', STEPS, '--format', 'json']).out).toBe(cli(['--steps-json', STEPS, '--format', 'json']).out);
  });
});

describe('aoi_audit.mjs: ошибки', () => {
  it('E1: --help: справка в stdout, код 0', () => {
    const r = cli(['--help']);
    expect(r.code).toBe(0);
    expect(r.out).toContain('Использование: node scripts/aoi_audit.mjs');
    expect(r.out).toContain('Код выхода: 0 чисто, 1 предупреждения, 2 нарушения');
  });
  it('E2: без аргументов: код 64, причина и справка в stderr, stdout пуст', () => {
    const r = cli([]);
    expect(r.code).toBe(64);
    expect(r.out).toBe('');
    expect(r.err).toContain('Не указан файл .db или --steps-json');
    expect(r.err).toContain('Использование:');
  });
  it('E3: неизвестный параметр: код 64', () => {
    const r = cli(['--steps-json', STEPS, '--bogus']);
    expect(r.code).toBe(64);
    expect(r.err).toContain('Неизвестный параметр: --bogus');
  });
  it('E4: нет корня и угадать нечем: код 64', () => {
    const r = cli(['--steps-json', file('e2.json', '[]')]);
    expect(r.code).toBe(64);
    expect(r.err).toContain('укажите --root');
    expect(r.out).toBe('');
  });
  it('E5: плохое обязательное действие: код 64, строка названа', () => {
    const r = cli(['--steps-json', STEPS, '--require', 'без знака']);
    expect(r.code).toBe(64);
    expect(r.err).toContain('Обязательные действия, строка 1: Нет знака «=»');
  });
  it('E6: нет файла шагов: код 66', () => {
    const r = cli(['--steps-json', join(tmp, 'нет.json')]);
    expect(r.code).toBe(66);
    expect(r.err).toContain('Не удалось прочитать файл шагов');
    expect(r.out).toBe('');
  });
  it('E7: файл не JSON: код 66', () => {
    const r = cli(['--steps-json', file('bad.json', '{не json')]);
    expect(r.code).toBe(66);
    expect(r.err).toContain('не является JSON');
  });
  it('E8: JSON без шагов: код 66', () => {
    const r = cli(['--steps-json', file('nosteps.json', '{"a":1}')]);
    expect(r.code).toBe(66);
    expect(r.err).toContain('В JSON нет списка шагов');
  });
  it('E9: нет файла --prompt-file или --require-file: код 66', () => {
    expect(cli(['--steps-json', STEPS, '--prompt-file', join(tmp, 'нет.md')]).code).toBe(66);
    const r = cli(['--steps-json', STEPS, '--require-file', join(tmp, 'нет.txt')]);
    expect(r.code).toBe(66);
    expect(r.err).toContain('Не удалось прочитать файл обязательных действий');
  });
  it('E10: несуществующий .db: код 66 и понятное сообщение (без запуска Rust)', () => {
    const r = cli([join(tmp, 'нет.db')]);
    expect(r.code).toBe(66);
    expect(r.err).toContain('не найден');
    expect(r.out).toBe('');
  });
});
