// Контракт шага 2.1-B: TS-типы сессий обязаны принимать эталон Rust IPC (tests/fixtures/ipc_sessions_golden.json).
// Написан верификатором; агент не имеет права его менять. Никаких `as`-приведений: они отключили бы проверку.
import './_guard.mjs';
import { describe, expect, it } from 'vitest';
import golden from './fixtures/ipc_sessions_golden.json';
import {
  SUBAGENT_STATE_VARIANTS,
  type ConversationInfo,
  type SessionDetails,
  type SessionList,
  type SessionProblem,
  type SessionSummary,
  type SubagentInfo,
} from '../src/types/sessions';

// Присваивание без `as`: если тип разойдётся с эталоном, `tsc --noEmit` упадёт.
const list: SessionList = golden.list;

// Полное перечисление ключей: добавление/удаление поля в интерфейсе ломает компиляцию этих Record.
const summaryKeys: Record<keyof SessionSummary, true> = {
  cascade_id: true,
  trajectory_id: true,
  parent_cascade_id: true,
  parent_missing: true,
  has_database: true,
  db_size_bytes: true,
  db_modified_unix_ms: true,
  has_brain_dir: true,
  subagent: true,
  child_ids: true,
  info: true,
};
const conversationInfoKeys: Record<keyof ConversationInfo, true> = {
  title: true,
  preview: true,
  step_count: true,
  last_modified_unix_ms: true,
  workspace_uris: true,
  agent_name: true,
  parent_conversation_id: true,
};
// Реальная строка 7363ff4a из conversation_summaries.db присваивается ConversationInfo без `as`.
const realSummaryInfo7363ff4a: ConversationInfo = {
  title: 'Comprehensive System Capabilities Test',
  preview: 'Comprehensive System Capabilities Test',
  step_count: 103,
  last_modified_unix_ms: 1792278798170,
  workspace_uris: ['file:///f%3A/AI/Antigravity'],
  agent_name: '',
  parent_conversation_id: null,
};
const subagentKeys: Record<keyof SubagentInfo, true> = {
  type_name: true,
  role: true,
  state: true,
  state_raw: true,
  spawn_step_index: true,
  workspace_uris: true,
};
const problemKeys: Record<keyof SessionProblem, true> = { path: true, code: true, message: true };
const listKeys: Record<keyof SessionList, true> = { sessions: true, root_ids: true, problems: true };
const detailsKeys: Record<keyof SessionDetails, true> = {
  cascade_id: true,
  trajectory: true,
  parent_cascade_id: true,
  parent_missing: true,
  step_count: true,
  steps: true,
  // Шаг 5.2-A (верификатор): поле telemetry; в типе необязательное, но ключ обязан быть объявлен.
  telemetry: true,
  // Шаг 9.43 (верификатор): папка проекта из базы; в типе необязательное.
  workspace_uri: true,
  // Шаг 9.47 (верификатор): правила из блока <user_rules> базы сессии; в типе необязательное.
  session_rules: true,
  // Шаг 10.1-A (верификатор): связи оркестратора с сабами (subagent_links.rs); в типе необязательное.
  subagents: true,
};

const sorted = (o: object): string[] => Object.keys(o).sort();

describe('sessions contract', () => {
  it('C1: ключи SessionList совпадают с эталоном', () => {
    expect(sorted(list)).toEqual(sorted(listKeys));
  });

  it('C2: эталон непустой (иначе проверка ключей ничего не доказывает)', () => {
    expect(list.sessions.length).toBeGreaterThan(0);
    expect(list.root_ids.length).toBeGreaterThan(0);
  });

  it('C3: у каждой сессии ровно те ключи, что в SessionSummary', () => {
    for (const s of list.sessions) {
      expect(sorted(s)).toEqual(sorted(summaryKeys));
    }
  });

  it('C4: у каждого subagent ровно те ключи, что в SubagentInfo, а state входит в SUBAGENT_STATE_VARIANTS', () => {
    const subs = list.sessions.flatMap((s) => (s.subagent === null ? [] : [s.subagent]));
    expect(subs.length).toBeGreaterThan(0);
    for (const sub of subs) {
      expect(sorted(sub)).toEqual(sorted(subagentKeys));
      expect(SUBAGENT_STATE_VARIANTS).toContain(sub.state);
    }
  });

  it('C5: SUBAGENT_STATE_VARIANTS в точности [alive, killed, unknown]', () => {
    expect([...SUBAGENT_STATE_VARIANTS]).toEqual(['alive', 'killed', 'unknown']);
  });

  it('C6: ключи SessionProblem зафиксированы (path, code, message)', () => {
    expect(sorted(problemKeys)).toEqual(['code', 'message', 'path']);
    for (const p of list.problems) {
      expect(sorted(p)).toEqual(sorted(problemKeys));
    }
  });

  it('C7: ключи SessionDetails зафиксированы', () => {
    expect(sorted(detailsKeys)).toEqual(
      ['cascade_id', 'parent_cascade_id', 'parent_missing', 'session_rules', 'step_count', 'steps', 'subagents', 'telemetry', 'trajectory', 'workspace_uri'],
    );
  });

  it('C8: эталон деталей совместим по общим полям (cascade_id ключа == trajectory.cascade_id, step_count число)', () => {
    for (const [id, d] of Object.entries(golden.details)) {
      expect(d.trajectory.cascade_id).toBe(id);
      expect(typeof d.step_count).toBe('number');
      expect(d.parent_cascade_id === null || typeof d.parent_cascade_id === 'string').toBe(true);
    }
  });

  it('C9: ключи ConversationInfo зафиксированы и реальная строка 7363ff4a совместима без приведений', () => {
    expect(sorted(conversationInfoKeys)).toEqual([
      'agent_name',
      'last_modified_unix_ms',
      'parent_conversation_id',
      'preview',
      'step_count',
      'title',
      'workspace_uris',
    ]);
    expect(sorted(realSummaryInfo7363ff4a)).toEqual(sorted(conversationInfoKeys));
    expect(realSummaryInfo7363ff4a.step_count).toBe(103);
    expect(realSummaryInfo7363ff4a.last_modified_unix_ms).toBe(1792278798170);
  });
});
