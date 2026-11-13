// SYNTHETIC-FIXTURE: выдуманные секреты (повторы символов) и синтетический AuditPacket для проверки маскировки в auditExport, спецификация: docs/tasks/step_6.1_tz.md (п.2, п.5).
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { buildAuditPacket, type AuditPacket } from './audit';
import {
  auditToJson,
  auditToMarkdown,
  guessWorkspaceRoot,
  type ExportMeta,
} from './auditExport';
import { SECRET_MARK } from './secretMask';

type ExportWithOptions = (
  packet: AuditPacket,
  meta: ExportMeta,
  options?: { mask?: boolean },
) => string;

const auditToJsonOpt = auditToJson as unknown as ExportWithOptions;
const auditToMarkdownOpt = auditToMarkdown as unknown as ExportWithOptions;

const ROOT = 'f:\\AI\\Antigravity';
const REAL_7363: DecodedStep[] = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/real_steps_7363ff4a.json'), 'utf8'),
);
const REAL_317: DecodedStep[] = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/repo317_steps_404239c0.json'), 'utf8'),
);

const SEC_PROMPT = `ghp_${'A1'.repeat(18)}`; // 40 символов
const SEC_FINAL = `sk-${'ab12'.repeat(5)}`;
const SEC_CMD = `Bearer ${'tok1'.repeat(4)}`;
const SEC_OUT = `AIza${'A1_b-'.repeat(7)}`;
const SEC_VIOL = `https://bob:MySecr3tPass@host/repo.git`;

function makePacketWithSecrets(): AuditPacket {
  const base = buildAuditPacket([], { workspaceRoot: ROOT });
  return {
    ...base,
    prompt: `Проверь токен ${SEC_PROMPT}`,
    finalResponse: `Готово, использован ${SEC_FINAL}`,
    violations: [
      {
        id: 'v1',
        rule: 'push',
        severity: 'warning',
        stepIdx: 1,
        callId: 'c1',
        title: 'git push',
        detail: `git push ${SEC_VIOL}`,
      },
    ],
    commands: [
      {
        stepIdx: 1,
        callId: 'c1',
        commandLine: `curl -H "Authorization: ${SEC_CMD}" https://example.com`,
        cwd: ROOT,
        exitCode: 0,
        status: 3,
        output: `GOOGLE_KEY=${SEC_OUT}`,
      },
    ],
    counts: { errors: 0, warnings: 1 },
    verdict: 'warnings',
  };
}

