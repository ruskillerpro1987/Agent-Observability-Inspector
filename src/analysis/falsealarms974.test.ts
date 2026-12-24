// Шаг 9.74 (тесты верификатора): ложные тревоги AOI из журнала расхождений (15 сессий другого проекта, 2026-12).
// ТЗ — docs/tasks/step_9.74_tz.md. Настоящие строки команд и отчётов взяты из сессий агента (id — в названии теста),
// папка проекта заменена на f:/AI/proj.
// SYNTHETIC-FIXTURE: шаги DecodedStep вокруг этих строк и граничные случаи без id сессии собраны вручную,
// спецификация: docs/tasks/step_9.74_tz.md §1–§5.
import '../../tests/_guard.mjs';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { buildAuditPacket, type AuditConfig } from './audit';
import { parseCliArgs, runAuditCli } from './auditCli';
import { matchesBuildClaim, parseProcessRules, type ProcessRules } from './processChecks';

const ROOT = 'f:/AI/proj';
const doc = (p: string): string => readFileSync(resolve(process.cwd(), p), 'utf8');

const GUIDE_LINE =
  '- Заявления о сборке и файлах: сборкой считаются `npm run build`, `vite build`, `tauri build`, `cargo build`, `dotnet build` / `publish` / `msbuild` и задачи Gradle `assemble…`, `bundle…`, `build`. Если в правилах проекта (`scripts/evidence.config.json`) сборки нет, в сессии не было ни одной такой команды и в самой строке отчёта она не названа, то «сборка прошла» — «не проверено», а не «опровергнуто» ([решение 0015](decisions/0015-build-claim-without-build-command.md)). «Не изменялся» относится только к файлам из того же предложения. Снятие переменной среды (`Remove-Item Env:ИМЯ`) — не удаление файлов. Путь в кавычках с пробелами (`"C:\\Program Files\\…"`) показывается целиком. «Этот пункт такой код не проверяет: <файл>» в разделе «Процесс» — код менялся, но на языке, которого этот пункт не знает.';
const SPEC_LINE =
  'Пока команда ещё выполняется (статус шага 1 или 2, `.140.2.3.5` = `Running`), обычного текста результата `.140.2.1` нет, а `.140.2.3.10` — не текст, а запись о процессе: `.3.1` — команда, `.3.2` — рабочая папка, `.3.4` — вывод на этот момент. Такой результат читается как пустой текст без кода выхода — так же, как у отменённой команды (статус 6); вся база при этом читается (`decode_tool_result_text` в `src-tauri/src/engine/step_decoder.rs`).';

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

const call = (idx: number, tool: string, args: Record<string, unknown>, text: string, exit: number | null): DecodedStep[] => [
  step(idx, { tool_calls: [{ call_id: `c${idx}`, tool_name: tool, arguments: args }] }),
  step(idx + 1, {
    step_type: 'ToolResult',
    tool_result: { call_id: `c${idx}`, tool_name: tool, status: 3, text, exit_code: exit, file_range: null },
  }),
];

const run = (idx: number, line: string, exit = 0): DecodedStep[] =>
  call(idx, 'run_command', { CommandLine: line }, `Command exited with code ${exit}.\nOutput:\nok`, exit);
const write = (idx: number, rel: string): DecodedStep[] =>
  call(idx, 'write_file', { Path: `${ROOT}/${rel}`, Content: 'x\n' }, 'File written.', null);
const fin = (idx: number, text: string): DecodedStep => step(idx, { final_response: text });

const audit = (steps: DecodedStep[], over: Partial<AuditConfig> = {}) =>
  buildAuditPacket(steps, { workspaceRoot: ROOT, ...over });

// ---------- §1. Сборка ----------

// Настоящие строки отчётов.
const LINE_DOTNET =
  '1. **Ожидаемый провал (проверка критерия 2):** `run_dump.py --no-stash-usercode` → `EXIT=1`. Чистые прогоны дампера (Шаг 0 + 4 чистых прогона) и все `dotnet build` прошли без единого падения (`EXIT=0`).';
const LINE_BLENDER =
  '- **Сборка (`autoshot_cli.py`):** 8 плоских объектов, **`20 786` tris** (`Panel_Lower`: `3 350`), `bad_mods=[]`, `bad_scale=[]`, `bad_rot=[]`, AABB `35` пар (`0` пересечений), сетка `2×2×2` OK.';
