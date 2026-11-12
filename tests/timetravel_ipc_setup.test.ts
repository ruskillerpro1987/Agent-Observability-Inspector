// Написан tester по ТЗ 4.2-A.
import './_guard.mjs';
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = resolve(__dirname, '..');
const read = (rel: string): string => readFileSync(join(root, rel), 'utf8');

function stripRustComments(src: string): string {
  return src.replace(
    /"(?:\\[\s\S]|[^"\\])*"|\/\*[\s\S]*?\*\/|\/\/[^\r\n]*/g,
    (m) => (m.startsWith('"') ? m : ' '),
  );
}

function extractFnBlock(src: string, fnSignatureStart: RegExp): string {
  const match = fnSignatureStart.exec(src);
  expect(match, `не найдена функция ${fnSignatureStart}`).not.toBeNull();
  const start = match!.index;
  const braceOpen = src.indexOf('{', start);
  expect(braceOpen, 'нет открывающей { у функции').toBeGreaterThan(-1);

  let depth = 0;
  for (let i = braceOpen; i < src.length; i++) {
    const ch = src[i];
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) {
        return src.slice(start, i + 1);
      }
    }
  }
  throw new Error('несбалансированные фигурные скобки в Rust-функции');
}

describe('подключение Time-Travel IPC в lib.rs и session_ipc.rs', () => {
  it('S1: lib.rs регистрирует .manage(LoadedSessionCache::default())', () => {
    const lib = stripRustComments(read('src-tauri/src/lib.rs'));
    expect(lib).toMatch(
      /\.manage\(\s*(?:[A-Za-z_][A-Za-z0-9_:]*::)?LoadedSessionCache::default\(\)\s*\)/,
    );
  });

  it('S2: lib.rs регистрирует get_timetravel_snapshot в generate_handler! и сохраняет прежние 4 команды', () => {
    const lib = stripRustComments(read('src-tauri/src/lib.rs'));
    const handler = /generate_handler!\s*\[([\s\S]*?)\]/.exec(lib);
    expect(handler, 'нет generate_handler![...]').not.toBeNull();

    const names = (handler?.[1] ?? '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    expect(names).toContain('interfaces::timetravel_ipc::get_timetravel_snapshot');
    for (const existing of [
      'interfaces::ipc_commands::get_system_status',
      'interfaces::session_ipc::list_antigravity_sessions',
      'interfaces::session_ipc::load_session_details',
      'interfaces::session_ipc::open_session_db',
    ]) {
      expect(names, `пропала прежняя команда ${existing}`).toContain(existing);
    }
  });

  it('S3: load_session_details и open_session_db принимают LoadedSessionCache и вызывают remember_session только при успехе', () => {
    const src = stripRustComments(read('src-tauri/src/interfaces/session_ipc.rs'));

    const loadFn = extractFnBlock(src, /pub\s+async\s+fn\s+load_session_details\b/);
    const openFn = extractFnBlock(src, /pub\s+async\s+fn\s+open_session_db\b/);

    for (const [name, fnText, helperName] of [
      ['load_session_details', loadFn, 'load_session_details_from_roots'],
      ['open_session_db', openFn, 'open_session_db_from_path'],
    ] as const) {
      const sigEnd = fnText.indexOf('{');
      const sig = fnText.slice(0, sigEnd);
      const body = fnText.slice(sigEnd);

      expect(sig, `${name}: нужен параметр tauri::State<..., LoadedSessionCache>`).toMatch(
        /tauri::State<\s*'_,\s*(?:[A-Za-z_][A-Za-z0-9_:]*::)?LoadedSessionCache\s*>/,
      );

      const helperPos = body.indexOf(helperName);
      const rememberMatch = /remember_session\s*\(([^)]*)\)/.exec(body);
      expect(helperPos, `${name}: не вызывает ${helperName}`).toBeGreaterThan(-1);
      expect(rememberMatch, `${name}: не вызывает remember_session`).not.toBeNull();

      const rememberPos = rememberMatch!.index;
      expect(
        helperPos,
        `${name}: ${helperName} обязан выполняться до remember_session`,
      ).toBeLessThan(rememberPos);

      const between = body.slice(helperPos, rememberPos);
      const questionCount = (between.match(/\?/g) ?? []).length;
      const guardsResult =
        questionCount >= 2 ||
        /if\s+let\s+Ok\s*\(/.test(between) ||
        /match\b[\s\S]*\bOk\s*\(/.test(between);
      expect(
        guardsResult,
        `${name}: remember_session должен вызываться только после проверки Ok результата загрузки`,
      ).toBe(true);

      const args = rememberMatch![1];
      expect(args, `${name}: remember_session должен получать cascade_id`).toContain('cascade_id');
      expect(args, `${name}: remember_session должен получать steps`).toContain('steps');
    }
  });

  it('S4: *_from_roots и *_from_path сохраняют прежние сигнатуры и не вызывают remember_session', () => {
    const src = stripRustComments(read('src-tauri/src/interfaces/session_ipc.rs'));

    const fromRoots = extractFnBlock(src, /pub\s+fn\s+load_session_details_from_roots\b/);
    const fromPath = extractFnBlock(src, /pub\s+fn\s+open_session_db_from_path\b/);

    expect(fromRoots.slice(0, fromRoots.indexOf('{'))).toMatch(
      /pub\s+fn\s+load_session_details_from_roots\s*\(\s*roots:\s*&\[PathBuf\]\s*,\s*session_id:\s*&str\s*,?\s*\)\s*->\s*Result<SessionDetailsDto,\s*IpcError>/,
    );
    expect(fromPath.slice(0, fromPath.indexOf('{'))).toMatch(
      /pub\s+fn\s+open_session_db_from_path\s*\(\s*path:\s*&str\s*,?\s*\)\s*->\s*Result<SessionDetailsDto,\s*IpcError>/,
    );
    expect(fromRoots).not.toContain('remember_session');
    expect(fromPath).not.toContain('remember_session');
  });
});
