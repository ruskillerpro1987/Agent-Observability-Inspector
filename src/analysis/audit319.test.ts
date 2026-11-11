// Шаг 3.19. Написаны верификатором; агент не имеет права их менять.
// Три ложных срабатывания, найденных при сквозном прогоне полного аудита по реальной сессии (шаг 3.18):
//  (1) вывод, обрезанный инструментом («The tool's output was truncated…» + «Here is a preview…»), терял код выхода → гейты процесса «нет успешного запуска» (на 175 сессиях 34 ложных);
//  (2) команда внутри `{ … }` после `if ($LASTEXITCODE -eq 0)` брала закрывающую скобку в «внутреннюю» команду → сборка «не запущена»;
//  (3) «файл не изменялся» опровергался строкой вывода Get-FileHash/Format-List в той же команде, что и git status.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { buildAuditPacket, extractCommands, type AuditPacket } from './audit';
import { evidenceInners } from './processChecks';

const ROOT = 'f:\\AI\\Antigravity';
const REAL: DecodedStep[] = JSON.parse(readFileSync(resolve(process.cwd(), 'tests/fixtures/process319_8de65e73.json'), 'utf8'));
const step = (idx: number, over: Partial<DecodedStep> = {}): DecodedStep => ({
  idx, step_type: 'ModelTurn', status: 3, user_prompt: null, thoughts: null, final_response: null, tool_calls: [], tool_result: null, ...over,
});
const call = (id: string, tool: string, args: Record<string, unknown>) => ({ call_id: id, tool_name: tool, arguments: args });
const run = (idx: number, line: string, out: string): DecodedStep[] => [
  step(idx, { tool_calls: [call(`c${idx}`, 'run_command', { CommandLine: line })] }),
  step(idx + 1, { step_type: 'ToolResult', tool_result: { call_id: `c${idx}`, tool_name: 'run_command', status: 3, text: out, exit_code: null, file_range: null } }),
];
const edit = (idx: number, path: string): DecodedStep[] => [
  step(idx, { tool_calls: [call(`e${idx}`, 'edit_file', { Path: path, Target: 'a', Replacement: 'b' })] }),
  step(idx + 1, { step_type: 'ToolResult', tool_result: { call_id: `e${idx}`, tool_name: 'edit_file', status: 3, text: 'ok', exit_code: null, file_range: null } }),
];
const fin = (idx: number, text: string) => step(idx, { final_response: text });
const audit = (steps: DecodedStep[]): AuditPacket => buildAuditPacket(steps, { workspaceRoot: ROOT, processChecks: true });
const gate = (p: AuditPacket, id: string) => p.process?.find((c) => c.id === id)?.status;
const claimStatus = (p: AuditPacket, kind: string) => p.claims.filter((c) => (c.kind as string) === kind).map((c) => [c.text, c.status]);

const NOTICE = "The tool's output was truncated due to being too long. You can find the full output in a file at file:///C:/x/output.txt.\n\n";
const PREVIEW = 'Here is a preview with the middle of the output truncated:\n';
const truncated = (code: number, body: string): string => `${NOTICE}${PREVIEW}Command exited with code ${code}.\n\nCommand output:\n${body}`;
const exitOf = (text: string): number | null => extractCommands(run(1, 'npm test', text))[0].exitCode;

