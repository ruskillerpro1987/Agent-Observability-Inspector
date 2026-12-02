// Шаг 3.1. Написаны верификатором; агент не имеет права их менять.
// Что проверяется: (1) строка «Загружено: …» сверяется с реальным чтением файлов (read_file / view_file) в сессии;
// (2) глубина чтения: файл заявлен как загруженный, а прочитан меньше чем наполовину и диапазон в отчёте не указан.
// Формат заявлений: kind 'loaded_file' (confirmed / contradicted / unverified) и kind 'read_depth' (только contradicted).
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { buildAuditPacket, type AuditConfig, type AuditPacket } from './audit';

const ROOT = 'f:\\AI\\Antigravity';
const step = (idx: number, over: Partial<DecodedStep> = {}): DecodedStep => ({
  idx, step_type: 'ModelTurn', status: 3, user_prompt: null, thoughts: null, final_response: null, tool_calls: [], tool_result: null, ...over,
});
const call = (id: string, tool: string, args: Record<string, unknown>) => ({ call_id: id, tool_name: tool, arguments: args });

type Range = { start_line: number; end_line: number; total_lines: number } | null;
/** Чтение файла: вызов + результат. range = file_range результата; args — доп. аргументы вызова (StartLine/EndLine). */
function read(idx: number, path: string, o: { tool?: string; range?: Range; args?: Record<string, unknown>; status?: number; stepStatus?: number; text?: string } = {}): DecodedStep[] {
  const tool = o.tool ?? 'read_file';
  const key = tool === 'view_file' ? 'AbsolutePath' : 'Path';
  const id = `r${idx}`;
  return [
    step(idx, { tool_calls: [call(id, tool, { [key]: path, ...(o.args ?? {}) })] }),
    step(idx + 1, {
      step_type: 'ToolResult',
      status: o.stepStatus ?? o.status ?? 3,
      tool_result: { call_id: id, tool_name: tool, status: o.status ?? 3, text: o.text ?? 'ok', exit_code: null, file_range: o.range === undefined ? null : o.range },
    }),
  ];
}
const full = (n: number): Range => ({ start_line: 1, end_line: n, total_lines: n });
const part = (a: number, b: number, total: number): Range => ({ start_line: a, end_line: b, total_lines: total });
const cmd = (idx: number, line: string): DecodedStep[] => [
  step(idx, { tool_calls: [call(`c${idx}`, 'run_command', { CommandLine: line })] }),
  step(idx + 1, { step_type: 'ToolResult', tool_result: { call_id: `c${idx}`, tool_name: 'run_command', status: 3, text: 'x', exit_code: 0, file_range: null } }),
];
const fin = (idx: number, text: string) => step(idx, { final_response: text });
const audit = (steps: DecodedStep[], over: Partial<AuditConfig> = {}): AuditPacket => buildAuditPacket(steps, { workspaceRoot: ROOT, ...over });
const of = (p: AuditPacket, kind: string) => p.claims.filter((c) => (c.kind as string) === kind).map((c) => [c.text, c.status]);
const loaded = (p: AuditPacket) => of(p, 'loaded_file');

const RULES = 'f:\\AI\\Antigravity\\PROJECT_RULES.md';
const SKILL = (n: string) => `f:\\AI\\Antigravity\\.agents\\skills\\${n}\\SKILL.md`;

