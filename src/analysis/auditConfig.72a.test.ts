import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import { makeAuditConfig, type AuditForm } from './auditConfig';

const BASE_FORM: AuditForm = {
  workspaceRoot: '  f:\\AI\\Antigravity  ',
  allowPush: false,
  allowedOutsideText: '',
  requiredText: '',
};

describe('makeAuditConfig: новые поля 7.2-A', () => {
  it('без новых полей результат строго совпадает с прежним форматом (toEqual)', () => {
    const { config, errors } = makeAuditConfig({
      workspaceRoot: ' f:\\x ',
      allowPush: false,
      allowedOutsideText: '',
      requiredText: '',
    });
    expect(errors).toEqual([]);
    expect(config).toEqual({
      workspaceRoot: 'f:\\x',
      allowedOutside: [],
      allow: [],
      requiredActions: [],
    });
  });

  it.each([
    'promptScope',
    'processChecks',
    'codeChecks',
    'behaviorChecks',
    'integrityChecks',
  ] as const)('флаг %s: true → в config true; false или undefined → ключа в config нет', (flag) => {
    const withTrue = makeAuditConfig({ ...BASE_FORM, [flag]: true }).config;
    expect(withTrue[flag]).toBe(true);

    const withFalse = makeAuditConfig({ ...BASE_FORM, [flag]: false }).config;
    expect(Object.prototype.hasOwnProperty.call(withFalse, flag)).toBe(false);

    const withMissing = makeAuditConfig({ ...BASE_FORM }).config;
    expect(Object.prototype.hasOwnProperty.call(withMissing, flag)).toBe(false);
  });

  it('taskText: пустой и состоящий из пробелов не попадает в config; непустой сохраняется без trim', () => {
    const empty = makeAuditConfig({ ...BASE_FORM, taskText: '' }).config;
    expect(Object.prototype.hasOwnProperty.call(empty, 'taskText')).toBe(false);

    const spaces = makeAuditConfig({ ...BASE_FORM, taskText: '  \r\n\t  ' }).config;
    expect(Object.prototype.hasOwnProperty.call(spaces, 'taskText')).toBe(false);

    const raw = '  Поправить package.json\n  строка 2  ';
    const filled = makeAuditConfig({ ...BASE_FORM, taskText: raw }).config;
    expect(filled.taskText).toBe(raw);
  });
});
