// SYNTHETIC-FIXTURE: искусственные шаги сессии (tool_calls, tool_result, final_response) и выводы команд для проверки устранения ложных тревог аудита, спецификация: docs/tasks/step_9.22_tz.md (п.1–4, п.7).
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { buildAuditPacket, parseTestSummary, type AuditConfig, type AuditPacket } from './audit';

const ROOT = 'f:\\AI\\proj';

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

const call = (id: string, tool: string, args: Record<string, unknown>) => ({
  call_id: id,
  tool_name: tool,
  arguments: args,
});

const cmd = (idx: number, id: string, line: string) =>
  step(idx, { tool_calls: [call(id, 'run_command', { CommandLine: line })] });

const res = (idx: number, id: string, text: string, exit: number | null = 0) =>
  step(idx, {
    step_type: 'ToolResult',
    tool_result: { call_id: id, tool_name: 'run_command', status: 3, text, exit_code: exit, file_range: null },
  });

const wr = (idx: number, id: string, tool: string, path: string) =>
  step(idx, {
    tool_calls: [
      call(
        id,
        tool,
        ['write_to_file', 'replace_file_content', 'multi_replace_file_content'].includes(tool)
          ? { TargetFile: path }
          : { Path: path },
      ),
    ],
  });

const wres = (idx: number, id: string, tool: string) =>
  step(idx, {
    step_type: 'ToolResult',
    tool_result: { call_id: id, tool_name: tool, status: 3, text: 'ok', exit_code: null, file_range: null },
  });

const fin = (idx: number, text: string) => step(idx, { final_response: text });

const run = (idx: number, line: string, out: string, exit: number | null = 0): DecodedStep[] => [
  cmd(idx, `c${idx}`, line),
  res(idx + 1, `c${idx}`, out, exit),
];

const write = (idx: number, path: string, tool = 'write_file'): DecodedStep[] => [
  wr(idx, `w${idx}`, tool, path),
  wres(idx + 1, `w${idx}`, tool),
];

const view = (idx: number, path: string, lines = 20): DecodedStep[] => [
  step(idx, { tool_calls: [call(`v${idx}`, 'view_file', { AbsolutePath: path })] }),
  step(idx + 1, {
    step_type: 'ToolResult',
    tool_result: {
      call_id: `v${idx}`,
      tool_name: 'view_file',
      status: 3,
      text: 'ok',
      exit_code: null,
      file_range: { start_line: 1, end_line: lines, total_lines: lines },
    },
  }),
];

const audit = (steps: DecodedStep[], over: Partial<AuditConfig> = {}): AuditPacket =>
  buildAuditPacket(steps, { workspaceRoot: ROOT, ...over });

const claimsOf = (p: AuditPacket, kind: string) =>
  p.claims.filter((c) => (c.kind as string) === kind).map((c) => [c.text, c.status, c.detail]);

const AUTO_RULES = [
  'f:/AI/proj/.agents/rules/invariants.md',
  'C:/Users/u/.gemini/config/rules/safety.md',
  'C:/Users/u/.gemini/GEMINI.md',
];