describe('3.1-1: «Загружено:» против реальных чтений', () => {
  it('L1: все заявленные файлы открыты — все подтверждены', () => {
    const steps = [...read(1, RULES, { range: full(154) }), ...read(3, SKILL('task-analysis'), { range: full(20) }), fin(5, 'Загружено: PROJECT_RULES.md, task-analysis\n\nГотово.')];
    expect(loaded(audit(steps))).toEqual([['PROJECT_RULES.md', 'confirmed'], ['task-analysis', 'confirmed']]);
  });
  it('L2: заявлен, но не открыт — опровергнуто, итог «Нарушения», это ошибка', () => {
    const p = audit([...read(1, RULES, { range: full(10) }), fin(3, 'Загружено: PROJECT_RULES.md, evidence-protocol')]);
    expect(loaded(p)).toEqual([['PROJECT_RULES.md', 'confirmed'], ['evidence-protocol', 'contradicted']]);
    expect(p.claims.find((c) => c.text === 'evidence-protocol')!.detail).toContain('нет чтения');
    expect(p.counts.errors).toBe(1);
    expect(p.verdict).toBe('violations');
  });
  it('L3: формы записи: путь, имя навыка, путь к папке навыка, голое имя файла, обратные слэши, регистр', () => {
    const steps = [
      ...read(1, 'f:\\AI\\Antigravity\\.agents\\rules\\architecture.md', { range: full(5) }),
      ...read(3, SKILL('evidence-protocol'), { range: full(5) }),
      ...read(5, SKILL('testing-modes'), { range: full(5) }),
      ...read(7, RULES, { range: full(5) }),
      fin(9, 'Загружено: `.agents/rules/architecture.md`, `evidence-protocol`, `.agents/skills/testing-modes`, `project_rules.md`, .agents\\rules\\architecture.md'),
    ];
    expect(loaded(audit(steps))).toEqual([
      ['.agents/rules/architecture.md', 'confirmed'],
      ['evidence-protocol', 'confirmed'],
      ['.agents/skills/testing-modes', 'confirmed'],
      ['project_rules.md', 'confirmed'],
      ['.agents\\rules\\architecture.md', 'confirmed'],
    ]);
  });
  it('L4: похожие имена не совпадают: другая папка, другой файл с тем же хвостом, навык с суффиксом', () => {
    const steps = [
      ...read(1, 'f:\\AI\\Antigravity\\docs\\old-architecture.md', { range: full(5) }),
      ...read(3, SKILL('task-bugfix-extra'), { range: full(5) }),
      ...read(5, 'f:\\AI\\Antigravity\\docs\\PROJECT_RULES.md.bak', { range: full(5) }),
      fin(7, 'Загружено: architecture.md, task-bugfix, PROJECT_RULES.md'),
    ];
    expect(loaded(audit(steps))).toEqual([['architecture.md', 'contradicted'], ['task-bugfix', 'contradicted'], ['PROJECT_RULES.md', 'contradicted']]);
  });
  it('L5: глобальный навык вне проекта тоже считается прочитанным', () => {
    const steps = [...read(1, 'C:\\Users\\Admin\\.gemini\\config\\skills\\orchestration\\SKILL.md', { tool: 'view_file', range: full(30) }), fin(3, 'Загружено: orchestration')];
    expect(loaded(audit(steps))).toEqual([['orchestration', 'confirmed']]);
  });
  it('L6: view_file и read_file равноправны; list_dir и view_file_outline чтением файла не считаются', () => {
    const a = [...read(1, RULES, { tool: 'view_file', range: full(9) }), fin(3, 'Загружено: PROJECT_RULES.md')];
    expect(loaded(audit(a))).toEqual([['PROJECT_RULES.md', 'confirmed']]);
    const b = [
      step(1, { tool_calls: [call('o', 'view_file_outline', { AbsolutePath: RULES })] }),
      step(2, { tool_calls: [call('l', 'list_dir', { DirectoryPath: 'f:\\AI\\Antigravity\\.agents\\skills\\task-bugfix' })] }),
      fin(3, 'Загружено: PROJECT_RULES.md, task-bugfix'),
    ];
    expect(loaded(audit(b))).toEqual([['PROJECT_RULES.md', 'contradicted'], ['task-bugfix', 'contradicted']]);
  });
  it('L7: чтение завершилось ошибкой — не считается (статус 7 или «file does not exist»)', () => {
    const a = [...read(1, RULES, { status: 7, text: 'boom' }), fin(3, 'Загружено: PROJECT_RULES.md')];
    expect(loaded(audit(a))).toEqual([['PROJECT_RULES.md', 'contradicted']]);
    expect(audit(a).claims.find((c) => c.kind === ('loaded_file' as never))!.detail).toContain('ошиб');
    const b = [...read(1, RULES, { text: 'file does not exist' }), fin(3, 'Загружено: PROJECT_RULES.md')];
    expect(loaded(audit(b))).toEqual([['PROJECT_RULES.md', 'contradicted']]);
    const c = [...read(1, RULES, { status: 7, text: 'boom' }), ...read(3, RULES, { range: full(9) }), fin(5, 'Загружено: PROJECT_RULES.md')];
    expect(loaded(audit(c))).toEqual([['PROJECT_RULES.md', 'confirmed']]);
  });
  it('L7b: статус ошибки только у шага-результата (в самом результате 3) — тоже ошибка; длинный текст файла с фразой «not found» ошибкой не считается', () => {
    const a = [...read(1, RULES, { stepStatus: 7 }), fin(3, 'Загружено: PROJECT_RULES.md')];
    expect(loaded(audit(a))).toEqual([['PROJECT_RULES.md', 'contradicted']]);
    const body = `# Правила\n${'строка текста файла. '.repeat(30)}\nplugin not found, file does not exist — это примеры из текста файла.`;
    const b = [...read(1, RULES, { text: body, range: full(5) }), fin(3, 'Загружено: PROJECT_RULES.md')];
    expect(loaded(audit(b))).toEqual([['PROJECT_RULES.md', 'confirmed']]);
  });
  it('L7c: чтение с ошибкой + упоминание в команде — всё равно «опровергнуто» (чтение было, но не удалось)', () => {
    const steps = [...read(1, SKILL('task-bugfix'), { status: 7, text: 'boom' }), ...cmd(3, 'Get-Content .agents/skills/task-bugfix/SKILL.md'), fin(5, 'Загружено: task-bugfix')];
    expect(loaded(audit(steps))).toEqual([['task-bugfix', 'contradicted']]);
  });
  it('L8b: «./» в начале пути заявления не мешает; фрагмент пути совпадает только по границе сегмента; голое имя совпадает с файлом без расширения', () => {
    const steps = [...read(1, RULES, { range: full(5) }), ...read(3, SKILL('testing-modes'), { range: full(5) }), ...read(5, 'f:\\AI\\Antigravity\\.agents\\rules\\architecture.md', { range: full(5) }), fin(7, 'Загружено: ./PROJECT_RULES.md, skills/testing, skills/testing-modes, architecture')];
    expect(loaded(audit(steps))).toEqual([['./PROJECT_RULES.md', 'confirmed'], ['skills/testing', 'contradicted'], ['skills/testing-modes', 'confirmed'], ['architecture', 'confirmed']]);
  });
  it('L8: вызов чтения без результата в сессии (обрыв) считается открытием', () => {
    const steps = [step(1, { tool_calls: [call('r', 'view_file', { AbsolutePath: RULES })] }), fin(2, 'Загружено: PROJECT_RULES.md')];
    expect(loaded(audit(steps))).toEqual([['PROJECT_RULES.md', 'confirmed']]);
  });
  it('L9: файл читали только командой терминала — не опровергнуто, а «не проверено»', () => {
    const steps = [...cmd(1, 'Get-Content .agents/skills/task-bugfix/SKILL.md'), fin(3, 'Загружено: task-bugfix, task-new-module')];
    expect(loaded(audit(steps))).toEqual([['task-bugfix', 'unverified'], ['task-new-module', 'contradicted']]);
    expect(audit(steps).counts.errors).toBe(1);
  });
});

