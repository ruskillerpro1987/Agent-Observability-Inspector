// Проверка раздела MCP-сервера в docs/VERIFIER_GUIDE.md (шаг 6.2).
import './_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const GUIDE = readFileSync(resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'), 'utf8');

describe('docs/VERIFIER_GUIDE.md: раздел MCP-сервера (п.3, п.4 ТЗ)', () => {
  it('содержит заголовок раздела и ключевые команды/инструменты/переменную окружения', () => {
    for (const token of [
      '## MCP-сервер',
      'aoi_mcp.mjs',
      'audit_session',
      'list_sessions',
      'list_subagents',
      'check_subagent',
      'check_all_subagents',
      'get_steps',
      'facts.commands',
      'parent_step_idx',
      'tests_stale',
      'by_signal',
      'with_signals',
      'needs_attention',
      'no_actions',
      'suspicious_code',
      'aoi-report',
      'no_report_block',
      'bad_report_block',
      'files_read',
      'reports[].content',
      'attention_ids',
      '`attention` —',
      '`problem_claims` —',
      '`report_parent_step_idx`',
      'AOI_DUMP_BIN',
      'not_accepted',
      'ранний запуск',
      'По сабу',
    ]) {
      expect(GUIDE, token).toContain(token);
    }
  });
});
