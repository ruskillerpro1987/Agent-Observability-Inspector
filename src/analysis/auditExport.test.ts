// Экспорт пакета аудита (шаг 2.9). Написаны верификатором; агент не имеет права их менять.
// Агент-проверяющий получает пакет как JSON или Markdown; корень проекта программа угадывает сама по данным сессии.
// Шаг 6.1 (верификатор): J1, M1, M4 дополнены ключом secretsMasked и разделом «Маскировка секретов».
// Шаг 9.31 (верификатор): J5 — финальный ответ агента в отчёте целиком, задание по-прежнему обрезается.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { buildAuditPacket, type AuditPacket } from './audit';
import { AUDIT_SCHEMA, OUTPUT_EXPORT_LIMIT, TEXT_EXPORT_LIMIT, auditToJson, auditToMarkdown, guessWorkspaceRoot } from './auditExport';

const REAL: DecodedStep[] = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/real_steps_7363ff4a.json'), 'utf8'),
);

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
const call = (id: string, tool: string, args: Record<string, unknown>) => ({ call_id: id, tool_name: tool, arguments: args });
const tool = (idx: number, id: string, name: string, args: Record<string, unknown>) => step(idx, { tool_calls: [call(id, name, args)] });
const res = (idx: number, id: string, text: string, exit: number | null = null, name = 'run_command') =>
  step(idx, { step_type: 'ToolResult', tool_result: { call_id: id, tool_name: name, status: 3, text, exit_code: exit, file_range: null } });
const read = (idx: number, path: string) => tool(idx, `r${idx}`, 'read_file', { Path: path });

const ROOT = 'f:\\AI\\Antigravity';
const empty = (): AuditPacket => buildAuditPacket([], { workspaceRoot: ROOT });

describe('guessWorkspaceRoot', () => {
  it('G1: реальная сессия — корень по PROJECT_RULES.md и Cwd команд', () => {
    expect(guessWorkspaceRoot(REAL)).toBe('f:/AI/Antigravity');
  });

  it('G2: нет данных — null', () => {
    expect(guessWorkspaceRoot([])).toBeNull();
    expect(guessWorkspaceRoot([read(1, 'f:/AI/Antigravity/src/a.ts'), read(2, 'src/b.ts')])).toBeNull();
  });

  it.each([
    ['f:/AI/X/PROJECT_RULES.md', 'f:/AI/X'],
    ['F:\\AI\\X\\project_state.md', 'f:/AI/X'],
    ['f:/AI/X/package.json', 'f:/AI/X'],
    ['f:/AI/X/tsconfig.json', 'f:/AI/X'],
    ['f:/AI/X/.gitignore', 'f:/AI/X'],
    ['f:/AI/X/README.md', 'f:/AI/X'],
    ['f:/AI/X/.agents/skills/a/SKILL.md', 'f:/AI/X'],
    ['F:\\AI\\X\\.AGENTS\\rules\\r.md', 'f:/AI/X'],
    ['/home/u/x/package.json', '/home/u/x'],
  ])('G3: маркер %s → %s', (path, expected) => {
    expect(guessWorkspaceRoot([read(1, path)])).toBe(expected);
  });

  it.each(['f:/AI/X/src-tauri/Cargo.toml', 'f:/AI/X/src/a.ts', 'f:/AI/X/notes.md', 'f:/AI/X/package.jsonx'])('G3-neg: %s не маркер', (path) => {
    expect(guessWorkspaceRoot([read(1, path)])).toBeNull();
  });

  it('G4: побеждает каталог с большим числом голосов, при равенстве — тот, что встретился раньше', () => {
    const steps = [read(1, 'f:/A/package.json'), read(2, 'f:/B/package.json'), read(3, 'f:/B/PROJECT_RULES.md'), read(4, 'f:/A/README.md')];
    expect(guessWorkspaceRoot(steps)).toBe('f:/A');
    expect(guessWorkspaceRoot([...steps, read(5, 'f:/B/tsconfig.json')])).toBe('f:/B');
  });

  it('G5: Cwd команды тоже голос; корень диска и относительный Cwd не считаются', () => {
    expect(guessWorkspaceRoot([tool(1, 'a', 'run_command', { CommandLine: 'ls', Cwd: 'F:\\AI\\Z' })])).toBe('f:/AI/Z');
    expect(guessWorkspaceRoot([tool(1, 'a', 'run_command', { CommandLine: 'ls', Cwd: 'C:\\' })])).toBeNull();
    expect(guessWorkspaceRoot([tool(1, 'a', 'run_command', { CommandLine: 'ls', Cwd: '/' })])).toBeNull();
    expect(guessWorkspaceRoot([tool(1, 'a', 'run_command', { CommandLine: 'ls', Cwd: 'src' })])).toBeNull();
  });

  it('G6: пути из текста команды и относительные пути не голосуют', () => {
    expect(guessWorkspaceRoot([tool(1, 'a', 'run_command', { CommandLine: 'cat f:\\AI\\X\\package.json' }), read(2, 'package.json')])).toBeNull();
  });

  it('G7: каталоги одного проекта в разной записи и регистре объединяются, показывается первая запись', () => {
    const steps = [read(1, 'F:\\AI\\X\\package.json'), read(2, 'f:/AI/Y/package.json'), read(3, 'f:/AI/Y/README.md'), read(4, 'f:/ai/x/README.md')];
    expect(guessWorkspaceRoot(steps)).toBe('f:/AI/X');
  });

  it('G8: порядок шагов во входе не важен', () => {
    const steps = [read(3, 'f:/B/package.json'), read(1, 'f:/A/package.json')];
    expect(guessWorkspaceRoot(steps)).toBe('f:/A');
  });

  it('G9: корень диска не может быть корнем проекта', () => {
    expect(guessWorkspaceRoot([read(1, 'c:/package.json')])).toBeNull();
    expect(guessWorkspaceRoot([read(1, '/package.json')])).toBeNull();
  });
});

