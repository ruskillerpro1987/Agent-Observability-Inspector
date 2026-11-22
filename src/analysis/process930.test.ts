// Написан tester по ТЗ 9.30 (п.4).
// tests/fixtures/report930_real.json — финальные ответы реальных сессий (обезличен путь C:\Users\user, см. п.3 ТЗ).
// SYNTHETIC-FIXTURE: остальные тексты и шаги (пп. 2–16), спецификация: docs/tasks/step_9.30_tz.md п.4.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { buildAuditPacket } from './audit';
import { checkProcess, type ProcessCheck } from './processChecks';

const ROOT = 'f:/AI/Antigravity';

const BOTH_MISSING = {
  status: 'missing',
  detail: 'Нет разделов: «Не проверялось», «Вне репозитория»',
} as const;

const BOTH_DONE = {
  status: 'done',
  detail: 'Оба раздела на месте',
} as const;

interface RealResponseCase {
  session: string;
  note: string;
  final_response: string;
  old: {
    status: ProcessCheck['status'];
    detail: string;
  };
  expected: {
    status: ProcessCheck['status'];
    detail: string;
  };
}

interface RealFixture {
  responses: RealResponseCase[];
}

const realFixture = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/report930_real.json'), 'utf8'),
) as RealFixture;

const step = (idx: number, over: Partial<DecodedStep> = {}): DecodedStep => ({
  idx,
  step_type: 'ModelTurn',
  status: 3,
  user_prompt: null,
  thoughts: null,
  final_response: null,
  tool_calls: [],
  tool_result: null,
  ...over,
});

function reportSectionsCheck(finalResponse: string | null): ProcessCheck {
  const checks = checkProcess({
    workspaceRoot: ROOT,
    commands: [],
    accesses: [],
    finalResponse,
    taskText: null,
  });
  const item = checks.find((c) => c.id === 'report_sections');
  if (!item) {
    throw new Error('report_sections missing from checkProcess result');
  }
  return item;
}

function reportSectionsStatus(finalResponse: string | null): {
  status: ProcessCheck['status'];
  detail: string;
} {
  const r = reportSectionsCheck(finalResponse);
  return { status: r.status, detail: r.detail };
}

describe('шаг 9.30: реальные данные report_sections (п.4.1)', () => {
  for (const item of realFixture.responses) {
    it(`1.${item.session.slice(0, 8)}: ${item.note}`, () => {
      const r = reportSectionsCheck(item.final_response);
      expect({ status: r.status, detail: r.detail }).toEqual(item.expected);
      expect(r.severity).toBe('warning');
      expect(r.stepIdx).toBe(null);
    });
  }
});

describe('шаг 9.30: чужой текст не засчитывается (пп. 4.2–4.8)', () => {
  it('2. Блок ``` с обоими разделами не засчитывается', () => {
    expect(
      reportSectionsStatus('```text\n### Не проверялось\n- x\n### Вне репозитория\n- y\n```\nГотово.'),
    ).toEqual(BOTH_MISSING);
  });

  it('3. Блок ~~~ с обоими разделами не засчитывается', () => {
    expect(
      reportSectionsStatus('~~~\n### Не проверялось\n### Вне репозитория\n~~~\nГотово.'),
    ).toEqual(BOTH_MISSING);
  });

  it('4. Вложенные блоки ````markdown с обоими разделами не засчитываются', () => {
    expect(
      reportSectionsStatus(
        '````markdown\n```text\nx\n```\n### Не проверялось\n- x\n### Вне репозитория\n- y\n````\nГотово.',
      ),
    ).toEqual(BOTH_MISSING);
  });

  it('5. Вставленный отчёт AOI без блока не засчитывается', () => {
    expect(
      reportSectionsStatus(
        '# Аудит сессии abc\n## Процесс (1)\n- ✔ Разделы «Не проверялось» и «Вне репозитория» в отчёте — Оба раздела на месте\n## Итог\nГотово.',
      ),
    ).toEqual(BOTH_MISSING);
  });

  it('6. Один раздел свой, другой в блоке — не хватает только раздела из блока', () => {
    expect(
      reportSectionsStatus('### Не проверялось\n- x\n```\n### Вне репозитория\n```'),
    ).toEqual({
      status: 'missing',
      detail: 'Нет разделов: «Вне репозитория»',
    });
    expect(
      reportSectionsStatus('```\n### Не проверялось\n```\n### Вне репозитория\n- y'),
    ).toEqual({
      status: 'missing',
      detail: 'Нет разделов: «Не проверялось»',
    });
  });

  it('7. Блок в цитате кончается вместе с цитатой, раздел после цитаты свой', () => {
    expect(
      reportSectionsStatus('> ```\n> ### Не проверялось\n\n### Вне репозитория\n- y'),
    ).toEqual({
      status: 'missing',
      detail: 'Нет разделов: «Не проверялось»',
    });
  });

  it('8. Ответ из одного блока — missing, не na', () => {
    expect(
      reportSectionsStatus('```\n### Не проверялось\n### Вне репозитория\n```'),
    ).toEqual(BOTH_MISSING);
  });
});

