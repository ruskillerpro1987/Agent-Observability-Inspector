// Написан tester по ТЗ 9.31 (п.4).
// report930_real.json — финальные ответы реальных сессий (шаг 9.30, обезличен путь C:\Users\user).
// SYNTHETIC-FIXTURE: остальные тексты и шаги (пп. 3–9), спецификация: docs/tasks/step_9.31_tz.md п.4.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { buildAuditPacket } from './audit';
import { parseCliArgs, runAuditCli } from './auditCli';
import {
  OUTPUT_EXPORT_LIMIT,
  TEXT_EXPORT_LIMIT,
  auditToJson,
  auditToMarkdown,
} from './auditExport';

const ROOT = 'f:/AI/Antigravity';

interface RealResponseItem {
  session: string;
  note: string;
  final_response: string;
}

interface RealFixture {
  responses: RealResponseItem[];
}

const realFixture = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/report930_real.json'), 'utf8'),
) as RealFixture;

const userStep = (idx: number, user_prompt: string): DecodedStep => ({
  idx,
  step_type: 'UserPrompt',
  status: 3,
  user_prompt,
  thoughts: null,
  final_response: null,
  tool_calls: [],
  tool_result: null,
});

const modelStep = (idx: number, final_response: string | null): DecodedStep => ({
  idx,
  step_type: 'ModelTurn',
  status: 3,
  user_prompt: null,
  thoughts: null,
  final_response,
  tool_calls: [],
  tool_result: null,
});

function expectedMdSection(response: string): string {
  const quoted = response
    .split(/\r?\n/)
    .map((line) => `> ${line}`)
    .join('\n');
  return `## Финальный ответ агента\n${quoted}\n\n`;
}

function extractFinalResponseSection(md: string): string {
  const startMarker = '## Финальный ответ агента\n';
  const startHit = md.indexOf(`\n${startMarker}`);
  expect(startHit).toBeGreaterThanOrEqual(0);
  const start = startHit + 1;
  const endHit = md.indexOf('\n## Маскировка секретов', start);
  expect(endHit).toBeGreaterThan(start);
  return md.slice(start, endHit + 1);
}

describe('шаг 9.31: реальные данные report930_real.json (п.4.1–4.2)', () => {
  for (const item of realFixture.responses) {
    it(`1.${item.session.slice(0, 8)}: полный финальный ответ в JSON и Markdown`, () => {
      expect(item.final_response.length).toBeGreaterThan(4000);
      const packet = buildAuditPacket([modelStep(0, item.final_response)], {
        workspaceRoot: ROOT,
      });
      const jsonObj = JSON.parse(auditToJson(packet, { workspaceRoot: ROOT })) as {
        finalResponse: string | null;
      };
      expect(jsonObj.finalResponse).toBe(item.final_response);

      const md = auditToMarkdown(packet, { workspaceRoot: ROOT });
      expect(extractFinalResponseSection(md)).toBe(expectedMdSection(item.final_response));
    });
  }

  it('2. 774332e7: последний «### Вне репозитория» после 10000-го символа и точная концовка', () => {
    const entry = realFixture.responses.find((r) => r.session.startsWith('774332e7'));
    expect(entry).toBeDefined();
    if (!entry) {
      throw new Error('774332e7 missing from report930_real.json');
    }
    const packet = buildAuditPacket([modelStep(0, entry.final_response)], {
      workspaceRoot: ROOT,
    });
    const jsonObj = JSON.parse(auditToJson(packet, { workspaceRoot: ROOT })) as {
      finalResponse: string | null;
    };
    expect(jsonObj.finalResponse).not.toBeNull();
    if (jsonObj.finalResponse === null) {
      throw new Error('finalResponse is null');
    }
    expect(jsonObj.finalResponse.lastIndexOf('### Вне репозитория')).toBeGreaterThan(10000);
    expect(jsonObj.finalResponse.endsWith('F:\\AI\\Antigravity`).')).toBe(true);
  });
});