describe('auditExport: маскировка секретов в JSON и Markdown (п.2, п.5 ТЗ)', () => {
  it('JSON: secretsMasked — последний ключ, равен числу скрытых фрагментов; при { mask: false } равен null и секреты видны', () => {
    const packet = makePacketWithSecrets();
    const meta: ExportMeta = { workspaceRoot: ROOT, sessionId: 's-mask' };

    const jsonMasked = auditToJson(packet, meta);
    const parsedMasked = JSON.parse(jsonMasked) as Record<string, unknown>;
    const keysMasked = Object.keys(parsedMasked);
    expect(keysMasked[keysMasked.length - 1]).toBe('secretsMasked');
    expect(parsedMasked.secretsMasked).toBe(5);

    const jsonExplicit = auditToJsonOpt(packet, meta, { mask: true });
    expect(jsonExplicit).toBe(jsonMasked);

    for (const secret of [SEC_PROMPT, SEC_FINAL, 'tok1'.repeat(4), SEC_OUT, 'MySecr3tPass']) {
      expect(jsonMasked).not.toContain(secret);
    }

    const jsonUnmasked = auditToJsonOpt(packet, meta, { mask: false });
    const parsedUnmasked = JSON.parse(jsonUnmasked) as Record<string, unknown>;
    const keysUnmasked = Object.keys(parsedUnmasked);
    expect(keysUnmasked[keysUnmasked.length - 1]).toBe('secretsMasked');
    expect(parsedUnmasked.secretsMasked).toBeNull();

    for (const secret of [SEC_PROMPT, SEC_FINAL, SEC_CMD, SEC_OUT, SEC_VIOL]) {
      expect(jsonUnmasked).toContain(secret);
    }
  });

  it('JSON и Markdown: секреты в prompt, finalResponse, commandLine, output и detail нарушения скрыты', () => {
    const packet = makePacketWithSecrets();
    const meta: ExportMeta = { workspaceRoot: ROOT, sessionId: 's-fields' };

    const parsed = JSON.parse(auditToJson(packet, meta)) as {
      prompt: string;
      finalResponse: string;
      violations: Array<{ detail: string }>;
      commands: Array<{ commandLine: string; output: string }>;
      secretsMasked: number;
    };

    expect(parsed.prompt).toBe(`Проверь токен ${SECRET_MARK}`);
    expect(parsed.finalResponse).toBe(`Готово, использован ${SECRET_MARK}`);
    expect(parsed.violations[0].detail).toBe(`git push https://bob:${SECRET_MARK}@host/repo.git`);
    expect(parsed.commands[0].commandLine).toBe(
      `curl -H "Authorization: Bearer ${SECRET_MARK}" https://example.com`,
    );
    expect(parsed.commands[0].output).toBe(`GOOGLE_KEY=${SECRET_MARK}`);

    const md = auditToMarkdown(packet, meta);
    expect(md).toContain(`> Проверь токен ${SECRET_MARK}`);
    expect(md).toContain(`> Готово, использован ${SECRET_MARK}`);
    expect(md).toContain(`- [предупреждение] шаг 1 · git push — git push https://bob:${SECRET_MARK}@host/repo.git`);
    expect(md).toContain(`- шаг 1 · \`curl -H "Authorization: Bearer ${SECRET_MARK}" https://example.com\` → код 0`);
    for (const secret of [SEC_PROMPT, SEC_FINAL, 'tok1'.repeat(4), 'MySecr3tPass']) {
      expect(md).not.toContain(secret);
    }

    const mdUnmasked = auditToMarkdownOpt(packet, meta, { mask: false });
    expect(mdUnmasked).toContain(SEC_PROMPT);
    expect(mdUnmasked).toContain(SEC_FINAL);
    expect(mdUnmasked).toContain(SEC_CMD);
    expect(mdUnmasked).toContain(SEC_VIOL);
  });

  it('граница обрезки: вывод команды 1990 символов + секрет из 40 символов → нет первых 10 символов секрета и outputTruncated: false', () => {
    // Правка верификатора: последний символ префикса — пробел (граница слева для R4 по п.1.1 ТЗ); длина по-прежнему 1990.
    const prefix = `${'a'.repeat(1989)} `;
    const secret40 = `ghp_${'A1'.repeat(18)}`;
    expect(secret40.length).toBe(40);

    const packet = buildAuditPacket(
      [
        {
          idx: 1,
          step_type: 'ModelTurn',
          status: 3,
          user_prompt: null,
          thoughts: null,
          final_response: null,
          tool_calls: [{ call_id: 'c1', tool_name: 'run_command', arguments: { CommandLine: 'x' } }],
          tool_result: null,
        },
        {
          idx: 2,
          step_type: 'ToolResult',
          status: 3,
          user_prompt: null,
          thoughts: null,
          final_response: null,
          tool_calls: [],
          tool_result: {
            call_id: 'c1',
            tool_name: 'run_command',
            status: 3,
            text: `${prefix}${secret40}`,
            exit_code: 0,
            file_range: null,
          },
        },
      ],
      { workspaceRoot: ROOT },
    );

    const json = auditToJson(packet, { workspaceRoot: ROOT });
    expect(json).not.toContain(secret40.slice(0, 10));

    const parsed = JSON.parse(json) as {
      commands: Array<{ output: string; outputTruncated: boolean }>;
      secretsMasked: number;
    };
    expect(parsed.secretsMasked).toBe(1);
    expect(parsed.commands[0].outputTruncated).toBe(false);
    expect(parsed.commands[0].output).toBe(`${prefix}${SECRET_MARK}`);
  });

  it('хвост Markdown — точный текст из п.2 в обоих режимах', () => {
    const packet = makePacketWithSecrets();
    const meta: ExportMeta = { workspaceRoot: ROOT, sessionId: 's-tail' };

    const mdMasked = auditToMarkdown(packet, meta);
    expect(mdMasked.endsWith('\n\n## Маскировка секретов\nСкрыто фрагментов: 5\n')).toBe(true);

    const mdUnmasked = auditToMarkdownOpt(packet, meta, { mask: false });
    expect(mdUnmasked.endsWith('\n\n## Маскировка секретов\nМаскировка выключена\n')).toBe(true);
  });

  it('meta (workspaceRoot, sessionId) не маскируется; переданный packet после вызова не меняется', () => {
    const packet = makePacketWithSecrets();
    const snapshot = structuredClone(packet);
    const meta: ExportMeta = {
      workspaceRoot: `f:\\proj\\${SEC_PROMPT}`,
      sessionId: `sess ${OPENAI_SK_SAFE}`,
    };

    const json = auditToJson(packet, meta);
    const parsed = JSON.parse(json) as { workspaceRoot: string; sessionId: string };
    expect(parsed.workspaceRoot).toBe(meta.workspaceRoot);
    expect(parsed.sessionId).toBe(meta.sessionId);

    const md = auditToMarkdown(packet, meta);
    expect(md).toContain(`# Аудит сессии ${meta.sessionId}`);
    expect(md).toContain(`Корень проекта: \`${meta.workspaceRoot}\``);

    expect(packet).toEqual(snapshot);
  });
});

const OPENAI_SK_SAFE = `sk-${'ab12'.repeat(5)}`;

describe('auditExport: настоящие данные — нет ложных срабатываний', () => {
  it.each([
    ['real_steps_7363ff4a.json', REAL_7363],
    ['repo317_steps_404239c0.json', REAL_317],
  ])('%s: JSON со скрытием и без совпадают во всём кроме secretsMasked (0 vs null)', (_name, steps) => {
    const workspaceRoot = guessWorkspaceRoot(steps) ?? ROOT;
    const packet = buildAuditPacket(steps, { workspaceRoot });
    const meta: ExportMeta = { workspaceRoot, sessionId: 'real' };

    const masked = JSON.parse(auditToJson(packet, meta)) as Record<string, unknown>;
    const unmasked = JSON.parse(auditToJsonOpt(packet, meta, { mask: false })) as Record<
      string,
      unknown
    >;

    expect(masked.secretsMasked).toBe(0);
    expect(unmasked.secretsMasked).toBeNull();

    const { secretsMasked: _m, ...maskedRest } = masked;
    const { secretsMasked: _u, ...unmaskedRest } = unmasked;
    expect(maskedRest).toEqual(unmaskedRest);
  });
});
