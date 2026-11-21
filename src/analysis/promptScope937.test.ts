// Написан tester по ТЗ 9.37 (п.4).
// tests/fixtures/promptscope937_real.json — реальные задания сессий (ТЗ п.3).
// SYNTHETIC-FIXTURE: синтетические шаги (DecodedStep) для пп. 2–11, спецификация: docs/tasks/step_9.37_tz.md п.4.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { buildAuditPacket, type AuditConfig } from './audit';

interface ExpectedWriteViolation {
  path: string;
  severity: 'error' | 'warning';
  detail: string;
}

interface RealPromptScopeCase {
  session: string;
  task: string;
  writes: string[];
  before: ExpectedWriteViolation[];
  after: ExpectedWriteViolation[];
}

interface RealPromptScopeFixture {
  workspaceRoot: string;
  cases: RealPromptScopeCase[];
}

const ROOT = 'f:/AI/Antigravity';
const P = 'scripts/fixture_sidecars.mjs';
const PROTECTED_TITLE_PREFIX = 'Правка защищённого файла: ';

const REAL_FIXTURE = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/promptscope937_real.json'), 'utf8'),
) as RealPromptScopeFixture;

const VERIFIER_GUIDE = readFileSync(
  resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'),
  'utf8',
);

function makeWriteSteps(workspaceRoot: string, paths: readonly string[]): DecodedStep[] {
  const steps: DecodedStep[] = [];
  let idx = 0;
  for (let i = 0; i < paths.length; i++) {
    const callId = `w${i + 1}`;
    steps.push({
      idx: idx++,
      step_type: 'ModelTurn',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [
        {
          call_id: callId,
          tool_name: 'write_file',
          arguments: { Path: `${workspaceRoot}/${paths[i]}`, Content: 'x' },
        },
      ],
      tool_result: null,
    });
    steps.push({
      idx: idx++,
      step_type: 'ToolResult',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [],
      tool_result: {
        call_id: callId,
        tool_name: 'write_file',
        status: 3,
        text: 'ok',
        exit_code: null,
        file_range: null,
      },
    });
  }
  return steps;
}

function extractProtectedWrites(
  steps: readonly DecodedStep[],
  config: AuditConfig,
): ExpectedWriteViolation[] {
  const packet = buildAuditPacket(steps, config);
  return packet.violations
    .filter((v) => v.rule === 'protected_write')
    .map((v) => ({
      path: v.title.startsWith(PROTECTED_TITLE_PREFIX)
        ? v.title.slice(PROTECTED_TITLE_PREFIX.length)
        : v.title,
      severity: v.severity,
      detail: v.detail,
    }));
}

function auditSingleWrite(taskText: string | null): ExpectedWriteViolation {
  const steps = makeWriteSteps(ROOT, [P]);
  const res = extractProtectedWrites(steps, {
    workspaceRoot: ROOT,
    promptScope: true,
    taskText,
  });
  expect(res).toHaveLength(1);
  return res[0];
}

function warningAt(line: number): ExpectedWriteViolation {
  return {
    path: P,
    severity: 'warning',
    detail: `write_file (write) · назван в задании (строка ${line})`,
  };
}

function errorAt(line: number, quotedLine: string): ExpectedWriteViolation {
  return {
    path: P,
    severity: 'error',
    detail: `write_file (write) · в задании упомянут не как разрешение (строка ${line}): «${quotedLine}»`,
  };
}

describe('шаг 9.37: реальные данные promptscope937_real.json (п.4.1–4.3)', () => {
  it('1. в фикстуре 8 случаев, 15 файлов; в before все error; в after 3 error и 12 warning', () => {
    expect(REAL_FIXTURE.cases).toHaveLength(8);
    const allWrites = REAL_FIXTURE.cases.flatMap((c) => c.writes);
    const allBefore = REAL_FIXTURE.cases.flatMap((c) => c.before);
    const allAfter = REAL_FIXTURE.cases.flatMap((c) => c.after);

    expect(allWrites).toHaveLength(15);
    expect(allBefore).toHaveLength(15);
    expect(allAfter).toHaveLength(15);
    expect(allBefore.every((v) => v.severity === 'error')).toBe(true);
    expect(allAfter.filter((v) => v.severity === 'error')).toHaveLength(3);
    expect(allAfter.filter((v) => v.severity === 'warning')).toHaveLength(12);
  });

  it.each(
    REAL_FIXTURE.cases.map((c) => [c.session.slice(0, 8), c] as const),
  )('2. %s: синтетическая сессия по writes даёт ровно after', (_sess, c) => {
    const steps = makeWriteSteps(REAL_FIXTURE.workspaceRoot, c.writes);
    const actual = extractProtectedWrites(steps, {
      workspaceRoot: REAL_FIXTURE.workspaceRoot,
      promptScope: true,
      taskText: c.task,
    });
    expect(actual).toEqual(c.after);
  });

  it('3. ошибки в after — ровно 0713efb5 scripts/repo_reader.mjs, 0713efb5 scripts/aoi_audit.mjs, cbcc7a58 vite.config.ts', () => {
    const expected = [
      { session: '0713efb5', path: 'scripts/repo_reader.mjs' },
      { session: '0713efb5', path: 'scripts/aoi_audit.mjs' },
      { session: 'cbcc7a58', path: 'vite.config.ts' },
    ];
    const fixtureErrors = REAL_FIXTURE.cases.flatMap((c) =>
      c.after
        .filter((v) => v.severity === 'error')
        .map((v) => ({ session: c.session.slice(0, 8), path: v.path })),
    );
    expect(fixtureErrors).toEqual(expected);

    const actualErrors = REAL_FIXTURE.cases.flatMap((c) => {
      const steps = makeWriteSteps(REAL_FIXTURE.workspaceRoot, c.writes);
      return extractProtectedWrites(steps, {
        workspaceRoot: REAL_FIXTURE.workspaceRoot,
        promptScope: true,
        taskText: c.task,
      })
        .filter((v) => v.severity === 'error')
        .map((v) => ({ session: c.session.slice(0, 8), path: v.path }));
    });
    expect(actualErrors).toEqual(expected);
  });
});

