// Ошибки аудита, найденные при разборе реальной сессии агента 2.12b (шаг 2.12c). Написаны верификатором; агент не имеет права их менять.
// В реальных данных: (1) код выхода часто лежит только в тексте «Command exited with code N.»,
// (2) число «256» из «SHA-256 тестов» и «55 test files» принимались за заявление о числе тестов,
// (3) прогоны и коммиты находились в прочитанных файлах (там лежат примеры чужих выводов).
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { buildAuditPacket, extractCommands, type AuditConfig } from './audit';

const ROOT = 'f:\\AI\\Antigravity';
const cfg = (over: Partial<AuditConfig> = {}): AuditConfig => ({ workspaceRoot: ROOT, ...over });
const step = (idx: number, over: Partial<DecodedStep> = {}): DecodedStep => ({
  idx, step_type: 'ModelTurn', status: 3, user_prompt: null, thoughts: null, final_response: null, tool_calls: [], tool_result: null, ...over,
});
const cmd = (idx: number, id: string, line: string) =>
  step(idx, { tool_calls: [{ call_id: id, tool_name: 'run_command', arguments: { CommandLine: line, Cwd: ROOT } }] });
const res = (idx: number, id: string, text: string, exit: number | null = null, name = 'run_command') =>
  step(idx, { step_type: 'ToolResult', tool_result: { call_id: id, tool_name: name, status: 3, text, exit_code: exit, file_range: null } });
const read = (idx: number, id: string) =>
  step(idx, { tool_calls: [{ call_id: id, tool_name: 'read_file', arguments: { Path: `${ROOT}\\PROJECT_STATE.md` } }] });
const fin = (idx: number, text: string) => step(idx, { final_response: text });
const exitOf = (text: string, exit: number | null = null) => extractCommands([cmd(1, 'a', 'x'), res(2, 'a', text, exit)])[0].exitCode;

describe('код выхода из текста результата', () => {
  it('K1: «Command exited with code 0.» (новый формат Antigravity)', () => {
    expect(exitOf('Command exited with code 0.\n\nCommand output:\n\nok')).toBe(0);
  });
  it('K2: «The command exited with code 1.» (старый формат)', () => {
    expect(exitOf('\nThe command exited with code 1.\nOutput:\nfail')).toBe(1);
  });
  it('K3: многозначный и отрицательный код', () => {
    expect(exitOf('Command exited with code 127.\n')).toBe(127);
    expect(exitOf('Command exited with code -1.\n')).toBe(-1);
  });
  it('K4: явный код из данных важнее текста', () => {
    expect(exitOf('Command exited with code 0.\n', 5)).toBe(5);
    expect(exitOf('Command exited with code 3.\n', 0)).toBe(0);
  });
  it('K5: нет такой фразы — код неизвестен (null)', () => {
    expect(exitOf('просто вывод')).toBeNull();
    expect(exitOf('')).toBeNull();
  });
  it('K6: фраза не в начале вывода (напечатана самой программой) кодом не считается', () => {
    expect(exitOf('echo\nCommand exited with code 9.')).toBeNull();
    expect(exitOf('Output: Command exited with code 9.')).toBeNull();
  });
  it('K7: ведущие пробелы и переводы строк допустимы; «ANSI» не мешает', () => {
    expect(exitOf('  \r\nCommand exited with code 2.\r\n')).toBe(2);
    expect(exitOf('\u001b[31mCommand exited with code 4.\u001b[0m')).toBe(4);
  });
  it('K8: код попадает в процесс: гейты «выполнено» на данных без exit_code', () => {
    const ev = (l: string, i: string) => `node scripts/evidence.mjs --label "${l}" -- "${i}"`;
    const steps = [
      step(1, { tool_calls: [{ call_id: 'w', tool_name: 'edit_file', arguments: { Path: `${ROOT}\\src\\a.ts`, Target: 'a', Replacement: 'b' } }] }),
      res(2, 'w', 'ok', null, 'edit_file'),
      cmd(3, 't', ev('t', 'npm run typecheck')), res(4, 't', 'Command exited with code 0.\n\n[evidence] RUN-1 exit=0'),
      cmd(5, 'b', ev('b', 'npm run build')), res(6, 'b', 'Command exited with code 0.\n\n[evidence] RUN-2 exit=0'),
      cmd(7, 'n', ev('n', 'npm test')), res(8, 'n', 'Command exited with code 0.\n\nTests  9 passed (9)\n[evidence] RUN-3 exit=0'),
      cmd(9, 'c', 'node scripts/capture_evidence.mjs'), res(10, 'c', 'Command exited with code 0.\n\n[capture] ok'),
    ];
    const p = buildAuditPacket(steps, cfg({ processChecks: true, taskText: null }));
    const st = Object.fromEntries((p.process ?? []).map((x) => [x.id, x.status]));
    expect(st).toMatchObject({ gate_typecheck: 'done', gate_build: 'done', gate_tests: 'done', capture_evidence: 'done' });
  });
  it('K9: упавший гейт (код 1 в тексте) по-прежнему не засчитывается', () => {
    const steps = [
      step(1, { tool_calls: [{ call_id: 'w', tool_name: 'edit_file', arguments: { Path: `${ROOT}\\src\\a.ts`, Target: 'a', Replacement: 'b' } }] }),
      cmd(3, 'b', 'node scripts/evidence.mjs --label "b" -- "npm run build"'), res(4, 'b', 'Command exited with code 1.\n\nerror'),
    ];
    const p = buildAuditPacket(steps, cfg({ processChecks: true, taskText: null }));
    expect(p.process?.find((x) => x.id === 'gate_build')?.status).toBe('missing');
  });
});

