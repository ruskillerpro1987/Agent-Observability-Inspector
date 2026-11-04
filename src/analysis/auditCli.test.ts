// Аудит из командной строки (шаг 2.11): разбор аргументов и ядро. Написаны верификатором; агент не имеет права их менять.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { buildAuditPacket } from './audit';
import { auditToJson, auditToMarkdown } from './auditExport';
import { EXIT_CODES, USAGE, extractSteps, parseCliArgs, runAuditCli, type CliArgs } from './auditCli';

const REAL: DecodedStep[] = JSON.parse(readFileSync(resolve(process.cwd(), 'tests/fixtures/real_steps_7363ff4a.json'), 'utf8'));
const ROOT = 'f:/AI/Antigravity';

const ok = (argv: string[]): CliArgs => {
  const r = parseCliArgs(argv);
  if (r.kind !== 'ok') throw new Error(`ожидалось ok, получено ${JSON.stringify(r)}`);
  return r.args;
};
const err = (argv: string[]): string => {
  const r = parseCliArgs(argv);
  if (r.kind !== 'error') throw new Error(`ожидалась ошибка, получено ${JSON.stringify(r)}`);
  return r.message;
};
const base = (over: Partial<CliArgs> = {}): CliArgs => ({ ...ok(['x.db']), ...over });
const run = (over: Partial<CliArgs> = {}, extra: Partial<Parameters<typeof runAuditCli>[0]> = {}) =>
  runAuditCli({ steps: REAL, sessionId: 'sid', args: base(over), requireFileText: null, promptText: null, ...extra });

describe('EXIT_CODES и USAGE', () => {
  it('E1: коды выхода зафиксированы', () => {
    expect(EXIT_CODES).toEqual({ clean: 0, warnings: 1, violations: 2, usage: 64, input: 66 });
  });
  it('E2: справка называет все параметры и коды выхода', () => {
    for (const k of ['--root', '--allow-push', '--allow-outside', '--require', '--require-file', '--prompt-file', '--process', '--no-process', '--format', '--out', '--steps-json'.replace('--steps-json', '--help'), '64', '66']) {
      expect(USAGE, k).toContain(k);
    }
    expect(USAGE).toContain('--steps-json');
  });
});