describe('шаг 9.31: синтетические проверки экспорта (пп. 4.3–4.8)', () => {
  it('3. ответ длиной 4001 в JSON и Markdown целиком без обрезки', () => {
    const reply = 'ж'.repeat(4001);
    const packet = buildAuditPacket([modelStep(0, reply)], { workspaceRoot: ROOT });
    const jsonObj = JSON.parse(auditToJson(packet, { workspaceRoot: ROOT })) as {
      finalResponse: string | null;
    };
    expect(jsonObj.finalResponse).toBe(reply);

    const md = auditToMarkdown(packet, { workspaceRoot: ROOT });
    expect(md).toContain(`## Финальный ответ агента\n> ${reply}\n\n## Маскировка секретов`);
    expect(md).not.toContain(`${'ж'.repeat(4000)}…`);
  });

  it('4. ответ из 5000 строк (> 90000 символов) в JSON и Markdown целиком', () => {
    const lines = Array.from(
      { length: 5000 },
      (_, i) => `строка-${String(i).padStart(4, '0')}: проверка-931`,
    );
    const reply = lines.join('\n');
    expect(reply.length).toBeGreaterThan(90000);

    const packet = buildAuditPacket([modelStep(0, reply)], { workspaceRoot: ROOT });
    const jsonObj = JSON.parse(auditToJson(packet, { workspaceRoot: ROOT })) as {
      finalResponse: string | null;
    };
    expect(jsonObj.finalResponse).toBe(reply);

    const md = auditToMarkdown(packet, { workspaceRoot: ROOT });
    expect(extractFinalResponseSection(md)).toBe(expectedMdSection(reply));
  });

  it('5. ответ с CRLF после 4500 символов: JSON сохраняет \\r\\n, Markdown разбивает строки без \\r', () => {
    const head = 'a'.repeat(4500);
    const reply = `${head}\r\nконец`;
    const packet = buildAuditPacket([modelStep(0, reply)], { workspaceRoot: ROOT });
    const jsonObj = JSON.parse(auditToJson(packet, { workspaceRoot: ROOT })) as {
      finalResponse: string | null;
    };
    expect(jsonObj.finalResponse).toBe(reply);
    expect(jsonObj.finalResponse).toContain('\r\n');

    const md = auditToMarkdown(packet, { workspaceRoot: ROOT });
    expect(md).toContain(`> ${head}\n> конец\n`);
    expect(extractFinalResponseSection(md)).toBe(
      `## Финальный ответ агента\n> ${head}\n> конец\n\n`,
    );
  });

  it('6. задание по-прежнему обрезается по TEXT_EXPORT_LIMIT (4000), OUTPUT_EXPORT_LIMIT равен 2000, ответ 4001 целиком', () => {
    expect(TEXT_EXPORT_LIMIT).toBe(4000);
    expect(OUTPUT_EXPORT_LIMIT).toBe(2000);

    const exact = 'ж'.repeat(4000);
    const over = 'ж'.repeat(4001);

    const pExact = buildAuditPacket([userStep(0, exact)], { workspaceRoot: ROOT });
    const oExact = JSON.parse(auditToJson(pExact, { workspaceRoot: ROOT })) as {
      prompt: string | null;
    };
    expect(oExact.prompt).toBe(exact);

    const pOver = buildAuditPacket([userStep(0, over), modelStep(1, over)], {
      workspaceRoot: ROOT,
    });
    const oOver = JSON.parse(auditToJson(pOver, { workspaceRoot: ROOT })) as {
      prompt: string | null;
      finalResponse: string | null;
    };
    expect(oOver.prompt).toBe(`${exact}…`);
    expect(oOver.finalResponse).toBe(over);

    const mdOver = auditToMarkdown(pOver, { workspaceRoot: ROOT });
    expect(mdOver).toContain(`## Задание\n> ${exact}…\n`);
    expect(extractFinalResponseSection(mdOver)).toBe(expectedMdSection(over));
  });

  it('7. отсутствие ответа: JSON finalResponse null, Markdown «— нет —»', () => {
    for (const steps of [
      [userStep(0, 'Задача')],
      [userStep(0, 'Задача'), modelStep(1, null)],
    ]) {
      const packet = buildAuditPacket(steps, { workspaceRoot: ROOT });
      const jsonObj = JSON.parse(auditToJson(packet, { workspaceRoot: ROOT })) as {
        finalResponse: string | null;
      };
      expect(jsonObj.finalResponse).toBeNull();

      const md = auditToMarkdown(packet, { workspaceRoot: ROOT });
      expect(md).toContain('## Финальный ответ агента\n— нет —\n');
      expect(extractFinalResponseSection(md)).toBe('## Финальный ответ агента\n— нет —\n\n');
    }
  });

  it('8. маскировка секретов действует по всему длинному ответу; { mask: false } оставляет как есть', () => {
    const prefix = 'x'.repeat(5000);
    const secret = `ghp_${'A'.repeat(36)}`;
    const reply = `${prefix} ${secret} хвост`;
    const maskedReply = `${prefix} [скрыто] хвост`;

    const packet = buildAuditPacket([modelStep(0, reply)], { workspaceRoot: ROOT });

    const maskedJson = JSON.parse(auditToJson(packet, { workspaceRoot: ROOT })) as {
      finalResponse: string | null;
      secretsMasked: number | null;
    };
    expect(maskedJson.finalResponse).toBe(maskedReply);
    expect(maskedJson.secretsMasked).toBe(1);

    const maskedMd = auditToMarkdown(packet, { workspaceRoot: ROOT });
    expect(extractFinalResponseSection(maskedMd)).toBe(expectedMdSection(maskedReply));
    expect(maskedMd).not.toContain(secret);

    const unmaskedJson = JSON.parse(
      auditToJson(packet, { workspaceRoot: ROOT }, { mask: false }),
    ) as {
      finalResponse: string | null;
      secretsMasked: number | null;
    };
    expect(unmaskedJson.finalResponse).toBe(reply);
    expect(unmaskedJson.secretsMasked).toBeNull();

    const unmaskedMd = auditToMarkdown(packet, { workspaceRoot: ROOT }, { mask: false });
    expect(extractFinalResponseSection(unmaskedMd)).toBe(expectedMdSection(reply));
  });
});