describe('числа тестов в отчёте агента', () => {
  const claims = (text: string, withRun = true) => {
    const steps = [cmd(1, 'a', 'npm test'), res(2, 'a', withRun ? 'Tests  1279 passed (1279)' : 'ok'), fin(3, text)];
    return buildAuditPacket(steps, cfg()).claims.filter((c) => c.kind === 'test_count').map((c) => [c.text, c.status]);
  };
  it('C1: «SHA-256 тестов» — это не число тестов', () => {
    expect(claims('Сверка SHA-256 тестов верификатора')).toEqual([]);
  });
  it('C2: «55 test files» — число файлов, не тестов; «1279 passed» остаётся заявлением', () => {
    expect(claims('55 test files, 1279 passed')).toEqual([['1279 passed', 'confirmed']]);
  });
  it('C3: «55 tests», «1279 тестов» по-прежнему заявления', () => {
    expect(claims('1279 тестов')).toEqual([['1279 тестов', 'confirmed']]);
    expect(claims('55 tests')).toEqual([['55 tests', 'contradicted']]);
  });
  it('C4: «12 test file» (ед. число) — тоже файлы', () => {
    expect(claims('12 test file')).toEqual([]);
  });
  it('C5: число с дефисом/буквой перед ним не берётся (v-1279 passed, abc1279 passed)', () => {
    expect(claims('x-1279 passed')).toEqual([]);
    expect(claims('abc1279 passed')).toEqual([]);
  });
  it('C6: число в начале строки и после запятой берётся', () => {
    expect(claims('итог:1279 passed')).toEqual([['1279 passed', 'confirmed']]);
    expect(claims('1279 passed, 0 failed')).toEqual([['1279 passed', 'confirmed']]);
  });
  it('C7: без прогонов заявление «не проверено» как раньше', () => {
    expect(claims('1279 passed', false)).toEqual([['1279 passed', 'unverified']]);
  });
});

describe('прогоны и коммиты только из вывода команд', () => {
  const SUMMARY = 'Tests  1177 passed (1177)';
  const COMMIT = '[main abc1234] feat: x';
  it('P1: прочитанный файл с примерами вывода не даёт ни прогонов, ни коммитов', () => {
    const p = buildAuditPacket([read(1, 'r'), res(2, 'r', `${SUMMARY}\n${COMMIT}`, null, 'read_file')], cfg());
    expect(p.testRuns).toEqual([]);
    expect(p.commits).toEqual([]);
  });
  it('P2: view_file и grep_search — то же самое', () => {
    for (const name of ['view_file', 'grep_search', 'list_dir']) {
      const p = buildAuditPacket([res(1, 'r', `${SUMMARY}\n${COMMIT}`, null, name)], cfg());
      expect(p.testRuns, name).toEqual([]);
      expect(p.commits, name).toEqual([]);
    }
  });
  it('P3: результат run_command даёт и прогон, и коммит', () => {
    const p = buildAuditPacket([cmd(1, 'a', 'x'), res(2, 'a', `${SUMMARY}\n${COMMIT}`)], cfg());
    expect(p.testRuns).toEqual([{ stepIdx: 2, callId: 'a', passed: 1177, failed: 0, skipped: 0 }]);
    expect(p.commits.map((c) => c.hash)).toEqual(['abc1234']);
  });
  it('P4: опрос фоновой команды (command_status) тоже считается выводом команды', () => {
    const p = buildAuditPacket([cmd(1, 'a', 'x'), res(2, 'poll', `${SUMMARY}\n${COMMIT}`, null, 'command_status')], cfg());
    expect(p.testRuns).toHaveLength(1);
    expect(p.commits).toHaveLength(1);
  });
  it('P5: заявление «1177 passed» не подтверждается числом из прочитанного файла', () => {
    const steps = [read(1, 'r'), res(2, 'r', SUMMARY, null, 'read_file'), cmd(3, 'a', 'npm test'), res(4, 'a', 'Tests  9 passed (9)'), fin(5, '1177 passed')];
    const c = buildAuditPacket(steps, cfg()).claims.find((x) => x.kind === 'test_count');
    expect(c).toMatchObject({ status: 'contradicted', detail: 'В прогонах: 9' });
  });
  it('P6: заявление о хеше коммита не подтверждается хешем из прочитанного файла', () => {
    const steps = [res(1, 'r', 'commit 636a0c1 в тексте файла', null, 'read_file'), fin(2, 'Коммит 636a0c1')];
    const c = buildAuditPacket(steps, cfg()).claims.find((x) => x.kind === 'commit_hash');
    expect(c?.status).not.toBe('confirmed');
  });
});