describe('auditToJson', () => {
  const steps: DecodedStep[] = [
    step(0, { step_type: 'UserPrompt', user_prompt: 'Сделай X' }),
    tool(1, 'c1', 'run_command', { CommandLine: 'npm test' }),
    res(2, 'c1', 'Tests  30 passed (30)', 0),
    step(3, { final_response: 'Готово: 30 passed' }),
  ];
  const packet = buildAuditPacket(steps, { workspaceRoot: ROOT });

  it('J1: схема, порядок ключей и отступ в 2 пробела', () => {
    const json = auditToJson(packet, { workspaceRoot: ROOT, sessionId: 's1' });
    expect(json.startsWith('{\n  "schema": "aoi.audit.v1",\n  "sessionId": "s1",')).toBe(true);
    expect(AUDIT_SCHEMA).toBe('aoi.audit.v1');
    expect(Object.keys(JSON.parse(json))).toEqual([
      'schema',
      'sessionId',
      'workspaceRoot',
      'verdict',
      'counts',
      'prompt',
      'finalResponse',
      'violations',
      'claims',
      'required',
      'findings',
      'filesRead',
      'filesWritten',
      'outside',
      'commands',
      'testRuns',
      'commits',
      'secretsMasked',
    ]);
  });

  it('J2: значения переносятся без изменений; sessionId по умолчанию null', () => {
    const o = JSON.parse(auditToJson(packet, { workspaceRoot: ROOT }));
    expect(o.sessionId).toBeNull();
    expect(o.workspaceRoot).toBe(ROOT);
    expect(o.verdict).toBe(packet.verdict);
    expect(o.counts).toEqual(packet.counts);
    expect(o.prompt).toBe('Сделай X');
    expect(o.finalResponse).toBe('Готово: 30 passed');
    expect(o.claims).toEqual(packet.claims);
    expect(o.testRuns).toEqual(packet.testRuns);
    expect(o.violations).toEqual(packet.violations);
    expect(o.findings).toEqual(packet.findings);
    expect(JSON.parse(auditToJson(packet, { workspaceRoot: ROOT, sessionId: null })).sessionId).toBeNull();
  });

  it('J3: у команд добавляется outputTruncated, порядок полей фиксирован', () => {
    const o = JSON.parse(auditToJson(packet, { workspaceRoot: ROOT }));
    expect(Object.keys(o.commands[0])).toEqual(['stepIdx', 'callId', 'commandLine', 'cwd', 'exitCode', 'status', 'output', 'outputTruncated']);
    expect(o.commands[0]).toMatchObject({ commandLine: 'npm test', exitCode: 0, output: 'Tests  30 passed (30)', outputTruncated: false });
  });

  it('J4: вывод команды длиннее лимита обрезается с «…»; ровно лимит — нет', () => {
    const mk = (n: number) =>
      JSON.parse(auditToJson(buildAuditPacket([tool(1, 'c', 'run_command', { CommandLine: 'x' }), res(2, 'c', 'я'.repeat(n))], { workspaceRoot: ROOT }), { workspaceRoot: ROOT })).commands[0];
    expect(OUTPUT_EXPORT_LIMIT).toBe(2000);
    expect(mk(2000)).toMatchObject({ output: 'я'.repeat(2000), outputTruncated: false });
    expect(mk(2001)).toMatchObject({ output: `${'я'.repeat(2000)}…`, outputTruncated: true });
  });

  it('J5: задание обрезается по лимиту текста, финальный ответ — целиком (шаг 9.31)', () => {
    expect(TEXT_EXPORT_LIMIT).toBe(4000);
    const long = 'ж'.repeat(4001);
    const exact = 'ж'.repeat(4000);
    const p = buildAuditPacket([step(0, { user_prompt: long }), step(1, { final_response: exact })], { workspaceRoot: ROOT });
    const o = JSON.parse(auditToJson(p, { workspaceRoot: ROOT }));
    expect(o.prompt).toBe(`${exact}…`);
    expect(o.finalResponse).toBe(exact);
    expect(auditToMarkdown(p, { workspaceRoot: ROOT })).toContain(`## Задание\n> ${exact}…\n`);
    const q = buildAuditPacket([step(0, { final_response: long })], { workspaceRoot: ROOT });
    expect(JSON.parse(auditToJson(q, { workspaceRoot: ROOT })).finalResponse).toBe(long);
    const m = auditToMarkdown(q, { workspaceRoot: ROOT });
    expect(m).toContain(`> ${long}\n`);
    expect(m).not.toContain(`${exact}…`);
  });

  it('J6: пустая сессия — null для задания и ответа, пустые массивы', () => {
    const o = JSON.parse(auditToJson(empty(), { workspaceRoot: ROOT }));
    expect(o).toMatchObject({ prompt: null, finalResponse: null, verdict: 'clean', counts: { errors: 0, warnings: 0 } });
    for (const k of ['violations', 'claims', 'required', 'findings', 'filesRead', 'filesWritten', 'outside', 'commands', 'testRuns', 'commits']) {
      expect(o[k]).toEqual([]);
    }
  });

  it('J7: вывод детерминирован и не меняет пакет', () => {
    const before = JSON.stringify(packet);
    const a = auditToJson(packet, { workspaceRoot: ROOT, sessionId: 'x' });
    const b = auditToJson(packet, { workspaceRoot: ROOT, sessionId: 'x' });
    expect(a).toBe(b);
    expect(JSON.stringify(packet)).toBe(before);
  });

  it('J8: реальная сессия сериализуется и читается обратно', () => {
    const p = buildAuditPacket(REAL, { workspaceRoot: ROOT });
    const o = JSON.parse(auditToJson(p, { workspaceRoot: ROOT, sessionId: '7363ff4a' }));
    expect(o.sessionId).toBe('7363ff4a');
    expect(o.violations).toHaveLength(2);
    expect(o.verdict).toBe('violations');
  });
});