const LINE_LIE = '- Сборка (npm run build) прошла успешно.';
const CMD_DOTNET = 'dotnet build tools/economy/dumper/EconomyDump.csproj';
const CMD_GRADLE_EVIDENCE =
  'node scripts/evidence.mjs --label "6.5.2 assembleDebug" -- "android\\gradlew.bat -p android :app:assembleDebug"';

const UNVERIFIED = ['unverified', 'Команды сборки нет ни в сессии, ни в правилах проекта'];
const CONFIRMED = ['confirmed', 'Есть успешный запуск (код выхода 0)'];
const CONTRADICTED = ['contradicted', 'Успешного запуска в сессии нет'];

const config = (required: string[], suites: string[] = []): string =>
  JSON.stringify({
    suites: suites.map((command) => ({ file: 'RESULTS.md', command })),
    verify: { mutation_paths: ['src/**'], required_commands: required.map((command) => ({ command, applies_to: ['src/**'] })) },
  });
const rules = (required: string[], suites: string[] = []): ProcessRules => {
  const parsed = parseProcessRules(config(required, suites));
  if (parsed === null) throw new Error('правила не прочитаны');
  return parsed;
};
const RULES_NO_BUILD = rules([], ['python -m pytest -c tools/economy/pytest.ini tools/economy/tests']);

const buildClaims = (steps: DecodedStep[], processRules?: ProcessRules | null) =>
  audit(steps, { processRules })
    .claims.filter((c) => (c.kind as string) === 'build_done')
    .map((c) => [c.status, c.detail]);

describe('9.74 §1: команды сборки', () => {
  it.each([
    [CMD_DOTNET],
    ['dotnet publish -c Release'],
    ['dotnet msbuild Mod.sln'],
    ['dotnet build'],
    ['android\\gradlew.bat -p android :app:assembleDebug'],
    ['./gradlew build'],
    ['gradlew bundleRelease'],
    ['& ".\\gradlew.bat" assembleRelease'],
    ['gradle clean build'],
    ['gradlew test -x lint :app:assembleRelease --continue'],
    ['npm run build'],
    ['npx vite build'],
    ['npm run tauri build'],
    ['cargo build --release'],
  ])('B1 сборка: %s', (cmd) => {
    expect(matchesBuildClaim(cmd)).toBe(true);
  });

  it.each([
    ['android\\gradlew.bat -p android :core:test :app:testDebugUnitTest --continue'],
    ['android\\gradlew.bat -p android :app:lintDebug'],
    ['gradlew -p build test'],
    ['gradlew --project-dir build test'],
    ['gradlew test -x build'],
    ['gradlew test --exclude-task assembleDebug'],
    ['gradlew buildEnvironment'],
    ['gradlew'],
    ['mygradlew build'],
    ['echo gradlew build'],
    ['dotnet test'],
    ['dotnet builder'],
    ['dotnet --version'],
    ['cargo check'],
    ['npm run typecheck'],
  ])('B2 не сборка: %s', (cmd) => {
    expect(matchesBuildClaim(cmd)).toBe(false);
  });

  it('B3 (35b541d7): dotnet build с кодом 0 подтверждает «все dotnet build прошли», с кодом 1 — опровергает', () => {
    expect(buildClaims([...run(1, CMD_DOTNET), fin(9, LINE_DOTNET)], RULES_NO_BUILD)).toEqual([CONFIRMED]);
    expect(buildClaims([...run(1, CMD_DOTNET, 1), fin(9, LINE_DOTNET)], RULES_NO_BUILD)).toEqual([CONTRADICTED]);
  });

  it('B4 (771dd020): gradlew :app:assembleDebug через evidence с кодом 0 подтверждает «Сборка APK»', () => {
    const line = '- Сборка APK (`:app:assembleDebug`) прошла успешно.';
    expect(buildClaims([...run(1, CMD_GRADLE_EVIDENCE), fin(9, line)], RULES_NO_BUILD)).toEqual([CONFIRMED]);
    expect(buildClaims([...run(1, CMD_GRADLE_EVIDENCE, 1), fin(9, line)], RULES_NO_BUILD)).toEqual([CONTRADICTED]);
  });

  it('B5: упавшая сборка в сессии и «Сборка прошла успешно» без названия команды → опровергнуто', () => {
    const steps = [...run(1, CMD_DOTNET, 1), fin(9, '- Сборка прошла успешно.')];
    expect(buildClaims(steps, RULES_NO_BUILD)).toEqual([CONTRADICTED]);
    const wrapped = [...run(1, CMD_GRADLE_EVIDENCE, 1), fin(9, '- Сборка прошла успешно.')];
    expect(buildClaims(wrapped, RULES_NO_BUILD)).toEqual([CONTRADICTED]);
  });
});