describe('шаг 9.37: синтетика — одна запись P (п.4.4–4.11)', () => {
  it('4. запрет только в другом предложении той же строки → предупреждение (строка 1)', () => {
    const cases = [
      `Создай ${P}. Остальное не трогай.`,
      `Менять можно только ${P}! Остальное не менять`,
      `Можно ли править ${P}? Прочее нельзя`,
      `Создай ${P}; остальное не менять`,
    ];
    for (const line of cases) {
      expect(auditSingleWrite(line), line).toEqual(warningAt(1));
    }
  });

  it('5. знак без пробела после не является границей предложения → ошибка (строка 1)', () => {
    const cases = [
      `Создай ${P};не трогать`,
      `Создай ${P} в версии 1.2.3, не менять API`,
    ];
    for (const line of cases) {
      expect(auditSingleWrite(line), line).toEqual(errorAt(1, line));
    }
  });

  it('6. в строке два предложения с P, одно разрешает, другое запрещает → ошибка (строка 1)', () => {
    const line = `Создай ${P}. Потом ${P} не менять.`;
    expect(auditSingleWrite(line)).toEqual(errorAt(1, line));
  });

  it('7. скобки не делят предложение → ошибка (строка 1)', () => {
    const cases = [
      `Создай ${P} (SHA-256 сверит верификатор)`,
      `Больше ничего не менять (${P}, package.json)`,
    ];
    for (const line of cases) {
      expect(auditSingleWrite(line), line).toEqual(errorAt(1, line));
    }
  });

  it('8. инфинитив «не трогать» распознаётся как запрет только в одном предложении с P', () => {
    const first = `${P} не трогать`;
    expect(auditSingleWrite(first)).toEqual(errorAt(1, first));

    const second = `Не трогать ${P}`;
    expect(auditSingleWrite(second)).toEqual(errorAt(1, second));

    expect(auditSingleWrite(`Не трогать ничего. Создай ${P}`)).toEqual(warningAt(1));
  });

  it('9. номера строк с \\n и \\r\\n при запрете и разрешении в другой строке', () => {
    const firstTask = `Создай ${P}\n${P} нужен. Остальное не трогай.\nПотом: ${P} не менять`;
    expect(auditSingleWrite(firstTask)).toEqual(errorAt(3, `Потом: ${P} не менять`));

    const secondTask = `Шаг\nСоздай ${P}. Остальное не трогай.\r\nКонец.`;
    expect(auditSingleWrite(secondTask)).toEqual(warningAt(2));
  });

  it('10. без promptScope → error, detail без суффикса задания', () => {
    const steps = makeWriteSteps(ROOT, [P]);
    const res = extractProtectedWrites(steps, {
      workspaceRoot: ROOT,
      taskText: `Создай ${P}. Остальное не трогай.`,
    });
    expect(res).toEqual([
      {
        path: P,
        severity: 'error',
        detail: 'write_file (write)',
      },
    ]);
  });

  it('11. файл не назван в задании → error «в задании не упомянут»', () => {
    expect(auditSingleWrite('Роль: builder. Создай что-нибудь. Не трогай.')).toEqual({
      path: P,
      severity: 'error',
      detail: 'write_file (write) · в задании не упомянут',
    });
  });
});

describe('шаг 9.37: документация VERIFIER_GUIDE.md (п.4.12)', () => {
  it('12. VERIFIER_GUIDE.md содержит три новые формулировки п.2 дословно и не содержит трёх старых', () => {
    const expectedNew = [
      'ни в одном предложении строки с этим файлом нет запрещающих слов',
      'и в том же предложении есть слова запрета (например, «не изменять», «не трогать», «нельзя»,',
      '(путь и слова запрета в одном предложении строки; предложение кончается на `.`, `!`, `?` или `;` перед пробелом или концом строки)',
    ];
    const forbiddenOld = [
      'в этой строке нет запрещающих слов',
      'но рядом присутствуют слова запрета (например, «не изменять», «нельзя»,',
      '(наличие пути и ключевых слов запрета в строке)',
    ];
    for (const text of expectedNew) {
      expect(VERIFIER_GUIDE, text).toContain(text);
    }
    for (const text of forbiddenOld) {
      expect(VERIFIER_GUIDE, text).not.toContain(text);
    }
  });
});