describe('шаг 9.31: CLI и документация (пп. 4.9–4.10)', () => {
  it('9. runAuditCli с --format json и --format md выводит ответ 774332e7 целиком', () => {
    const entry = realFixture.responses.find((r) => r.session.startsWith('774332e7'));
    expect(entry).toBeDefined();
    if (!entry) {
      throw new Error('774332e7 missing from report930_real.json');
    }
    const steps = [modelStep(0, entry.final_response)];

    const parsedJson = parseCliArgs(['x.db', '--format', 'json', '--root', ROOT]);
    expect(parsedJson.kind).toBe('ok');
    if (parsedJson.kind !== 'ok') {
      throw new Error('parseCliArgs failed for json');
    }
    const jsonRes = runAuditCli({
      steps,
      sessionId: null,
      args: parsedJson.args,
      requireFileText: null,
      promptText: null,
    });
    expect(jsonRes.stderr).toBe('');
    const jsonObj = JSON.parse(jsonRes.stdout) as { finalResponse: string | null };
    expect(jsonObj.finalResponse).toBe(entry.final_response);

    const parsedMd = parseCliArgs(['x.db', '--format', 'md', '--root', ROOT]);
    expect(parsedMd.kind).toBe('ok');
    if (parsedMd.kind !== 'ok') {
      throw new Error('parseCliArgs failed for md');
    }
    const mdRes = runAuditCli({
      steps,
      sessionId: null,
      args: parsedMd.args,
      requireFileText: null,
      promptText: null,
    });
    expect(mdRes.stderr).toBe('');
    expect(extractFinalResponseSection(mdRes.stdout)).toBe(
      expectedMdSection(entry.final_response),
    );
  });

  it('10. docs/VERIFIER_GUIDE.md описывает полный финальный ответ и обрезку задания', () => {
    const guide = readFileSync(resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'), 'utf8');
    expect(guide).toContain(
      'Финальный ответ агента в отчёте — целиком (в нём бывают свои разделы и заявления в самом конце); задание — первые 4000 символов, дальше «…».',
    );
  });
});