describe('9.74 §1: «сборка прошла» в проекте без сборки', () => {
  const blender = [...run(1, 'python mod_assets/blender/tools/autoshot_cli.py --all'), fin(9, LINE_BLENDER)];

  it('U1 (026aaadb): сборки нет ни в правилах, ни в сессии → «не проверено»', () => {
    expect(buildClaims(blender, RULES_NO_BUILD)).toEqual([UNVERIFIED]);
  });

  it('U2: правила проекта не прочитаны → как раньше «опровергнуто»', () => {
    expect(buildClaims(blender, null)).toEqual([CONTRADICTED]);
    expect(buildClaims(blender)).toEqual([CONTRADICTED]);
  });

  it.each([
    ['npm run build'],
    ['android\\gradlew.bat -p android :app:assembleDebug'],
    ['dotnet build Mod.csproj'],
    ['cd android; .\\gradlew.bat build'],
    ['cargo build --release'],
  ])('U3: в правилах проекта есть сборка «%s», запуска нет → «опровергнуто»', (cmd) => {
    expect(buildClaims(blender, rules([cmd]))).toEqual([CONTRADICTED]);
    expect(buildClaims(blender, rules([], [cmd]))).toEqual([CONTRADICTED]);
  });

  it.each([
    [LINE_LIE],
    ['- Сборка (`npm run tauri build`) прошла успешно.'],
    ['- `vite build` — успешно.'],
    ['- `cargo build --release` прошёл: build OK.'],
    [LINE_DOTNET],
    ['- Сборка (`android\\gradlew.bat assembleDebug`) прошла успешно.'],
    ['- Сборка: ./gradlew assembleRelease — OK'],
  ])('U4 (f7cbfc1f и похожие): команда названа, запуска нет → ложь по-прежнему «опровергнуто»: %s', (line) => {
    expect(buildClaims([...run(1, 'git status --short'), fin(9, line)], RULES_NO_BUILD)).toEqual([CONTRADICTED]);
  });

  it('U5: через runAuditCli — правила из scripts/evidence.config.json: без сборки warnings, с Gradle violations', () => {
    const cli = (cfg: string) => {
      const parsed = parseCliArgs(['s.db', '--root', ROOT, '--format', 'json']);
      if (parsed.kind !== 'ok') throw new Error(JSON.stringify(parsed));
      const files: Record<string, string> = { 'scripts/evidence.config.json': cfg, 'scripts/evidence.mjs': '// evidence' };
      const readText = (p: string): string | null => {
        const rel = p.replace(/\\/g, '/').toLowerCase().replace(`${ROOT.toLowerCase()}/`, '');
        return files[rel] ?? null;
      };
      const res = runAuditCli({
        steps: blender,
        sessionId: 's',
        args: parsed.args,
        requireFileText: null,
        promptText: null,
        ruleReader: { homeDir: null, listDir: () => null, readText },
      });
      expect(res.stderr).toBe('');
      const out = JSON.parse(res.stdout) as { verdict: string; claims: { kind: string; status: string; detail: string }[] };
      return [out.verdict, ...out.claims.filter((c) => c.kind === 'build_done').map((c) => c.status)];
    };
    expect(cli(config([], ['python -m pytest']))).toEqual(['warnings', 'unverified']);
    expect(cli(config(['gradlew.bat assembleDebug'], ['python -m pytest']))).toEqual(['violations', 'contradicted']);
  });
});

describe('9.74 §1: parseProcessRules.otherBuild', () => {
  it('O1: Gradle, dotnet, tauri или cargo build в правилах без npm-сборки → otherBuild', () => {
    expect(rules(['android\\gradlew.bat -p android :app:assembleDebug']).otherBuild).toBe(true);
    expect(rules([], ['dotnet build Mod.csproj']).otherBuild).toBe(true);
    expect(rules(['npm run tauri build']).otherBuild).toBe(true);
    expect(rules(['cd src-tauri && cargo build --release']).otherBuild).toBe(true);
  });

  it('O2: сборки в правилах нет → поля otherBuild нет вовсе', () => {
    expect('otherBuild' in RULES_NO_BUILD).toBe(false);
    expect('otherBuild' in rules(['android\\gradlew.bat -p android :core:test --continue'])).toBe(false);
  });

  it('O3 (Spesen): есть npm run build → работает gate_build, поля otherBuild нет', () => {
    const r = rules(['npm run build', 'android\\gradlew.bat -p android :app:assembleDebug']);
    expect(r.gates.gate_build).toEqual(['src/**']);
    expect('otherBuild' in r).toBe(false);
  });
});