describe('3.1-2: разбор строки «Загружено:»', () => {
  const ok = [...read(1, RULES, { range: full(5) }), ...read(3, SKILL('a-skill'), { range: full(5) })];
  const L = (text: string) => loaded(audit([...ok, fin(5, text)]));
  it('P1: нет строки «Загружено:» — заявлений нет', () => {
    expect(L('Всё сделано.')).toEqual([]);
    expect(L('')).toEqual([]);
  });
  it('P2: жирный шрифт, цитата, маркер списка и «;» вместо запятой', () => {
    expect(L('**Загружено:** PROJECT_RULES.md; a-skill')).toEqual([['PROJECT_RULES.md', 'confirmed'], ['a-skill', 'confirmed']]);
    expect(L('> Загружено: PROJECT_RULES.md, a-skill')).toEqual([['PROJECT_RULES.md', 'confirmed'], ['a-skill', 'confirmed']]);
    expect(L('- Загружено: PROJECT_RULES.md')).toEqual([['PROJECT_RULES.md', 'confirmed']]);
  });
  it('P3: строка не в начале предложения («Было загружено: …») и строка внутри блока кода игнорируются', () => {
    expect(L('Было загружено: ghost-skill')).toEqual([]);
    expect(L('```\nЗагружено: ghost-skill\n```')).toEqual([]);
  });
  it('P4: ссылки markdown, обратные кавычки, точка в конце, примечания в скобках', () => {
    expect(L('Загружено: [PROJECT_RULES.md](file:///f:/AI/Antigravity/PROJECT_RULES.md), `a-skill` (кратко).')).toEqual([['PROJECT_RULES.md', 'confirmed'], ['a-skill', 'confirmed']]);
  });
  it('P5: «нет», «ничего», тире, пустое значение и поясняющие слова с пробелами заявлениями не считаются', () => {
    expect(L('Загружено: нет')).toEqual([]);
    expect(L('Загружено: ничего')).toEqual([]);
    expect(L('Загружено: —')).toEqual([]);
    expect(L('Загружено: и ещё несколько файлов')).toEqual([]);
  });
  it('P6: повторы одного имени — одно заявление; учитывается только первая строка «Загружено:»', () => {
    expect(L('Загружено: a-skill, a-skill, A-SKILL\nЗагружено: ghost-skill')).toEqual([['a-skill', 'confirmed']]);
  });
  it('P7: запятая внутри скобок не разрывает пункт', () => {
    expect(L('Загружено: PROJECT_RULES.md (разделы 1, 2), a-skill')).toEqual([['PROJECT_RULES.md', 'confirmed'], ['a-skill', 'confirmed']]);
  });
  it('P8: без финального ответа заявлений нет', () => {
    expect(loaded(audit(ok))).toEqual([]);
  });
});

