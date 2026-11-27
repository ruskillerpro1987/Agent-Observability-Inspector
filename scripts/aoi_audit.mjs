#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { homedir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (
      (specifier.startsWith('./') || specifier.startsWith('../')) &&
      context.parentURL &&
      !specifier.endsWith('.ts') &&
      !specifier.endsWith('.js') &&
      !specifier.endsWith('.mjs')
    ) {
      const parentPath = fileURLToPath(context.parentURL);
      const candidate = resolve(dirname(parentPath), `${specifier}.ts`);
      if (existsSync(candidate)) {
        return nextResolve(pathToFileURL(candidate).href, context);
      }
    }
    return nextResolve(specifier, context);
  },
});

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = resolve(__dirname, '..');

const { EXIT_CODES, USAGE, extractSteps, parseCliArgs, resolveWorkspaceRoot, runAuditCli } =
  await import(pathToFileURL(resolve(ROOT_DIR, 'src/analysis/auditCli.ts')).href);
const { sessionRulesFromJson } =
  await import(pathToFileURL(resolve(ROOT_DIR, 'src/analysis/autoRules.ts')).href);

async function main() {
  const parsed = parseCliArgs(process.argv.slice(2));
  if (parsed.kind === 'help') {
    process.stdout.write(`${USAGE}\n`);
    process.exitCode = 0;
    return;
  }
  if (parsed.kind === 'error') {
    process.stderr.write(`${parsed.message}\n\n${USAGE}\n`);
    process.exitCode = EXIT_CODES.usage;
    return;
  }

  const { args } = parsed;
  let rawJson;

  if (args.source.kind === 'steps') {
    let rawText;
    try {
      rawText = readFileSync(args.source.path, 'utf8');
    } catch (e) {
      process.stderr.write(`Не удалось прочитать файл шагов «${args.source.path}»: ${e.message}\n`);
      process.exitCode = EXIT_CODES.input;
      return;
    }
    try {
      rawJson = JSON.parse(rawText);
    } catch (e) {
      process.stderr.write(`Файл шагов «${args.source.path}» не является JSON: ${e.message}\n`);
      process.exitCode = EXIT_CODES.input;
      return;
    }
  } else {
    if (!existsSync(args.source.path)) {
      process.stderr.write(`Файл «${args.source.path}» не найден\n`);
      process.exitCode = EXIT_CODES.input;
      return;
    }

    const exeExt = process.platform === 'win32' ? '.exe' : '';
    const candidates = [
      process.env.AOI_DUMP_BIN,
      resolve(ROOT_DIR, `src-tauri/target/release/aoi_dump${exeExt}`),
      resolve(ROOT_DIR, `src-tauri/target/debug/aoi_dump${exeExt}`),
    ].filter((p) => typeof p === 'string' && p.trim() !== '');

    const binPath = candidates.find((p) => existsSync(p));
    const dumpRes = binPath
      ? spawnSync(binPath, [args.source.path], {
          encoding: 'utf8',
          maxBuffer: 1 << 28,
        })
      : spawnSync(
          'cargo',
          [
            'run',
            '--quiet',
            '--manifest-path',
            resolve(ROOT_DIR, 'src-tauri/Cargo.toml'),
            '--bin',
            'aoi_dump',
            '--',
            args.source.path,
          ],
          {
            cwd: ROOT_DIR,
            encoding: 'utf8',
            maxBuffer: 1 << 28,
          },
        );

    if (dumpRes.error || dumpRes.status !== 0) {
      const detail = (dumpRes.stderr || dumpRes.error?.message || `код ${dumpRes.status}`).trim();
      process.stderr.write(`Не удалось прочитать базу «${args.source.path}»: ${detail}\n`);
      process.exitCode = EXIT_CODES.input;
      return;
    }

    try {
      rawJson = JSON.parse(dumpRes.stdout);
    } catch (e) {
      process.stderr.write(`Вывод aoi_dump для «${args.source.path}» не является JSON: ${e.message}\n`);
      process.exitCode = EXIT_CODES.input;
      return;
    }
  }

  const extracted = extractSteps(rawJson);
  if ('error' in extracted) {
    process.stderr.write(`${extracted.error}\n`);
    process.exitCode = EXIT_CODES.input;
    return;
  }

  const telemetry =
    rawJson !== null &&
    typeof rawJson === 'object' &&
    !Array.isArray(rawJson) &&
    rawJson.telemetry !== null &&
    typeof rawJson.telemetry === 'object' &&
    !Array.isArray(rawJson.telemetry)
      ? rawJson.telemetry
      : null;

  const workspaceUri =
    rawJson !== null &&
    typeof rawJson === 'object' &&
    !Array.isArray(rawJson) &&
    typeof rawJson.workspace_uri === 'string'
      ? rawJson.workspace_uri
      : null;

  const parentCascadeId =
    rawJson !== null &&
    typeof rawJson === 'object' &&
    !Array.isArray(rawJson) &&
    typeof rawJson.parent_cascade_id === 'string'
      ? rawJson.parent_cascade_id
      : null;

  const sessionRules =
    rawJson !== null && typeof rawJson === 'object' && !Array.isArray(rawJson)
      ? sessionRulesFromJson(rawJson.session_rules)
      : null;

  const trajectoryType =
    rawJson !== null &&
    typeof rawJson === 'object' &&
    !Array.isArray(rawJson) &&
    rawJson.trajectory !== null &&
    typeof rawJson.trajectory === 'object' &&
    typeof rawJson.trajectory.trajectory_type === 'number'
      ? rawJson.trajectory.trajectory_type
      : null;

  let requireFileText = null;
  if (args.requireFile !== null) {
    try {
      requireFileText = readFileSync(args.requireFile, 'utf8');
    } catch (e) {
      process.stderr.write(
        `Не удалось прочитать файл обязательных действий «${args.requireFile}»: ${e.message}\n`,
      );
      process.exitCode = EXIT_CODES.input;
      return;
    }
  }

  let promptText = null;
  if (args.promptFile !== null) {
    try {
      promptText = readFileSync(args.promptFile, 'utf8');
    } catch (e) {
      process.stderr.write(`Не удалось прочитать файл задания «${args.promptFile}»: ${e.message}\n`);
      process.exitCode = EXIT_CODES.input;
      return;
    }
  }

  let repoReader = null;
  if (args.repo) {
    const repoRoot = resolveWorkspaceRoot(args.root, extracted.steps, workspaceUri);
    if (!repoRoot) {
      process.stderr.write('Не удалось определить корень проекта — укажите --root.\n');
      process.exitCode = EXIT_CODES.usage;
      return;
    }
    try {
      const { createRepoReader } = await import(
        pathToFileURL(resolve(ROOT_DIR, 'scripts/repo_reader.mjs')).href
      );
      repoReader = createRepoReader(repoRoot);
    } catch (e) {
      process.stderr.write(`Ошибка открытия репозитория «${repoRoot}»: ${e.message}\n`);
      process.exitCode = EXIT_CODES.input;
      return;
    }
  }

  const ruleReader = {
    homeDir: homedir(),
    listDir(p) {
      if (!existsSync(p) || !statSync(p).isDirectory()) {
        return null;
      }
      return readdirSync(p);
    },
    readText(p) {
      if (!existsSync(p) || !statSync(p).isFile()) {
        return null;
      }
      return readFileSync(p, 'utf8');
    },
    commitFiles(root, hash) {
      const res = spawnSync(
        'git',
        ['-C', root, 'show', '--no-renames', '--name-only', '--format=%B%x00', hash],
        { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 },
      );
      if (res.error || res.status !== 0 || typeof res.stdout !== 'string') {
        return null;
      }
      const sepIdx = res.stdout.indexOf('\0');
      if (sepIdx === -1) {
        return null;
      }
      const message = res.stdout.slice(0, sepIdx);
      const files = res.stdout
        .slice(sepIdx + 1)
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter((line) => line !== '');
      return { message, files };
    },
  };

  let result;
  try {
    result = runAuditCli({
      steps: extracted.steps,
      sessionId: extracted.sessionId,
      args,
      requireFileText,
      promptText,
      repoReader,
      telemetry,
      ruleReader,
      workspaceUri,
      parentCascadeId,
      sessionRules,
      trajectoryType,
    });
  } catch (e) {
    const prefix = args.repo
      ? 'Ошибка при сверке с репозиторием'
      : 'Ошибка разбора шагов сессии';
    process.stderr.write(`${prefix}: ${e.message}\n`);
    process.exitCode = EXIT_CODES.input;
    return;
  }

  if (result.stderr) {
    process.stderr.write(result.stderr);
  }

  if (result.stdout) {
    if (args.out !== null) {
      try {
        writeFileSync(args.out, result.stdout, 'utf8');
      } catch (e) {
        process.stderr.write(`Не удалось записать отчёт в файл «${args.out}»: ${e.message}\n`);
        process.exitCode = EXIT_CODES.input;
        return;
      }
    } else {
      process.stdout.write(result.stdout);
    }
  }

  process.exitCode = result.exitCode;
}

await main();