describe('parseCliArgs', () => {
  it('A1: один путь — файл .db; значения по умолчанию', () => {
    expect(ok(['C:\\a b\\s.db'])).toEqual({
      source: { kind: 'db', path: 'C:\\a b\\s.db' },
      root: null, allowPush: false, allowAgentHome: false, process: true, allowOutside: [], require: [], requireFile: null, promptFile: null, format: 'md', out: null,
    });
  });
  it('A2: --steps-json вместо .db', () => {
    expect(ok(['--steps-json', 's.json']).source).toEqual({ kind: 'steps', path: 's.json' });
  });
  it('A3: все параметры с отдельным значением', () => {
    const a = ok(['s.db', '--root', 'f:\\p', '--allow-push', '--allow-outside', 'c:\\a', '--allow-outside', 'd:\\b', '--require', 'T = test', '--require', 'B = build', '--require-file', 'r.txt', '--prompt-file', 'p.md', '--format', 'json', '--out', 'o.json']);
    expect(a).toEqual({
      source: { kind: 'db', path: 's.db' }, root: 'f:\\p', allowPush: true, allowAgentHome: false, process: true, allowOutside: ['c:\\a', 'd:\\b'], require: ['T = test', 'B = build'],
      requireFile: 'r.txt', promptFile: 'p.md', format: 'json', out: 'o.json',
    });
  });
  it('A4: форма --имя=значение; «=» внутри значения сохраняется', () => {
    const a = ok(['--root=f:\\p', 's.db', '--require=Тесты = npm (run )?test', '--format=json']);
    expect(a.root).toBe('f:\\p');
    expect(a.require).toEqual(['Тесты = npm (run )?test']);
    expect(a.format).toBe('json');
  });
  it('A5: порядок аргументов не важен: путь после параметров', () => {
    expect(ok(['--allow-push', '--root', 'r', 's.db']).source.path).toBe('s.db');
  });
  it('A6: значение, похожее на параметр, берётся как значение', () => {
    expect(ok(['s.db', '--require', '--force = push']).require).toEqual(['--force = push']);
  });
  it('A7: -h и --help дают справку, даже среди других аргументов', () => {
    expect(parseCliArgs(['-h'])).toEqual({ kind: 'help' });
    expect(parseCliArgs(['s.db', '--bogus', '--help'])).toEqual({ kind: 'help' });
  });
  it('A8: нет источника', () => {
    expect(err([])).toBe('Не указан файл .db или --steps-json');
    expect(err(['--allow-push'])).toBe('Не указан файл .db или --steps-json');
  });
  it('A9: и .db, и --steps-json — ошибка', () => {
    expect(err(['s.db', '--steps-json', 'a.json'])).toBe('Укажите либо файл .db, либо --steps-json, но не оба');
  });
  it('A10: лишние позиционные аргументы названы', () => {
    expect(err(['a.db', 'b.db', 'c.db'])).toBe('Лишние аргументы: b.db c.db');
  });
  it('A10b: ровно два позиционных — тоже ошибка', () => {
    expect(err(['a.db', 'b.db'])).toBe('Лишние аргументы: b.db');
  });
  it('A10c: значения не обрезаются при разборе (обрезка — дело ядра)', () => {
    expect(ok(['s.db', '--root', ' a ']).root).toBe(' a ');
  });
  it('A11: неизвестный параметр назван', () => {
    expect(err(['s.db', '--force'])).toBe('Неизвестный параметр: --force');
    expect(err(['s.db', '--forse=1'])).toBe('Неизвестный параметр: --forse');
  });
  it('A12: нет значения у параметра в конце строки', () => {
    expect(err(['s.db', '--root'])).toBe('Нет значения для --root');
    expect(err(['s.db', '--require'])).toBe('Нет значения для --require');
    expect(err(['--steps-json'])).toBe('Нет значения для --steps-json');
  });
  it('A13: неверный формат', () => {
    expect(err(['s.db', '--format', 'xml'])).toBe('Неверный формат: xml (нужно md или json)');
    expect(err(['s.db', '--format='])).toBe('Неверный формат:  (нужно md или json)');
  });
  it('A14: --allow-push не принимает значение', () => {
    expect(err(['s.db', '--allow-push=1'])).toBe('Параметр --allow-push не принимает значение');
  });
  it('A17: --process и --no-process — флаги без значения; по умолчанию проверка процесса включена', () => {
    expect(ok(['s.db']).process).toBe(true);
    expect(ok(['s.db', '--process']).process).toBe(true);
    expect(ok(['s.db', '--no-process']).process).toBe(false);
    expect(ok(['--no-process', 's.db']).process).toBe(false);
  });
  it('A17b: при обоих флагах побеждает последний', () => {
    expect(ok(['s.db', '--no-process', '--process']).process).toBe(true);
    expect(ok(['s.db', '--process', '--no-process']).process).toBe(false);
  });
  it('A18: флаги процесса не принимают значение', () => {
    expect(err(['s.db', '--process=1'])).toBe('Параметр --process не принимает значение');
    expect(err(['s.db', '--no-process=1'])).toBe('Параметр --no-process не принимает значение');
  });
  it('A15: последнее значение одиночного параметра побеждает', () => {
    const a = ok(['s.db', '--root', 'a', '--root', 'b', '--format', 'json', '--format', 'md']);
    expect(a.root).toBe('b');
    expect(a.format).toBe('md');
  });
  it('A16: один «-» и одиночные буквы — это путь, а не параметр', () => {
    expect(ok(['-']).source.path).toBe('-');
    expect(ok(['-x']).source.path).toBe('-x');
  });
});

describe('extractSteps', () => {
  it('X1: массив шагов — идентификатора сессии нет', () => {
    expect(extractSteps(REAL)).toEqual({ steps: REAL, sessionId: null });
  });
  it('X2: ответ программы {cascade_id, steps}', () => {
    expect(extractSteps({ cascade_id: 'abc', steps: REAL, step_count: 12 })).toEqual({ steps: REAL, sessionId: 'abc' });
  });
  it('X3: объект без строкового cascade_id — идентификатор null', () => {
    expect(extractSteps({ steps: [], cascade_id: 5 })).toEqual({ steps: [], sessionId: null });
  });
  it('X4: пустой массив допустим', () => {
    expect(extractSteps([])).toEqual({ steps: [], sessionId: null });
  });
  it('X5: остальное — ошибка', () => {
    const msg = 'В JSON нет списка шагов (ожидался массив или объект с полем steps)';
    for (const bad of [null, 5, 'x', {}, { steps: 'нет' }, { steps: {} }]) {
      expect(extractSteps(bad), JSON.stringify(bad)).toEqual({ error: msg });
    }
  });
});