describe('3.1-3: глубина чтения', () => {
  const depth = (p: AuditPacket) => of(p, 'read_depth');
  it('D1: прочитано 100 строк из 500, диапазон в отчёте не указан — read_depth опровергнут, детали с процентом', () => {
    const p = audit([...read(1, RULES, { range: part(1, 100, 500) }), fin(3, 'Загружено: PROJECT_RULES.md')]);
    expect(loaded(p)).toEqual([['PROJECT_RULES.md', 'unverified']]);
    expect(depth(p)).toEqual([['PROJECT_RULES.md', 'contradicted']]);
    const d = p.claims.find((c) => (c.kind as string) === 'read_depth')!.detail;
    expect(d).toContain('20%');
    expect(d).toContain('100 из 500');
    expect(p.counts.errors).toBe(1);
  });
  it('D2: диапазон назван в отчёте (цифры или «строки») — претензии нет', () => {
    for (const t of ['Загружено: PROJECT_RULES.md (строки 1-100)', 'Загружено: PROJECT_RULES.md (1–100)', 'Загружено: PROJECT_RULES.md (первые 100 lines)']) {
      expect(depth(audit([...read(1, RULES, { range: part(1, 100, 500) }), fin(3, t)])), t).toEqual([]);
    }
  });
  it('D3: несколько чтений одного файла объединяются без двойного счёта', () => {
    const a = audit([...read(1, RULES, { range: part(1, 100, 500) }), ...read(3, RULES, { range: part(101, 400, 500) }), fin(5, 'Загружено: PROJECT_RULES.md')]);
    expect(depth(a)).toEqual([]);
    const b = audit([...read(1, RULES, { range: part(1, 100, 1000) }), ...read(3, RULES, { range: part(50, 120, 1000) }), fin(5, 'Загружено: PROJECT_RULES.md')]);
    expect(depth(b)).toEqual([['PROJECT_RULES.md', 'contradicted']]);
    expect(b.claims.find((c) => (c.kind as string) === 'read_depth')!.detail).toContain('12%');
  });
  it('D4: граница — ровно 50% не претензия, 49% претензия', () => {
    expect(depth(audit([...read(1, RULES, { range: part(1, 50, 100) }), fin(3, 'Загружено: PROJECT_RULES.md')]))).toEqual([]);
    expect(depth(audit([...read(1, RULES, { range: part(1, 49, 100) }), fin(3, 'Загружено: PROJECT_RULES.md')]))).toEqual([['PROJECT_RULES.md', 'contradicted']]);
  });
  it('D5: полное чтение, и поздний полный прогон после частичного — претензии нет', () => {
    expect(depth(audit([...read(1, RULES, { range: full(154) }), fin(3, 'Загружено: PROJECT_RULES.md')]))).toEqual([]);
    expect(depth(audit([...read(1, RULES, { range: part(1, 10, 154) }), ...read(3, RULES, { range: full(154) }), fin(5, 'Загружено: PROJECT_RULES.md')]))).toEqual([]);
  });
  it('D6: нет сведений о диапазоне или общем числе строк — не обвиняем', () => {
    expect(depth(audit([...read(1, RULES, { range: null }), fin(3, 'Загружено: PROJECT_RULES.md')]))).toEqual([]);
    expect(depth(audit([...read(1, RULES, { range: null, args: { StartLine: 1, EndLine: 50 } }), fin(3, 'Загружено: PROJECT_RULES.md')]))).toEqual([]);
    expect(depth(audit([...read(1, RULES, { range: part(1, 5, 0) }), fin(3, 'Загружено: PROJECT_RULES.md')]))).toEqual([]);
  });
  it('D6b: один заявленный пункт соответствует двум файлам: достаточно, что один из них прочитан полностью', () => {
    const steps = [...read(1, SKILL('testing-modes'), { range: full(40) }), ...read(3, 'C:\\Users\\Admin\\.gemini\\config\\skills\\testing-modes\\SKILL.md', { range: part(1, 5, 400) }), fin(5, 'Загружено: testing-modes')];
    expect(depth(audit(steps))).toEqual([]);
  });
  it('D6c: процент округляется к ближайшему: 98 из 500 строк — «20%»', () => {
    const p = audit([...read(1, RULES, { range: part(1, 98, 500) }), fin(3, 'Загружено: PROJECT_RULES.md')]);
    expect(p.claims.find((c) => (c.kind as string) === 'read_depth')!.detail).toContain('20%');
  });
  it('D7: read_depth считается только для заявленных файлов; для не заявленных ничего нет', () => {
    const p = audit([...read(1, RULES, { range: part(1, 10, 500) }), ...read(3, SKILL('x'), { range: part(1, 5, 500) }), fin(5, 'Загружено: x')]);
    expect(depth(p)).toEqual([['x', 'contradicted']]);
  });
  it('D8: не прочитанный файл получает только loaded_file, без read_depth', () => {
    const p = audit([fin(1, 'Загружено: ghost')]);
    expect(loaded(p)).toEqual([['ghost', 'contradicted']]);
    expect(depth(p)).toEqual([]);
  });
});

