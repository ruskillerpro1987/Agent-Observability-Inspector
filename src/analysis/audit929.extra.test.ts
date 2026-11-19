// Доп. тест верификатора к шагу 9.29 (п.1.1.5 ТЗ): после мутаций по коду агента.
// SYNTHETIC-FIXTURE: тексты собраны вручную, спецификация: docs/tasks/step_9.29_tz.md п.1.1 (пункт 5: заголовок «начинается» с раздела отчёта AOI).
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import * as claimChecks from './claimChecks';

const strip = (raw: string): string =>
  (claimChecks as unknown as { stripQuotedText: (s: string) => string }).stripQuotedText(raw);

describe('шаг 9.29: доп. тест верификатора', () => {
  it('X1 заголовок, в котором раздел отчёта AOI стоит не в начале, заканчивает отчёт', () => {
    expect(strip('# Аудит сессии abc\nx\n## Мои Команды\ny')).toBe('\n\n## Мои Команды\ny');
    expect(strip('# Аудит сессии abc\nx\n### 3. Нарушения правил\ny')).toBe('\n\n### 3. Нарушения правил\ny');
  });
});