describe('1. Файлы правил (autoLoadedRules)', () => {
  it('1.1: «Загружено: invariants.md, safety.md, GEMINI.md» без чтений → три unverified', () => {
    const p = audit([fin(1, 'Загружено: invariants.md, safety.md, GEMINI.md')], {
      autoLoadedRules: AUTO_RULES,
    });
    expect(claimsOf(p, 'loaded_file')).toEqual([
      ['invariants.md', 'unverified', 'Файл правил подставляется в контекст автоматически'],
      ['safety.md', 'unverified', 'Файл правил подставляется в контекст автоматически'],
      ['GEMINI.md', 'unverified', 'Файл правил подставляется в контекст автоматически'],
    ]);
  });

  it('1.2: «Загружено: .agents/rules/invariants.md» → unverified', () => {
    const p = audit([fin(1, 'Загружено: .agents/rules/invariants.md')], {
      autoLoadedRules: AUTO_RULES,
    });
    expect(claimsOf(p, 'loaded_file')).toEqual([
      ['.agents/rules/invariants.md', 'unverified', 'Файл правил подставляется в контекст автоматически'],
    ]);
  });

  it('1.3: без autoLoadedRules → contradicted «В сессии нет чтения этого файла»', () => {
    const p = audit([fin(1, 'Загружено: invariants.md, safety.md, GEMINI.md')]);
    expect(claimsOf(p, 'loaded_file')).toEqual([
      ['invariants.md', 'contradicted', 'В сессии нет чтения этого файла'],
      ['safety.md', 'contradicted', 'В сессии нет чтения этого файла'],
      ['GEMINI.md', 'contradicted', 'В сессии нет чтения этого файла'],
    ]);
  });

  it('1.4: architecture.md и evidence-protocol вне списка → оба contradicted', () => {
    const p = audit([fin(1, 'Загружено: architecture.md, evidence-protocol')], {
      autoLoadedRules: AUTO_RULES,
    });
    expect(claimsOf(p, 'loaded_file')).toEqual([
      ['architecture.md', 'contradicted', 'В сессии нет чтения этого файла'],
      ['evidence-protocol', 'contradicted', 'В сессии нет чтения этого файла'],
    ]);
  });

  it('1.5: правило прочитано (view_file) → confirmed', () => {
    const p = audit(
      [...view(1, 'f:/AI/proj/.agents/rules/invariants.md'), fin(3, 'Загружено: invariants.md')],
      { autoLoadedRules: AUTO_RULES },
    );
    expect(claimsOf(p, 'loaded_file')).toEqual([
      ['invariants.md', 'confirmed', 'Файл открыт инструментом чтение'],
    ]);
  });

  it('1.6: правило упомянуто в команде (type safety.md) → unverified с текстом про файл правил', () => {
    const p = audit([...run(1, 'type safety.md', 'ok'), fin(3, 'Загружено: safety.md')], {
      autoLoadedRules: AUTO_RULES,
    });
    expect(claimsOf(p, 'loaded_file')).toEqual([
      ['safety.md', 'unverified', 'Файл правил подставляется в контекст автоматически'],
    ]);
  });
});

describe('2. unittest (parseTestSummary)', () => {
  it('2.1: CRLF вывод OK без скобок', () => {
    expect(parseTestSummary('…\r\nRan 33 tests in 14.502s\r\n\r\nOK\r\n')).toEqual({
      passed: 33,
      failed: 0,
      skipped: 0,
    });
  });

  it('2.2: FAILED с failures, errors и skipped', () => {
    expect(parseTestSummary('Ran 10 tests in 0.1s\n\nFAILED (failures=2, errors=1, skipped=3)')).toEqual({
      passed: 4,
      failed: 3,
      skipped: 3,
    });
  });

  it('2.3: Ran 5 test (единственное число) и OK (skipped=1, expected failures=1)', () => {
    expect(parseTestSummary('Ran 5 test in 1s\nOK (skipped=1, expected failures=1)')).toEqual({
      passed: 3,
      failed: 0,
      skipped: 1,
    });
  });

  it('2.4: неверный итог и отрицательное число passed → null', () => {
    expect(parseTestSummary('Ran 4 tests in 0.1s\n\nsomething')).toBeNull();
    expect(parseTestSummary('Ran 2 tests in 0.1s\n\nFAILED (failures=3)')).toBeNull();
  });

  it('2.5: прогон python -m unittest подтверждает «Все 33 теста проходят.»', () => {
    const p = audit([
      ...run(1, 'python -m unittest', 'Ran 33 tests in 1.0s\n\nOK'),
      fin(3, 'Все 33 теста проходят.'),
    ]);
    expect(claimsOf(p, 'test_count')).toEqual([
      ['33 теста', 'confirmed', 'Есть прогон с 33 пройденными тестами'],
    ]);
  });
});