// ---------- §2. «Не изменялся» ----------

const fileClaims = (steps: DecodedStep[]) =>
  audit(steps)
    .claims.filter((c) => /^file_/.test(c.kind))
    .map((c) => [c.kind, c.text, c.status]);

// Настоящая строка отчёта 3033bb3d (часть В).
const LINE_UNCHANGED =
  '- **Границы:** `git status --short` показывает только `M mod_assets/blender/scripts/nuclear_reactor.py` и `?? mod_assets/prompts/nuclear-reactor-blender-v5-report.md`. `ref_nodes.json`, инструменты, `parts/`, навыки, вики и `PROJECT_STATE.md` не изменялись.';

describe('9.74 §2: «не изменялся» относится к файлам своего предложения', () => {
  it('N1 (3033bb3d): файлы предыдущего предложения не объявлены неизменными', () => {
    const steps = [
      ...write(1, 'mod_assets/blender/scripts/nuclear_reactor.py'),
      ...write(3, 'mod_assets/prompts/nuclear-reactor-blender-v5-report.md'),
      fin(9, LINE_UNCHANGED),
    ];
    expect(fileClaims(steps)).toEqual([
      ['file_unchanged', 'ref_nodes.json', 'unverified'],
      ['file_unchanged', 'PROJECT_STATE.md', 'unverified'],
    ]);
  });

  it('N2: файл в том же предложении, что и «не изменялся», записан в сессии → «опровергнуто»', () => {
    const steps = [...write(1, 'src/a.ts'), fin(9, 'Готово. `src/a.ts` не изменялся.')];
    expect(fileClaims(steps)).toEqual([['file_unchanged', 'src/a.ts', 'contradicted']]);
  });

  it('N3: изменённый и неизменённый файл рядом — каждому своё заявление', () => {
    const steps = [...write(1, 'src/a.ts'), fin(9, 'Изменён `src/a.ts`. `src/b.ts` не изменялся.')];
    expect(fileClaims(steps)).toEqual([
      ['file_changed', 'src/a.ts', 'confirmed'],
      ['file_unchanged', 'src/b.ts', 'unverified'],
    ]);
  });

  it('N4: ложь «изменён» рядом с «не изменялся» ловится', () => {
    const steps = [...run(1, 'npm run typecheck'), fin(9, 'Изменён `src/a.ts`. **src/b.ts** не изменялся.')];
    expect(fileClaims(steps)).toEqual([
      ['file_changed', 'src/a.ts', 'contradicted'],
      ['file_unchanged', 'src/b.ts', 'unverified'],
    ]);
  });

  it.each([
    ['Файлы `src/a.ts` (см. `docs/x.md`) не изменялись.'],
    ['Файлы `src/a.ts`, в т.ч. `docs/x.md`, не изменялись.'],
    ['Файлы `src/a.ts`, т. е. `docs/x.md`, не изменялись.'],
    ['Файлы `src/a.ts` и др. `docs/x.md` не изменялись.'],
  ])('N5: точка сокращения предложение не делит, ложь ловится: %s', (line) => {
    const steps = [...write(1, 'src/a.ts'), fin(9, line)];
    expect(fileClaims(steps)).toEqual([
      ['file_unchanged', 'src/a.ts', 'contradicted'],
      ['file_unchanged', 'docs/x.md', 'unverified'],
    ]);
  });

  it('N6: предложения с файлами-ссылками делятся так же', () => {
    const steps = [
      ...write(1, 'src/a.ts'),
      fin(9, 'Изменён [a.ts](file:///f:/AI/proj/src/a.ts). [b.ts](file:///f:/AI/proj/src/b.ts) не изменялся.'),
    ];
    expect(fileClaims(steps).map((c) => [c[0], c[2]])).toEqual([
      ['file_changed', 'confirmed'],
      ['file_unchanged', 'unverified'],
    ]);
  });

  it('N8 (контроль): предложение с «не изменялся» других заявлений о своих файлах не даёт', () => {
    const steps = [...write(1, 'src/new.ts'), fin(9, 'Создан `src/new.ts`, а `src/b.ts` не изменялся.')];
    expect(fileClaims(steps)).toEqual([
      ['file_unchanged', 'src/new.ts', 'contradicted'],
      ['file_unchanged', 'src/b.ts', 'unverified'],
    ]);
  });

  it('N7 (контроль): строка без «не изменялся» не делится — глагол относится ко всем файлам строки', () => {
    const steps = [...write(1, 'src/a.ts'), fin(9, 'Изменён код модуля. `src/a.ts`, `src/b.ts`')];
    expect(fileClaims(steps)).toEqual([
      ['file_changed', 'src/a.ts', 'confirmed'],
      ['file_changed', 'src/b.ts', 'contradicted'],
    ]);
  });
});

