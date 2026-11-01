// Настройки аудита из полей формы (шаг 2.10). Написаны верификатором; агент не имеет права их менять.
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import { makeAuditConfig, parseLines, parseRequiredActions } from './auditConfig';

describe('parseLines', () => {
  it('P1: делит по \\n и \\r\\n, обрезает пробелы, убирает пустые', () => {
    expect(parseLines('  a \r\n\r\n b\n   \nc')).toEqual(['a', 'b', 'c']);
  });
  it('P2: пустой текст — пустой список', () => {
    expect(parseLines('')).toEqual([]);
    expect(parseLines(' \n \r\n ')).toEqual([]);
  });
  it('P3: внутренние пробелы и порядок сохраняются', () => {
    expect(parseLines('c:\\Program Files\\x\nb\na')).toEqual(['c:\\Program Files\\x', 'b', 'a']);
  });
});

describe('parseRequiredActions', () => {
  it('R1: «название = выражение» → действие; id по номеру строки (с 1)', () => {
    const r = parseRequiredActions('Прогнать тесты = npm (run )?test');
    expect(r.errors).toEqual([]);
    expect(r.actions).toEqual([{ id: 'req-1', label: 'Прогнать тесты', pattern: 'npm (run )?test' }]);
  });
  it('R2: пустые строки и строки с «#» пропускаются, но номера строк считаются по тексту', () => {
    const r = parseRequiredActions('\n# заметка\n  # ещё\nА = a\n\nБ = b');
    expect(r.actions.map((a) => [a.id, a.label, a.pattern])).toEqual([
      ['req-4', 'А', 'a'],
      ['req-6', 'Б', 'b'],
    ]);
    expect(r.errors).toEqual([]);
  });
  it('R3: делится по ПЕРВОМУ «=»; «=» внутри выражения остаётся', () => {
    const r = parseRequiredActions('Форс = --force=\\w+ | a=b');
    expect(r.actions).toEqual([{ id: 'req-1', label: 'Форс', pattern: '--force=\\w+ | a=b' }]);
  });
  it('R4: пробелы вокруг названия и выражения обрезаются', () => {
    const r = parseRequiredActions('   Имя   =    x y   ');
    expect(r.actions).toEqual([{ id: 'req-1', label: 'Имя', pattern: 'x y' }]);
  });
  it('R5: нет «=» → ошибка с номером строки и текстом строки', () => {
    expect(parseRequiredActions('ok = a\nнет знака').errors).toEqual([{ line: 2, text: 'нет знака', message: 'Нет знака «=»' }]);
  });
  it('R6: пустое название', () => {
    expect(parseRequiredActions('  = abc').errors).toEqual([{ line: 1, text: '= abc', message: 'Пустое название' }]);
  });
  it('R7: пустое выражение', () => {
    expect(parseRequiredActions('Имя =   ').errors).toEqual([{ line: 1, text: 'Имя =', message: 'Пустое выражение' }]);
  });
  it('R8: неверное регулярное выражение', () => {
    expect(parseRequiredActions('Имя = (abc').errors).toEqual([{ line: 1, text: 'Имя = (abc', message: 'Неверное регулярное выражение' }]);
    expect(parseRequiredActions('Имя = [').errors).toHaveLength(1);
  });
  it('R9: ошибка не мешает остальным строкам; ошибки идут по порядку строк', () => {
    const r = parseRequiredActions('a = 1\nплохо\nb = (\nc = 3\n= z');
    expect(r.actions.map((a) => a.id)).toEqual(['req-1', 'req-4']);
    expect(r.errors.map((e) => [e.line, e.message])).toEqual([
      [2, 'Нет знака «=»'],
      [3, 'Неверное регулярное выражение'],
      [5, 'Пустое название'],
    ]);
  });
  it('R10: CRLF поддерживается', () => {
    const r = parseRequiredActions('a = 1\r\nb = 2\r\n');
    expect(r.actions.map((a) => [a.label, a.pattern])).toEqual([['a', '1'], ['b', '2']]);
  });
  it('R11: выражение проверяется без учёта регистра (флаг i)', () => {
    const a = parseRequiredActions('x = ABC').actions[0];
    expect(new RegExp(a.pattern, 'i').test('abc')).toBe(true);
  });
  it('R14: выражение проверяется так же, как его применит аудит (без флага u): «\\-» допустимо', () => {
    const r = parseRequiredActions('Дефис = a\\-b');
    expect(r.errors).toEqual([]);
    expect(r.actions).toHaveLength(1);
  });
  it('R12: пустой текст — ни действий, ни ошибок; строка «#…» — тоже', () => {
    expect(parseRequiredActions('')).toEqual({ actions: [], errors: [] });
    expect(parseRequiredActions('# = нет')).toEqual({ actions: [], errors: [] });
  });
  it('R13: «=» первым в строке с названием после «#» не путается: «#» только в начале строки', () => {
    const r = parseRequiredActions('Метка # решётка = a#b');
    expect(r.actions).toEqual([{ id: 'req-1', label: 'Метка # решётка', pattern: 'a#b' }]);
  });
});

describe('makeAuditConfig', () => {
  const form = { workspaceRoot: '  f:\\AI\\x  ', allowPush: false, allowedOutsideText: 'c:\\a\n\n d:\\b ', requiredText: 'Т = test' };
  it('C1: корень обрезается; allowedOutside — построчно; push не разрешён', () => {
    const { config, errors } = makeAuditConfig(form);
    expect(errors).toEqual([]);
    expect(config).toEqual({
      workspaceRoot: 'f:\\AI\\x',
      allowedOutside: ['c:\\a', 'd:\\b'],
      allow: [],
      requiredActions: [{ id: 'req-1', label: 'Т', pattern: 'test' }],
    });
  });
  it('C2: флажок push → allow = [push]', () => {
    expect(makeAuditConfig({ ...form, allowPush: true }).config.allow).toEqual(['push']);
  });
  it('C3: ошибки обязательных действий возвращаются отдельно, конфиг остаётся пригодным', () => {
    const { config, errors } = makeAuditConfig({ ...form, requiredText: 'плохо\nТ = ok' });
    expect(errors).toEqual([{ line: 1, text: 'плохо', message: 'Нет знака «=»' }]);
    expect(config.requiredActions).toEqual([{ id: 'req-2', label: 'Т', pattern: 'ok' }]);
  });
  it('C4: пустая форма → пустые списки и пустой корень', () => {
    expect(makeAuditConfig({ workspaceRoot: '', allowPush: false, allowedOutsideText: '', requiredText: '' })).toEqual({
      config: { workspaceRoot: '', allowedOutside: [], allow: [], requiredActions: [] },
      errors: [],
    });
  });
});