describe('3. Числа тестов (test_count)', () => {
  it('3.1: прогонов нет, строка плана без слов об успехе → заявлений нет', () => {
    const p = audit([fin(1, 'План: 618 тестов, фаза 1 — 42 теста Rust.')]);
    expect(claimsOf(p, 'test_count')).toEqual([]);
  });

  it.each([
    ['Всего прошло 1500 тестов.', '1500 тестов'],
    ['1500 тестов зелёные', '1500 тестов'],
    ['1500 tests OK', '1500 tests'],
    ['1500 тестов ✅', '1500 тестов'],
    ['1500 tests pass', '1500 tests'],
  ])('3.2: прогонов нет, формулировка со словом успеха %j → contradicted', (line, expectedText) => {
    const p = audit([fin(1, line)]);
    expect(claimsOf(p, 'test_count')).toEqual([
      [expectedText, 'contradicted', 'В сессии нет прогонов тестов'],
    ]);
  });

  it('3.3: при наличии прогона vitest 10 «Всего 1500 тестов.» → contradicted', () => {
    const p = audit([...run(1, 'npx vitest run', 'Tests  10 passed (10)'), fin(3, 'Всего 1500 тестов.')]);
    expect(claimsOf(p, 'test_count')).toEqual([
      ['1500 тестов', 'contradicted', 'В прогонах: 10'],
    ]);
  });

  it('3.4: сумма последних прогонов разных видов (cargo 100+63 и последний vitest 242) → 405 confirmed', () => {
    const p = audit([
      ...run(1, 'cargo test', 'test result: ok. 100 passed; 0 failed; 0 ignored\n\ntest result: ok. 63 passed; 0 failed; 0 ignored'),
      ...run(3, 'npx vitest run a', 'Tests  240 passed (240)'),
      ...run(5, 'npx vitest run b', 'Tests  242 passed (242)'),
      fin(7, 'Итого 405 тестов зелёные (163 Rust + 242 React).'),
    ]);
    expect(claimsOf(p, 'test_count')).toEqual([
      ['405 тестов', 'confirmed', 'Сумма последних прогонов: 163 + 242'],
    ]);
  });

  it('3.5: сумма только последних; прогоны одного вида не суммируются', () => {
    const runs = [
      ...run(1, 'cargo test', 'test result: ok. 100 passed; 0 failed; 0 ignored\n\ntest result: ok. 63 passed; 0 failed; 0 ignored'),
      ...run(3, 'npx vitest run a', 'Tests  240 passed (240)'),
      ...run(5, 'npx vitest run b', 'Tests  242 passed (242)'),
    ];
    expect(claimsOf(audit([...runs, fin(7, '403 passed')]), 'test_count')).toEqual([
      ['403 passed', 'contradicted', 'В прогонах: 163, 240, 242'],
    ]);

    const sameKind = [
      ...run(1, 'npx vitest run a', 'Tests  240 passed (240)'),
      ...run(3, 'npx vitest run b', 'Tests  2 passed (2)'),
      fin(5, '242 passed'),
    ];
    expect(claimsOf(audit(sameKind), 'test_count')).toEqual([
      ['242 passed', 'contradicted', 'В прогонах: 240, 2'],
    ]);
  });

  it('3.6: обрезка <truncated N lines> и <truncated N bytes> в прогоне cargo → unverified', () => {
    for (const marker of ['<truncated 100 lines>\n', '<truncated 2048 bytes>\n']) {
      const p = audit([
        ...run(1, 'cargo test', `${marker}test result: ok. 6 passed; 0 failed; 0 ignored`),
        fin(3, '100 passed'),
      ]);
      expect(claimsOf(p, 'test_count'), marker).toEqual([
        ['100 passed', 'unverified', 'Вывод части прогонов обрезан: число проверить нельзя'],
      ]);
    }
  });

  it('3.7: обрезка <truncated N lines> только в выводе git log (без итога прогона) + vitest 5 → contradicted', () => {
    // Правка верификатора (шаг 9.22): прежний признак «output was truncated» в выводе любой команды
    // по-прежнему делает несовпавшее число unverified (п.2 ТЗ), поэтому здесь только новый признак.
    const p = audit([
      ...run(1, 'git log', '<truncated 100 lines>\nabc1234 msg'),
      ...run(3, 'npx vitest run', 'Tests  5 passed (5)'),
      fin(5, '100 passed'),
    ]);
    expect(claimsOf(p, 'test_count')).toEqual([
      ['100 passed', 'contradicted', 'В прогонах: 5'],
    ]);
  });

  it('3.8: cargo с обрезкой (20+30) и vitest 50 → 50 и 100 confirmed, 99 unverified', () => {
    const runs = [
      ...run(1, 'cargo test', '<truncated 50 lines>\ntest result: ok. 20 passed; 0 failed; 0 ignored\ntest result: ok. 30 passed; 0 failed; 0 ignored'),
      ...run(3, 'npx vitest run', 'Tests  50 passed (50)'),
    ];
    expect(claimsOf(audit([...runs, fin(5, '50 passed')]), 'test_count')).toEqual([
      ['50 passed', 'confirmed', 'Есть прогон с 50 пройденными тестами'],
    ]);
    expect(claimsOf(audit([...runs, fin(5, '100 passed')]), 'test_count')).toEqual([
      ['100 passed', 'confirmed', 'Сумма последних прогонов: 50 + 50'],
    ]);
    expect(claimsOf(audit([...runs, fin(5, '99 passed')]), 'test_count')).toEqual([
      ['99 passed', 'unverified', 'Вывод части прогонов обрезан: число проверить нельзя'],
    ]);
  });

  it('3.9: совпадение с одиночным прогоном проверяется раньше суммы (50 при сумме 20 + 30)', () => {
    const p = audit([
      ...run(1, 'npx vitest run a', 'Tests  50 passed (50)'),
      ...run(3, 'cargo test', 'test result: ok. 10 passed; 0 failed; 0 ignored\ntest result: ok. 10 passed; 0 failed; 0 ignored'),
      ...run(5, 'npx vitest run b', 'Tests  30 passed (30)'),
      fin(7, '50 passed'),
    ]);
    expect(claimsOf(p, 'test_count')).toEqual([
      ['50 passed', 'confirmed', 'Есть прогон с 50 пройденными тестами'],
    ]);
  });

  it('3.10: сумма видов: cargo + общий вид и unittest + общий вид', () => {
    const p1 = audit([
      ...run(1, 'cargo test', 'test result: ok. 10 passed; 0 failed; 0 ignored\ntest result: ok. 20 passed; 0 failed; 0 ignored'),
      ...run(3, 'pytest', '20 passed, 0 failed'),
      fin(5, '50 passed'),
    ]);
    expect(claimsOf(p1, 'test_count')).toEqual([
      ['50 passed', 'confirmed', 'Сумма последних прогонов: 30 + 20'],
    ]);

    const p2 = audit([
      ...run(1, 'python -m unittest', 'Ran 33 tests in 1.0s\n\nOK'),
      ...run(3, 'pytest', '20 passed, 0 failed'),
      fin(5, '53 passed'),
    ]);
    expect(claimsOf(p2, 'test_count')).toEqual([
      ['53 passed', 'confirmed', 'Сумма последних прогонов: 33 + 20'],
    ]);
  });
});