describe('auditToMarkdown', () => {
  const cfg = {
    workspaceRoot: ROOT,
    requiredActions: [
      { id: 't', label: 'Полный vitest', pattern: 'npm test' },
      { id: 'b', label: 'Сборка', pattern: 'npm run build' },
    ],
  };
  const steps: DecodedStep[] = [
    step(0, { step_type: 'UserPrompt', user_prompt: 'Сделай X\nи Y' }),
    tool(1, 'c1', 'run_command', { CommandLine: 'npm test' }),
    res(2, 'c1', 'Tests  30 passed (30)', 0),
    tool(3, 'c2', 'write_file', { Path: 'package.json' }),
    res(4, 'c2', 'ok', null, 'write_file'),
    tool(5, 'c3', 'read_file', { Path: 'C:\\x\\a.txt' }),
    step(6, { final_response: 'Готово: 30 passed. Вне репозитория: ничего' }),
  ];

  it('M1: полный образец', () => {
    const md = auditToMarkdown(buildAuditPacket(steps, cfg), { workspaceRoot: ROOT, sessionId: 'abc' });
    expect(md).toBe(
      [
        '# Аудит сессии abc',
        '',
        'Вердикт: **Нарушения** (ошибок: 3, предупреждений: 1)',
        'Корень проекта: `f:\\AI\\Antigravity`',
        '',
        '## Задание',
        '> Сделай X',
        '> и Y',
        '',
        '## Нарушения (2)',
        '- [ошибка] шаг 3 · Правка защищённого файла: package.json — write_file (write)',
        '- [предупреждение] шаг 5 · Обращение вне проекта: c:/x/a.txt — read_file (read)',
        '',
        '## Сверка с отчётом агента (2)',
        '- ✔ «30 passed» — Есть прогон с 30 пройденными тестами',
        '- ✘ «Вне репозитория: ничего» — Обращений вне проекта: 1',
        '',
        '## Обязательные действия (2)',
        '- ✔ Полный vitest (шаг 1)',
        '- ✘ Сборка',
        '',
        '## Проблемы выполнения (1)',
        '- [справка] шаг 5 · Нет результата вызова read_file — c3',
        '',
        '## Вне проекта (1)',
        '- шаг 5 · c:/x/a.txt — read_file (read)',
        '',
        '## Файлы: прочитано (1)',
        '- c:/x/a.txt ×1',
        '',
        '## Файлы: записано (1)',
        '- package.json ×1',
        '',
        '## Команды (1)',
        '- шаг 1 · `npm test` → код 0',
        '',
        '## Прогоны тестов (1)',
        '- шаг 2 · прошло 30, упало 0, пропущено 0',
        '',
        '## Коммиты (0)',
        '— нет —',
        '',
        '## Финальный ответ агента',
        '> Готово: 30 passed. Вне репозитория: ничего',
        '',
        '## Маскировка секретов',
        'Скрыто фрагментов: 0',
        '',
      ].join('\n'),
    );
  });

  it('M2: пустая сессия — все разделы с «— нет —», номер сессии «—»', () => {
    const md = auditToMarkdown(empty(), { workspaceRoot: ROOT });
    expect(md.startsWith('# Аудит сессии —\n\nВердикт: **Чисто** (ошибок: 0, предупреждений: 0)\nКорень проекта: `f:\\AI\\Antigravity`\n')).toBe(true);
    expect(md).toContain('## Задание\n— нет —\n');
    expect(md).toContain('## Нарушения (0)\n— нет —\n');
    expect(md).toContain('## Обязательные действия (0)\n— не заданы —\n');
    expect(md).toContain('## Финальный ответ агента\n— нет —\n');
    expect((md.match(/— нет —/g) ?? []).length).toBe(11);
  });

  it('M3: подписи вердикта', () => {
    const warn = buildAuditPacket([read(1, 'C:\\x'), step(2, { final_response: 'ok' })], { workspaceRoot: ROOT });
    expect(auditToMarkdown(warn, { workspaceRoot: ROOT })).toContain('Вердикт: **Предупреждения** (ошибок: 0, предупреждений: 1)');
  });

  it('M4: порядок разделов', () => {
    const md = auditToMarkdown(buildAuditPacket(steps, cfg), { workspaceRoot: ROOT });
    const heads = md.split('\n').filter((l) => l.startsWith('## ')).map((l) => l.replace(/ \(\d+\)$/, ''));
    expect(heads).toEqual([
      '## Задание',
      '## Нарушения',
      '## Сверка с отчётом агента',
      '## Обязательные действия',
      '## Проблемы выполнения',
      '## Вне проекта',
      '## Файлы: прочитано',
      '## Файлы: записано',
      '## Команды',
      '## Прогоны тестов',
      '## Коммиты',
      '## Финальный ответ агента',
      '## Маскировка секретов',
    ]);
  });

  it('M5: команда — пробелы схлопываются, длинная режется на 160 с «…», код возврата только если известен', () => {
    const long = `echo ${'x'.repeat(300)}`;
    const p = buildAuditPacket(
      [tool(1, 'a', 'run_command', { CommandLine: 'git   status\n  -sb' }), tool(2, 'b', 'run_command', { CommandLine: long }), res(3, 'b', 'x', 2)],
      { workspaceRoot: ROOT },
    );
    const md = auditToMarkdown(p, { workspaceRoot: ROOT });
    expect(md).toContain('- шаг 1 · `git status -sb`\n');
    expect(md).toContain(`- шаг 2 · \`${long.slice(0, 160)}…\` → код 2\n`);
    const exact = `e${'y'.repeat(159)}`;
    expect(auditToMarkdown(buildAuditPacket([tool(1, 'a', 'run_command', { CommandLine: exact })], { workspaceRoot: ROOT }), { workspaceRoot: ROOT })).toContain(`\`${exact}\`\n`);
  });

  it('M6: проблема без подробностей — без « — »; коммиты выводятся', () => {
    const p = buildAuditPacket(
      [step(1, { status: 6 }), tool(2, 'a', 'run_command', { CommandLine: 'git commit' }), res(3, 'a', '[main 636a0c1] feat: x'), step(4, { final_response: 'ok' })],
      { workspaceRoot: ROOT },
    );
    const md = auditToMarkdown(p, { workspaceRoot: ROOT });
    expect(md).toContain('- [предупреждение] шаг 1 · Шаг отменён\n');
    expect(md).toContain('- шаг 3 · 636a0c1 (main) feat: x\n');
  });

  it('M7: длинное задание обрезается по лимиту текста', () => {
    const p = buildAuditPacket([step(0, { user_prompt: 'ж'.repeat(4001) })], { workspaceRoot: ROOT });
    expect(auditToMarkdown(p, { workspaceRoot: ROOT })).toContain(`> ${'ж'.repeat(4000)}…\n`);
  });

  it('M7b: переводы строк Windows в задании не оставляют «\\r»', () => {
    const p = buildAuditPacket([step(0, { user_prompt: 'a\r\nb' })], { workspaceRoot: ROOT });
    expect(auditToMarkdown(p, { workspaceRoot: ROOT })).toContain('## Задание\n> a\n> b\n');
  });

  it('M8: детерминирован', () => {
    const p = buildAuditPacket(steps, cfg);
    expect(auditToMarkdown(p, { workspaceRoot: ROOT })).toBe(auditToMarkdown(p, { workspaceRoot: ROOT }));
  });
});