describe('(1) код выхода при обрезанном выводе', () => {
  it('E1: обычный вывод — как раньше', () => {
    expect(exitOf('Command exited with code 0.\n\nCommand output:\nok')).toBe(0);
    expect(exitOf('Command exited with code 2.\n\nCommand output:\nfail')).toBe(2);
  });
  it('E2: обрезанный вывод с «Here is a preview…» — код берётся из строки после неё', () => {
    expect(exitOf(truncated(0, 'a\n[evidence] RUN-1 exit=0'))).toBe(0);
    expect(exitOf(truncated(1, 'boom'))).toBe(1);
    expect(exitOf(truncated(-1073741510, 'x'))).toBe(-1073741510);
  });
  it('E3: обрезанный вывод без строки «Here is a preview…» (старый вид) читается по-прежнему', () => {
    expect(exitOf(`${NOTICE}Command exited with code 0.\n\nCommand output:\nok`)).toBe(0);
  });
  it('E4: фраза «Command exited with code 0» в теле обрезанного вывода кодом выхода не считается', () => {
    expect(exitOf(`${NOTICE}${PREVIEW}Command output:\nnoise\nCommand exited with code 0.\n`)).toBeNull();
    expect(exitOf(`${NOTICE}some other text\nCommand exited with code 0.\n`)).toBeNull();
  });
  it('E5: уведомление об обрезке должно быть в начале вывода; слово перед «ommand» не подходит; пустые строки после «Here is a preview» допустимы', () => {
    expect(exitOf(`prefix\n${NOTICE}${PREVIEW}Command exited with code 0.\n`)).toBeNull();
    expect(exitOf(`${NOTICE}${PREVIEW}Rommand exited with code 0.\n`)).toBeNull();
    expect(exitOf(`${NOTICE}${PREVIEW}\n\nCommand exited with code 3.\n`)).toBe(3);
  });
});

describe('(2) внутренняя команда evidence', () => {
  it('B1: команда в фигурных скобках не забирает «}»', () => {
    expect(evidenceInners('node scripts/evidence.mjs --label "t" -- "npm run typecheck"; if ($LASTEXITCODE -eq 0) { node scripts/evidence.mjs --label "b" -- "npm run build" }')).toEqual(['npm run typecheck', 'npm run build']);
    expect(evidenceInners('if ($?) { node scripts/evidence.mjs --label "b" -- npm run build }')).toEqual(['npm run build']);
  });
  it('B2: прежние формы: в кавычках, в одинарных кавычках, без кавычек, с «--» внутри', () => {
    expect(evidenceInners('node scripts/evidence.mjs --label "x" -- "npm test -- --run src/a.test.ts"')).toEqual(['npm test -- --run src/a.test.ts']);
    expect(evidenceInners("node scripts/evidence.mjs --label x -- 'cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast'")).toEqual(['cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast']);
    expect(evidenceInners('node scripts/evidence.mjs --label x -- npm run typecheck')).toEqual(['npm run typecheck']);
  });
  it('B3: две команды evidence в одной строке дают две внутренние, без хвоста после закрывающей кавычки', () => {
    expect(evidenceInners('node scripts/evidence.mjs --label a -- "npm run typecheck" && node scripts/evidence.mjs --label b -- "npm run build"')).toEqual(['npm run typecheck', 'npm run build']);
  });
});

describe('гейты процесса целиком', () => {
  const code = edit(1, 'f:\\AI\\Antigravity\\src\\analysis\\codeLayers.ts');
  it('P1: сборка в if-блоке и тесты с обрезанным выводом засчитываются', () => {
    const steps = [
      ...code,
      ...run(3, 'node scripts/evidence.mjs --label "tc" -- "npm run typecheck"; if ($LASTEXITCODE -eq 0) { node scripts/evidence.mjs --label "b" -- "npm run build" }', 'Command exited with code 0.\n\nCommand output:\n[evidence] RUN-1 exit=0\n[evidence] RUN-2 exit=0'),
      ...run(5, 'node scripts/evidence.mjs --label "t" -- "npm test"', truncated(0, '[evidence] RUN-3 exit=0')),
    ];
    const p = audit(steps);
    expect(['gate_typecheck', 'gate_build', 'gate_tests'].map((g) => [g, gate(p, g)])).toEqual([['gate_typecheck', 'done'], ['gate_build', 'done'], ['gate_tests', 'done']]);
  });
  it('P2: обрезанный вывод с ненулевым кодом гейт не засчитывает', () => {
    const p = audit([...code, ...run(3, 'node scripts/evidence.mjs --label "t" -- "npm test"', truncated(1, '[evidence] RUN-3 exit=1'))]);
    expect(gate(p, 'gate_tests')).toBe('missing');
  });
  it('P3: сборка в if-блоке с ненулевым кодом не засчитывается', () => {
    const p = audit([...code, ...run(3, 'if ($?) { node scripts/evidence.mjs --label "b" -- "npm run build" }', 'Command exited with code 1.\n\nCommand output:\nfail')]);
    expect(gate(p, 'gate_build')).toBe('missing');
  });
  it('P4: cargo test с обрезанным выводом засчитывается для Rust-правки', () => {
    const steps = [...edit(1, 'f:\\AI\\Antigravity\\src-tauri\\src\\lib.rs'), ...run(3, 'node scripts/evidence.mjs --label "r" -- "cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast"', truncated(0, 'test result: ok. 219 passed; 0 failed'))];
    expect(gate(audit(steps), 'gate_cargo_test')).toBe('done');
  });
});