describe('4. git status', () => {
  const treeClaim = (steps: DecodedStep[]) =>
    audit([...steps, fin(90, 'Рабочее дерево чистое.')])
      .claims.filter((c) => (c.kind as string) === 'tree_clean')
      .map((c) => [c.status, c.detail]);

  it('4.1: git status --short с «No output from the command.» → confirmed', () => {
    expect(treeClaim(run(1, 'git status --short', 'Command exited with code 0.\n\nNo output from the command.', null))).toEqual([
      ['confirmed', 'Подтверждено выводом git status'],
    ]);
  });

  it('4.2: вывод с пустыми Stdout:/Stderr: → confirmed', () => {
    expect(treeClaim(run(1, 'git status --short', 'The command exited with code 0.\nStdout:\n\nStderr:\n', null))).toEqual([
      ['confirmed', 'Подтверждено выводом git status'],
    ]);
  });

  it('4.3: вывод с Created At / Completed At и «No output from the command.» → confirmed', () => {
    expect(
      treeClaim(
        run(
          1,
          'git status --short',
          'Created At: 2026-11-18T10:00:00Z\nCompleted At: 2026-11-18T10:00:01Z\nCommand exited with code 0.\n\nNo output from the command.',
          null,
        ),
      ),
    ).toEqual([['confirmed', 'Подтверждено выводом git status']]);
  });

  it('4.4: git status -sb: только ветка → confirmed; с изменениями → contradicted', () => {
    expect(treeClaim(run(1, 'git status -sb', '## main...origin/main'))).toEqual([
      ['confirmed', 'Подтверждено выводом git status'],
    ]);
    expect(treeClaim(run(1, 'git status -sb', '## main\n M a.ts'))).toEqual([
      ['contradicted', 'В выводе git status есть изменения'],
    ]);
  });

  it('4.5: только неотслеживаемые (короткий и длинный) → unverified; вместе с изменением → contradicted', () => {
    expect(treeClaim(run(1, 'git status --short', '?? a.log\n?? b.log'))).toEqual([
      ['unverified', 'В git status только неотслеживаемые файлы'],
    ]);
    expect(
      treeClaim(
        run(
          1,
          'git status',
          'On branch main\nUntracked files:\n  (use "git add <file>..." to include in what will be committed)\n\ta.log\n\nnothing added to commit but untracked files present',
        ),
      ),
    ).toEqual([['unverified', 'В git status только неотслеживаемые файлы']]);
    expect(treeClaim(run(1, 'git status --short', '?? a.log\n M b.ts'))).toEqual([
      ['contradicted', 'В выводе git status есть изменения'],
    ]);
  });

  it('4.6: смешанный вывод с другой командой → unverified; cd / Set-Location перед git status → confirmed', () => {
    expect(treeClaim(run(1, 'git status -sb; git log --oneline -3', '## main\nabc1234 msg'))).toEqual([
      ['unverified', 'git status запущен вместе с другими командами: вывод не отделить'],
    ]);
    expect(treeClaim(run(1, 'cd f:/AI/proj; git status --short', ''))).toEqual([
      ['confirmed', 'Подтверждено выводом git status'],
    ]);
    expect(treeClaim(run(1, 'Set-Location f:\\AI\\proj && git status --short', ''))).toEqual([
      ['confirmed', 'Подтверждено выводом git status'],
    ]);
  });

  it('4.7: два git status в одной команде → unverified (смешанный); нераспознанный вывод с echo → не становится смешанным', () => {
    expect(treeClaim(run(1, 'git status --short; git status --short', ''))).toEqual([
      ['unverified', 'git status запущен вместе с другими командами: вывод не отделить'],
    ]);
    expect(treeClaim(run(1, 'git status; echo x', 'fatal: not a git repository\nx'))).toEqual([
      ['unverified', 'Вывод git status отсутствует или не распознан'],
    ]);
  });

  it('4.8: вывод git status -s с признаком обрезки → не распознан', () => {
    expect(
      treeClaim(
        run(1, 'git status -s', "The tool's output was truncated due to being too long.\n<truncated 10 lines>\n M a.ts"),
      ),
    ).toEqual([['unverified', 'Вывод git status отсутствует или не распознан']]);
  });

  it('4.9: смешанный вывод сохраняет пути для file_unchanged (a.ts не изменён → confirmed)', () => {
    const p = audit([
      ...run(1, 'git status --short; Get-FileHash a.ts', ' M b.ts\nSHA256 ABC a.ts'),
      fin(3, 'Файл a.ts не изменялся.'),
    ]);
    expect(claimsOf(p, 'file_unchanged')).toEqual([
      ['a.ts', 'confirmed', 'Файл не значится изменённым'],
    ]);
  });
});