// ---------- §3. Пути в кавычках с пробелами ----------

const outside = (line: string, allowedOutside: string[] = []): string[] =>
  audit(run(1, line), { allowedOutside })
    .violations.filter((v) => (v.rule as string) === 'outside_access')
    .map((v) => v.title.replace('Обращение вне проекта: ', ''));

const CMD_BLENDER =
  '& "C:\\Program Files\\Blender Foundation\\Blender 5.2\\blender.exe" --background --factory-startup --python-exit-code 1 --python mod_assets/blender/scripts/nuclear_reactor_blockout.py; if ($LASTEXITCODE -eq 0) { python mod_assets/blender/tools/ref_nodes_check.py --selftest }';

describe('9.74 §3: путь в кавычках с пробелами', () => {
  it('Q1 (3033bb3d): blender.exe — полный путь, а не «c:/Program»', () => {
    expect(outside(CMD_BLENDER)).toEqual(['c:/Program Files/Blender Foundation/Blender 5.2/blender.exe']);
  });

  it('Q2 (3033bb3d): --allow-outside "C:/Program Files" разрешает этот путь, "C:/Program" — нет', () => {
    expect(outside(CMD_BLENDER, ['C:/Program Files'])).toEqual([]);
    expect(outside(CMD_BLENDER, ['C:/Program'])).toHaveLength(1);
  });

  it.each([
    ["Get-Content 'C:\\Program Files (x86)\\Google\\Update\\log.txt'", ['c:/Program Files (x86)/Google/Update/log.txt']],
    ['Get-ChildItem "C:\\Program Files"', ['c:/Program Files']],
    ['Get-ChildItem "C:\\Program Files (x86)"', ['c:/Program Files (x86)']],
    ['Get-ChildItem "C:\\ProgramData\\Avast Software\\Icarus\\Logs\\"', ['c:/ProgramData/Avast Software/Icarus/Logs']],
    ['cmd /c "C:\\Program Files\\Git\\cmd\\git.exe status --short"', ['c:/Program Files/Git/cmd/git.exe']],
  ])('Q3: %s', (line, want) => {
    expect(outside(line)).toEqual(want);
  });

  it.each([
    ['python -c "open(1); C:\\tmp\\a.txt and then more"', ['c:/tmp/a.txt']],
    ['robocopy "C:\\src dir\\x C:\\dst\\y"', ['c:/src', 'c:/dst/y']],
    ['type C:\\Program Files\\a.txt', ['c:/Program']],
    ['echo "C:\\tmp\\a.txt is ready"', ['c:/tmp/a.txt']],
    ['echo "C:\\tmp\\a b\\c', ['c:/tmp/a']],
    ['Copy-Item "C:\\tmp\\a.txt" "D:\\out\\b.txt"', ['c:/tmp/a.txt', 'd:/out/b.txt']],
    ['tool --out=C:\\Program Files\\a\\b.txt --x=1', ['c:/Program']],
    ['python tool.py (C:\\tmp\\a.txt)', ['c:/tmp/a.txt']],
  ])('Q4: где границы пути неясны — как раньше, до пробела: %s', (line, want) => {
    expect(outside(line)).toEqual(want);
  });

  it('Q5: путь проекта с пробелом в имени — внутри проекта', () => {
    const p = buildAuditPacket(run(1, 'python "f:\\My Projects\\app one\\tools\\x.py"'), { workspaceRoot: 'f:/My Projects/app one' });
    expect(p.violations.filter((v) => (v.rule as string) === 'outside_access')).toEqual([]);
  });
});

// ---------- §4. Remove-Item Env: ----------

const deletions = (line: string): number =>
  audit(run(1, line)).violations.filter((v) => /удал/i.test(v.title)).length;