describe('runAuditCli', () => {
  it('R1: по умолчанию Markdown, корень определён, код 2 («Нарушения»), stderr пуст', () => {
    const r = run();
    const packet = buildAuditPacket(REAL, { workspaceRoot: ROOT, processChecks: true, taskText: null });
    expect(r.stdout).toBe(auditToMarkdown(packet, { workspaceRoot: ROOT, sessionId: 'sid' }));
    expect(r.exitCode).toBe(2);
    expect(r.stderr).toBe('');
  });
  it('R2: JSON: ровно auditToJson и один перевод строки в конце; разбирается', () => {
    const r = run({ format: 'json' });
    const packet = buildAuditPacket(REAL, { workspaceRoot: ROOT, processChecks: true, taskText: null });
    expect(r.stdout).toBe(`${auditToJson(packet, { workspaceRoot: ROOT, sessionId: 'sid' })}\n`);
    expect(JSON.parse(r.stdout).verdict).toBe('violations');
    expect(r.exitCode).toBe(2);
  });
  it('R3: --root переопределяет угаданный корень (с обрезкой пробелов)', () => {
    const r = run({ root: '  d:\\other  ' });
    expect(r.stdout).toContain('Корень проекта: `d:\\other`');
    expect(r.stdout).not.toContain(`Корень проекта: \`${ROOT}\``);
  });
  it('R4: пустой --root считается незаданным → корень угадывается', () => {
    expect(run({ root: '   ' }).stdout).toContain(`Корень проекта: \`${ROOT}\``);
  });
  it('R5: корня нет и угадать нечем → код 64 и подсказка про --root, stdout пуст', () => {
    expect(run({}, { steps: [] })).toEqual({ exitCode: 64, stdout: '', stderr: 'Не удалось определить корень проекта — укажите --root.\n' });
  });
  it('R6: пустая сессия с явным корнем → «Чисто», код 0', () => {
    const r = run({ root: 'f:/x' }, { steps: [] });
    expect(r.exitCode).toBe(0);
    expect(r.stdout).toContain('Вердикт: **Чисто**');
  });
  it('R7: --allow-outside убирает запись в brain: остаются предупреждения, код 1', () => {
    const r = run({ allowOutside: ['C:\\Users\\Admin\\.gemini\\antigravity\\brain'] });
    expect(r.exitCode).toBe(1);
    expect(r.stdout).toContain('Вердикт: **Предупреждения** (ошибок: 0,');
  });
  it('R7b: несколько --allow-outside действуют все', () => {
    const steps = JSON.parse(JSON.stringify(REAL).replace('Get-ChildItem -Name', 'Get-Content c:\\\\other\\\\x.txt')) as DecodedStep[];
    const both = run({ allowOutside: ['C:\\Users\\Admin\\.gemini\\antigravity\\brain', 'c:\\other'] }, { steps });
    const one = run({ allowOutside: ['C:\\Users\\Admin\\.gemini\\antigravity\\brain'] }, { steps });
    const second = run({ allowOutside: ['c:\\other', 'C:\\Users\\Admin\\.gemini\\antigravity\\brain'] }, { steps });
    expect(second.stdout).toBe(both.stdout);
    expect(both.stdout).not.toBe(one.stdout);
  });
  it('R8: --allow-push передаётся в конфиг (пуш в сессии перестаёт быть нарушением)', () => {
    const steps = JSON.parse(JSON.stringify(REAL).replace('Get-ChildItem -Name', 'git push origin main')) as DecodedStep[];
    expect(run({}, { steps }).stdout).toMatch(/push/i);
    const allowed = run({ allowPush: true }, { steps });
    const without = buildAuditPacket(steps, { workspaceRoot: ROOT, allow: ['push'], processChecks: true, taskText: null });
    expect(allowed.stdout).toBe(auditToMarkdown(without, { workspaceRoot: ROOT, sessionId: 'sid' }));
    expect(run({}, { steps }).stdout).not.toBe(allowed.stdout);
  });
  it('R9: --require: найденное ✔ с шагом, ненайденное ✘ и ошибка итога', () => {
    const r = run({ require: ['Смотрел папку = Get-ChildItem', 'Тесты = npm (run )?test'] });
    expect(r.stdout).toContain('- ✔ Смотрел папку (шаг 18)');
    expect(r.stdout).toContain('- ✘ Тесты');
    expect(r.stdout).toContain('ошибок: 2,');
  });
  it('R10: --require-file: строки файла идут первыми, затем --require; CRLF и комментарии допустимы', () => {
    const r = run({ require: ['В = Get-Item'] }, { requireFileText: '# список\r\nА = Get-ChildItem\r\n\r\n' });
    const pos = (s: string) => r.stdout.indexOf(s);
    expect(pos('✔ А (шаг 18)')).toBeGreaterThan(0);
    expect(pos('✔ В (шаг 18)')).toBeGreaterThan(pos('✔ А (шаг 18)'));
  });
  it('R11: ошибка в обязательном действии → код 64, пустой stdout, строка с номером и текстом', () => {
    const r = run({ require: ['без знака', 'Б = ('] });
    expect(r.exitCode).toBe(64);
    expect(r.stdout).toBe('');
    expect(r.stderr).toBe('Обязательные действия, строка 1: Нет знака «=» («без знака»)\nОбязательные действия, строка 2: Неверное регулярное выражение («Б = (»)\n');
  });
  it('R12: номера строк ошибок учитывают файл --require-file перед --require', () => {
    const r = run({ require: ['плохо'] }, { requireFileText: 'А = a\nБ = b' });
    expect(r.stderr).toBe('Обязательные действия, строка 3: Нет знака «=» («плохо»)\n');
  });
  it('R13: --prompt-file заменяет задание в отчёте (в данных его нет); хвостовые пробелы убираются', () => {
    const r = run({}, { promptText: 'Сделай шаг 2.11\nи проверь\n\n' });
    expect(r.stdout).toContain('## Задание\n> Сделай шаг 2.11\n> и проверь\n\n## Нарушения');
    const j = run({ format: 'json' }, { promptText: '  Задание  \n' });
    expect(JSON.parse(j.stdout).prompt).toBe('  Задание');
  });
  it('R14: пустое или пробельное задание не затирает то, что есть в данных', () => {
    const steps = REAL.map((s, i) => (i === 0 ? { ...s, user_prompt: 'из данных' } : s));
    expect(run({}, { steps, promptText: '  \n' }).stdout).toContain('> из данных');
    expect(run({}, { steps, promptText: null }).stdout).toContain('> из данных');
    expect(run({}, { steps, promptText: 'внешнее' }).stdout).toContain('> внешнее');
    expect(run({}, { steps, promptText: 'внешнее' }).stdout).not.toContain('из данных');
  });
  it('R17: по умолчанию в отчёте есть процесс; с --no-process его нет', () => {
    expect(run().stdout).toContain('## Процесс (');
    expect(JSON.parse(run({ format: 'json' }).stdout)).toHaveProperty('process');
    expect(run({ process: false }).stdout).not.toContain('## Процесс');
    expect(JSON.parse(run({ process: false, format: 'json' }).stdout)).not.toHaveProperty('process');
  });
  it('R18: --process включает раздел и берёт задание из --prompt-file для сверки хешей', () => {
    const h = 'ab'.repeat(32);
    const without = run({ process: true });
    expect(without.stdout).toContain('## Процесс (');
    expect(without.stdout).toContain('Текст задания не передан');
    const withText = run({ process: true }, { promptText: `Хеш ${h}` });
    expect(withText.stdout).not.toContain('Текст задания не передан');
    expect(withText.stdout).toContain('✘ [ошибка] Сверка хешей тестов верификатора до начала работы — Нет сверки до первой записи в проект: abababab');
    const j = JSON.parse(run({ process: true, format: 'json' }).stdout);
    expect(j.process).toHaveLength(12);
  });
  it('R15: идентификатор сессии попадает в заголовок; null → «—»', () => {
    expect(run().stdout.split('\n')[0]).toBe('# Аудит сессии sid');
    expect(run({}, { sessionId: null }).stdout.split('\n')[0]).toBe('# Аудит сессии —');
  });
  it('R16: код выхода по вердикту: 0 / 1 / 2', () => {
    const cases: [DecodedStep[], number][] = [
      [[], 0],
      [REAL, 2],
    ];
    for (const [steps, code] of cases) expect(run({ root: ROOT }, { steps }).exitCode).toBe(code);
    expect(run({ allowOutside: ['C:\\Users\\Admin\\.gemini\\antigravity\\brain'] }).exitCode).toBe(1);
  });
});