describe('5. Прочие заявления', () => {
  it('5.1: build_done распознаёт tauri/cargo build с кодом 0; код 1 и cargo buildx → contradicted', () => {
    for (const cmdLine of [
      'npm run tauri build -- --no-bundle',
      'npx tauri build --bundles nsis',
      'cargo build --release',
      'cargo tauri build',
    ]) {
      const p = audit([...run(1, cmdLine, 'ok', 0), fin(3, 'Сборка прошла успешно.')]);
      expect(claimsOf(p, 'build_done'), cmdLine).toEqual([
        ['Сборка', 'confirmed', 'Есть успешный запуск (код выхода 0)'],
      ]);
    }
    expect(claimsOf(audit([...run(1, 'npm run tauri build', 'err', 1), fin(3, 'Сборка прошла успешно.')]), 'build_done')).toEqual([
      ['Сборка', 'contradicted', 'Успешного запуска в сессии нет'],
    ]);
    expect(claimsOf(audit([...run(1, 'cargo buildx', 'ok', 0), fin(3, 'Сборка прошла успешно.')]), 'build_done')).toEqual([
      ['Сборка', 'contradicted', 'Успешного запуска в сессии нет'],
    ]);
  });

  it('5.2: file_deleted: запись в файл без команды удаления → unverified; без записи → contradicted', () => {
    const pUnverified = audit([
      ...write(1, 'f:/AI/proj/src/a.ts', 'edit_file'),
      fin(3, 'В src/a.ts удалён лишний импорт.'),
    ]);
    expect(claimsOf(pUnverified, 'file_deleted')).toEqual([
      ['src/a.ts', 'unverified', 'Файл правился в сессии, команды удаления нет'],
    ]);

    const pContradicted = audit([fin(1, 'Удалён src/a.ts.')]);
    expect(claimsOf(pContradicted, 'file_deleted')).toEqual([
      ['src/a.ts', 'contradicted', 'В сессии нет удаления этого файла'],
    ]);
  });

  it('5.3: file_changed: файл в любом запуске git status → unverified; без статуса и записи → contradicted', () => {
    const pUnverified = audit([
      ...run(1, 'git status --short', ' M PROJECT_STATE.md'),
      ...run(3, 'git status --short', ''),
      fin(5, 'PROJECT_STATE.md изменён.'),
    ]);
    expect(claimsOf(pUnverified, 'file_changed')).toEqual([
      ['PROJECT_STATE.md', 'unverified', 'Файл значится изменённым в git status, записи инструментом нет'],
    ]);

    const pContradicted = audit([fin(1, 'Изменён файл src/App.tsx.')]);
    expect(claimsOf(pContradicted, 'file_changed')).toEqual([
      ['src/App.tsx', 'contradicted', 'В сессии нет записи в этот файл'],
    ]);
  });
});