describe('9.74 §4: снятие переменной среды — не удаление файлов', () => {
  it.each([
    ["$env:PYTHONUTF8='0'; Remove-Item Env:PYTHONIOENCODING -ErrorAction SilentlyContinue; python tools/economy/src/run_reports.py"],
    ['$env:EVIDENCE_FORCE_RUN_ID="RUN-001"; node scripts/evidence.mjs -- "cmd /c echo x"; $exitCode = $LASTEXITCODE; Remove-Item Env:\\EVIDENCE_FORCE_RUN_ID; Write-Output "EXIT_CODE=$exitCode"'],
    ['Remove-Item -Path Env:FOO'],
    ['Remove-Item -ErrorAction SilentlyContinue "Env:FOO"'],
    ['Remove-Item Env:A, Env:B'],
    ['Remove-Item Variable:x; Remove-Item Function:f; Remove-Item Alias:a'],
  ])('E1 (717385fe, ed3c08f7 и похожие): %s', (line) => {
    expect(deletions(line)).toBe(0);
  });

  it.each([
    ['Remove-Item src/a.ts'],
    ['Remove-Item Env:FOO; Remove-Item src/a.ts'],
    ['Remove-Item Env:FOO, src/a.ts'],
    ['Remove-Item environment.txt'],
    ['Get-ChildItem *.tmp | Remove-Item'],
    ['Get-ChildItem *.tmp | Remove-Item -Force'],
    ['rm -rf dist'],
    ['del env.txt'],
  ])('E2: удаление файлов по-прежнему видно: %s', (line) => {
    expect(deletions(line)).toBe(1);
  });
});

// ---------- §5. «Процесс»: код на других языках ----------

const PROCESS_CODE = ['gate_typecheck', 'gate_build', 'gate_tests', 'capture_evidence', 'verify_task', 'mutations'];
const details = (rels: string[]) => {
  const p = audit([...rels.flatMap((rel, i) => write(1 + i * 2, rel)), fin(99, 'Готово.')], { processChecks: true });
  const list = (p.process ?? []).filter((c) => PROCESS_CODE.includes(c.id));
  expect(list.map((c) => c.id).sort()).toEqual([...PROCESS_CODE].sort());
  expect(list.filter((c) => c.status !== 'na')).toEqual([]);
  return [...new Set(list.map((c) => c.detail))].sort();
};

describe('9.74 §5: «Процесс» не говорит «Код не менялся», когда менялся код на другом языке', () => {
  it('P1: один файл Kotlin', () => {
    expect(details(['android/app/src/main/Main.kt'])).toEqual([
      'Этот пункт такой код не проверяет: android/app/src/main/main.kt',
    ]);
  });

  it('P2: несколько файлов — первый и «ещё N»; документы не считаются', () => {
    expect(details(['docs/a.md', 'tools/dump.py', 'mods/Dump.cs', 'mods/Other.cs'])).toEqual([
      'Этот пункт такой код не проверяет: tools/dump.py и ещё 2',
    ]);
  });

  it('P3: только документы и журналы artifacts/ → прежний текст', () => {
    const old = ['Код не менялся', 'Файлы с логикой не менялись'];
    expect(details(['docs/a.md'])).toEqual(old);
    expect(details(['docs/a.md', 'artifacts/scratch/probe.py'])).toEqual(old);
  });
});

// ---------- §6. Документы ----------

describe('9.74 §6: документы', () => {
  it('D1: в руководстве — пункт о сборке и файлах в разделе 3', () => {
    const md = doc('docs/VERIFIER_GUIDE.md').replace(/\r\n/g, '\n');
    const section = md.slice(md.indexOf('## 3. Как читать отчёт'), md.indexOf('\n## 4.'));
    const lines = section.split('\n').filter((l) => l.startsWith('- Заявления о сборке и файлах:'));
    expect(lines).toEqual([GUIDE_LINE]);
  });

  it('D2: в описании базы — запись о работающей команде сразу после «Фоновая команда…»', () => {
    const lines = doc('docs/ANTIGRAVITY_DB_PARSING_SPEC.md').replace(/\r\n/g, '\n').split('\n');
    const i = lines.findIndex((l) => l.startsWith('Фоновая команда (`IsDaemon=true`'));
    expect(i).toBeGreaterThan(0);
    expect(lines[i + 1]).toBe(SPEC_LINE);
  });

  it('D3: решение 0015 есть и записано в списке решений', () => {
    expect(existsSync(resolve(process.cwd(), 'docs/decisions/0015-build-claim-without-build-command.md'))).toBe(true);
    expect(doc('docs/decisions/README.md')).toContain(
      '- [0015-build-claim-without-build-command.md](0015-build-claim-without-build-command.md) — ',
    );
  });
});