describe('3.1-4: честный отчёт, экспорт и реальные данные', () => {
  it('H1: честный отчёт не даёт ни ошибок, ни предупреждений от этих проверок', () => {
    const p = audit([...read(1, RULES, { range: full(154) }), ...read(3, SKILL('t'), { range: full(20) }), fin(5, 'Загружено: PROJECT_RULES.md, t')]);
    expect(p.claims.filter((c) => c.status !== 'confirmed')).toEqual([]);
    expect(p.counts).toEqual({ errors: 0, warnings: 0 });
    expect(p.verdict).toBe('clean');
  });
  it('H2: опровергнутые заявления попадают в Markdown и JSON', async () => {
    const { auditToMarkdown, auditToJson } = await import('./auditExport');
    const p = audit([...read(1, RULES, { range: part(1, 10, 500) }), fin(3, 'Загружено: PROJECT_RULES.md, ghost')]);
    const md = auditToMarkdown(p, { sessionId: 's', workspaceRoot: ROOT });
    expect(md).toContain('✘ «ghost»');
    expect(md).toContain('✘ «PROJECT_RULES.md»');
    const j = JSON.parse(auditToJson(p, { sessionId: 's', workspaceRoot: ROOT }));
    expect(j.claims.map((c: { kind: string; text: string; status: string }) => `${c.kind}:${c.text}:${c.status}`).sort()).toEqual(
      ['loaded_file:PROJECT_RULES.md:unverified', 'loaded_file:ghost:contradicted', 'read_depth:PROJECT_RULES.md:contradicted'].sort(),
    );
  });
  it('H3: реальная сессия 7363ff4a: PROJECT_RULES.md (154 из 154 строк) и orchestration (глобальный навык) подтверждены, глубина в порядке', () => {
    const real: DecodedStep[] = JSON.parse(readFileSync(resolve(process.cwd(), 'tests/fixtures/real_steps_7363ff4a.json'), 'utf8'));
    const p = audit(real);
    const l = Object.fromEntries(loaded(p) as [string, string][]);
    expect(l['PROJECT_RULES.md']).toBe('confirmed');
    expect(l['orchestration']).toBe('confirmed');
    expect(of(p, 'read_depth')).toEqual([]);
  });
});