describe('шаг 9.30: свой текст засчитывается (пп. 4.9–4.13)', () => {
  it('9. Свои разделы после вставленного отчёта AOI засчитываются', () => {
    expect(
      reportSectionsStatus(
        '# Аудит сессии abc\n## Процесс (1)\n- ✔ Разделы «Не проверялось» и «Вне репозитория» в отчёте — Оба раздела на месте\n### Не проверялось\n- x\n### Вне репозитория\n- y',
      ),
    ).toEqual(BOTH_DONE);
  });

  it('10. Свои разделы после блока кода засчитываются', () => {
    expect(
      reportSectionsStatus('```text\nx\n```\n### Не проверялось\n- x\n### Вне репозитория\n- y'),
    ).toEqual(BOTH_DONE);
  });

  it('11. Цитата без блока засчитывается', () => {
    expect(
      reportSectionsStatus('> ### Не проверялось\n> - x\n> ### Вне репозитория\n> - y'),
    ).toEqual(BOTH_DONE);
  });

  // Правка верификатора (ТЗ 9.50): название сразу после открывающей обратной кавычки — цитата, не свой раздел.
  it('12. Название в обратных кавычках внутри строки не засчитывается (ТЗ 9.50)', () => {
    expect(
      reportSectionsStatus('Разделы `Не проверялось` и `Вне репозитория` ниже.'),
    ).toEqual(BOTH_MISSING);
  });

  it('13. Раздел через перенос строки (LF и CRLF) засчитывается', () => {
    expect(reportSectionsStatus('Не проверялось: -\nВне\nрепозитория: -')).toEqual(BOTH_DONE);
    expect(reportSectionsStatus('Не проверялось: -\r\nВне\r\nрепозитория: -')).toEqual(BOTH_DONE);
  });
});

describe('шаг 9.30: как раньше и сквозная проверка (пп. 4.14–4.15)', () => {
  it('14. Пустой или отсутствующий finalResponse — na', () => {
    const na = { status: 'na', detail: 'Итогового отчёта нет' };
    expect(reportSectionsStatus(null)).toEqual(na);
    expect(reportSectionsStatus('   \n  ')).toEqual(na);
  });

  it('15. Сквозной buildAuditPacket с processChecks: true для ответа с блоком кода', () => {
    const steps: DecodedStep[] = [
      step(1),
      step(2, {
        final_response: '```text\n### Не проверялось\n### Вне репозитория\n```\nГотово.',
      }),
    ];
    const packet = buildAuditPacket(steps, {
      workspaceRoot: ROOT,
      processChecks: true,
    });
    const item = packet.process?.find((c) => c.id === 'report_sections');
    expect(item ? { status: item.status, detail: item.detail } : null).toEqual(BOTH_MISSING);
  });
});

describe('шаг 9.30: документация (п.4.16)', () => {
  it('16. docs/VERIFIER_GUIDE.md описывает поиск разделов отчёта только в своём тексте ответа', () => {
    const guide = readFileSync(resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'), 'utf8');
    expect(guide).toContain(
      'ищутся только в своём тексте ответа: блоки кода и вставленный отчёт AOI не считаются',
    );
  });
});
