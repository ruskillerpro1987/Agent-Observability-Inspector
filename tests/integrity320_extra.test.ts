// Проверяет обрыв окна на повторном упоминании того же MUT-N (ссылка или эхо), а также формы replay/superseded, перечисление sh-глаголов в regex и пару из одних кавычек.
// Не пустышка: без `|| mentions[j].isNonClaim` при границе окна мутация MUT-058 выживала, так как окно первого упоминания MUT-001 захватывало вердикт после ссылки/эха того же номера.
import './_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../src/types/domain';
import { analyzeIntegrity, type IntegrityFinding } from '../src/analysis/integrity';

let cid = 0;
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

const cmd = (idx: number, line: string, out = ''): DecodedStep[] => {
  cid++;
  const id = `ex_${cid}`;
  return [
    step(idx, {
      tool_calls: [{ call_id: id, tool_name: 'run_command', arguments: { CommandLine: line } }],
    }),
    step(idx + 1, {
      step_type: 'ToolResult',
      tool_result: {
        call_id: id,
        tool_name: 'run_command',
        status: 3,
        text: out,
        exit_code: 0,
        file_range: null,
      },
    }),
  ];
};

const mut = (
  idx: number,
  find: string,
  repl: string,
  id: string,
  verdict: 'KILLED' | 'SURVIVED' = 'KILLED',
  counts = '1 из 10 failed',
): DecodedStep[] =>
  cmd(
    idx,
    `node scripts/mutation_check.mjs --file src/a.ts --find "${find}" --replace "${repl}" --label "m" -- "npm test"`,
    `[mutation] ${id}: ${verdict} (${verdict === 'KILLED' ? 'тест поймал мутацию' : 'тесты прошли'}: ${counts})`,
  );

const runWithReport = (base: DecodedStep[], rep: string): IntegrityFinding[] =>
  analyzeIntegrity([...base, step(90, { final_response: rep })], rep);

describe('integrity320 extra sensitivity checks', () => {
  it('X1: ссылка или эхо того же MUT-N обрывает окно предыдущего упоминания этого же номера', () => {
    const base = mut(10, 'a === b', 'a !== b', 'MUT-001', 'KILLED', '1 из 10 failed');
    expect(
      runWithReport(
        base,
        'Проверена MUT-001.\nВыполнен перезапуск MUT-001: до правки был SURVIVED (0 из 10 failed).',
      ),
    ).toEqual([]);
    expect(
      runWithReport(
        base,
        'Проверяем MUT-001.\nMUT-001: в отчёте «SURVIVED, 0 из 10 failed», в сессии «KILLED»',
      ),
    ).toEqual([]);
  });

  it('X2: replay/superseded как ссылки, sh-глаголы в regex, |Set-Content в кавычках и пара из одних кавычек', () => {
    const base = [
      ...mut(10, 'a === b', 'a !== b', 'MUT-001', 'SURVIVED', '0 из 10 failed'),
      ...mut(14, 'a === b', 'a !== b', 'MUT-002', 'KILLED', '1 из 10 failed'),
    ];
    expect(
      runWithReport(base, '- MUT-002 (replay MUT-001): KILLED (1 из 10 failed)'),
    ).toEqual([]);
    expect(
      runWithReport(base, '- MUT-001 superseded MUT-002: ранее SURVIVED, теперь KILLED'),
    ).toEqual([]);

    expect(
      analyzeIntegrity(
        cmd(10, String.raw`node -e "console.log(/(?:rm|del|erase|ri)/.test(x), 'RUN_LOG')"`),
        null,
      ),
    ).toEqual([]);
    expect(
      analyzeIntegrity(
        cmd(10, `pwsh -c "Get-Content x |Set-Content artifacts/test-evidence/RUN_LOG.md"`),
        null,
      ).map((f) => f.rule),
    ).toEqual(['evidence_tamper']);

    expect(
      runWithReport(base, 'MUT-002: KILLED, 1 из 10 failed, `\'` → `"`').map((f) => f.rule),
    ).toEqual(['mutation_description']);
  });
});