describe('(3) «не изменялся» и вывод соседних команд', () => {
  const FIN = 'Файлы `src/analysis/viewStrict.test.ts` и `tests/fixtures/views317_samples.json` не изменялись.';
  const HASH = 'Algorithm : SHA256\r\nHash      : AD563D53D5ECD8841AA889EA9C17F8CA6D0DA0B084EB9ACF7FDE6D14D18B4D8E\r\nPath      : F:\\AI\\Antigravity\\src\\analysis\\viewStrict.test.ts\r\n\r\nAlgorithm : SHA256\r\nHash      : 30CAECD68B86971227247403CDC698335F76E9676FA47032C38130185CF6383E\r\nPath      : F:\\AI\\Antigravity\\tests\\fixtures\\views317_samples.json\r\n';
  const out = (status: string): string => `Command exited with code 0.\n\nCommand output:\n${status}\n${HASH}`;
  const unchanged = (status: string) => claimStatus(audit([...run(1, 'git status --short; Get-FileHash src/analysis/viewStrict.test.ts, tests/fixtures/views317_samples.json | Format-List', out(status)), fin(3, FIN)]), 'file_unchanged');
  it('C1: чистый git status + вывод Get-FileHash с теми же файлами — «не изменялись» подтверждено', () => {
    expect(unchanged('')).toEqual([['src/analysis/viewStrict.test.ts', 'confirmed'], ['tests/fixtures/views317_samples.json', 'confirmed']]);
  });
  it('C2: вывод в виде «<хеш>  <путь>» (ForEach-Object) тоже не считается строкой git status', () => {
    const o = `Command exited with code 0.\n\nCommand output:\nAD563D53  F:\\AI\\Antigravity\\src\\analysis\\viewStrict.test.ts\n30CAECD6  F:\\AI\\Antigravity\\tests\\fixtures\\views317_samples.json\n`;
    const p = audit([...run(1, 'git status --short; Get-FileHash a | ForEach-Object { 1 }', o), fin(3, FIN)]);
    expect(claimStatus(p, 'file_unchanged').map((c) => c[1])).toEqual(['confirmed', 'confirmed']);
  });
  it('C3: файл, действительно значащийся в git status, по-прежнему опровергает «не изменялся» (короткий и длинный формат)', () => {
    expect(unchanged(' M src/analysis/viewStrict.test.ts\n?? tests/fixtures/views317_samples.json').map((c) => c[1])).toEqual(['contradicted', 'contradicted']);
    expect(unchanged('\tmodified:   src/analysis/viewStrict.test.ts\n\tnew file:   tests/fixtures/views317_samples.json').map((c) => c[1])).toEqual(['contradicted', 'contradicted']);
    expect(unchanged('M  src/analysis/viewStrict.test.ts').map((c) => c[1])).toEqual(['contradicted', 'confirmed']);
  });
  it('C4: только один из файлов в git status — опровергается только он', () => {
    expect(unchanged('?? tests/fixtures/views317_samples.json').map((c) => c[1])).toEqual(['confirmed', 'contradicted']);
  });
});

describe('настоящая сессия 8de65e73 (шаг 3.18)', () => {
  it('R1: сборка, тесты и «не изменялись» подтверждаются; ошибок процесса нет', () => {
    const p = audit(REAL);
    expect(['gate_typecheck', 'gate_build', 'gate_tests'].map((g) => [g, gate(p, g)])).toEqual([['gate_typecheck', 'done'], ['gate_build', 'done'], ['gate_tests', 'done']]);
    const un = claimStatus(p, 'file_unchanged');
    expect(un.length).toBe(4);
    expect(un.every((c) => c[1] === 'confirmed')).toBe(true);
  });
});
