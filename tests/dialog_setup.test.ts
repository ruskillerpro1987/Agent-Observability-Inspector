// Контракт подключения диалога выбора файла (шаг 2.2-B2a). Написан верификатором; агент не имеет права его менять.
// Диалог — единственная разрешённая новая зависимость шага (решение владельца проекта).
// Эти проверки статические: само окно диалога проверяется вручную при запуске `cargo tauri dev`.
import './_guard.mjs';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import tauriConf from '../src-tauri/tauri.conf.json';

const root = resolve(__dirname, '..');
const read = (rel: string): string => readFileSync(join(root, rel), 'utf8');

function cargoSection(name: string): string[] {
  const lines = read('src-tauri/Cargo.toml').split(/\r?\n/);
  const out: string[] = [];
  let inside = false;
  for (const line of lines) {
    const header = /^\s*\[([^\]]+)\]\s*$/.exec(line);
    if (header) {
      inside = header[1].trim() === name;
      continue;
    }
    if (inside && line.trim() !== '' && !line.trim().startsWith('#')) out.push(line.trim());
  }
  return out;
}

function capabilityFiles(): { file: string; json: { windows?: unknown; permissions?: unknown } }[] {
  const dir = join(root, 'src-tauri', 'capabilities');
  expect(existsSync(dir), 'нет каталога src-tauri/capabilities').toBe(true);
  const files = readdirSync(dir).filter((f) => f.endsWith('.json'));
  expect(files.length, 'в src-tauri/capabilities нет ни одного .json').toBeGreaterThan(0);
  return files.map((f) => ({ file: f, json: JSON.parse(readFileSync(join(dir, f), 'utf8')) }));
}

describe('подключение диалога выбора файла', () => {
  it('D1: npm-пакет @tauri-apps/plugin-dialog 2.x стоит в dependencies (не в devDependencies)', () => {
    const pkg = JSON.parse(read('package.json'));
    expect(pkg.dependencies?.['@tauri-apps/plugin-dialog']).toMatch(/^[\^~]?2\./);
    expect(pkg.devDependencies?.['@tauri-apps/plugin-dialog']).toBeUndefined();
  });

  it('D2: крейт tauri-plugin-dialog 2.x стоит в [dependencies] Cargo.toml (не только в dev/build)', () => {
    const deps = cargoSection('dependencies');
    const line = deps.find((l) => /^tauri-plugin-dialog\s*=/.test(l));
    expect(line, 'нет tauri-plugin-dialog в [dependencies]').toBeDefined();
    expect(line).toMatch(/=\s*(\{[^}]*version\s*=\s*)?"[\^~]?2[."]/);
    expect(cargoSection('dev-dependencies').some((l) => l.startsWith('tauri-plugin-dialog'))).toBe(false);
  });

  it('D3: lib.rs регистрирует плагин ровно один раз и команду open_session_db в generate_handler!', () => {
    const lib = read('src-tauri/src/lib.rs');
    expect(lib.match(/\.plugin\(\s*tauri_plugin_dialog::init\(\)\s*\)/g)?.length).toBe(1);
    const handler = /generate_handler!\s*\[([\s\S]*?)\]/.exec(lib);
    expect(handler, 'нет generate_handler![...]').not.toBeNull();
    const names = (handler?.[1] ?? '').split(',').map((s) => s.trim()).filter(Boolean);
    expect(names).toContain('interfaces::session_ipc::open_session_db');
    for (const old of [
      'interfaces::ipc_commands::get_system_status',
      'interfaces::session_ipc::list_antigravity_sessions',
      'interfaces::session_ipc::load_session_details',
    ]) {
      expect(names, `пропала прежняя команда ${old}`).toContain(old);
    }
  });

  it('D4: есть capability для окна main с правами core:default и dialog:allow-open', () => {
    const matching = capabilityFiles().filter(
      (c) => Array.isArray(c.json.windows) && (c.json.windows as unknown[]).includes('main'),
    );
    expect(matching.length).toBeGreaterThan(0);
    const perms = matching.flatMap((c) => (c.json.permissions as unknown[]).filter((p) => typeof p === 'string')) as string[];
    expect(perms).toContain('core:default');
    expect(perms).toContain('dialog:allow-open');
  });

  it('D5: права минимальны: кроме core:* только dialog:allow-open (никаких fs, shell, save-диалога, wildcard)', () => {
    for (const { file, json } of capabilityFiles()) {
      for (const p of json.permissions as unknown[]) {
        expect(typeof p, `${file}: разрешения только строками`).toBe('string');
        const ok = (p as string).startsWith('core:') || p === 'dialog:allow-open';
        expect(ok, `${file}: лишнее разрешение ${String(p)}`).toBe(true);
      }
      expect(JSON.stringify(json.windows)).not.toContain('*');
    }
  });

  it('D6: окно приложения называется main (иначе capability на него не действует)', () => {
    const windows = tauriConf.app.windows as { label?: string }[];
    expect(windows.length).toBeGreaterThan(0);
    for (const w of windows) expect(w.label ?? 'main').toBe('main');
  });

  it('D7: бюджет зависимостей: из плагинов Tauri подключён только dialog', () => {
    const pkg = JSON.parse(read('package.json'));
    const npmPlugins = Object.keys({ ...pkg.dependencies, ...pkg.devDependencies }).filter((n) => n.startsWith('@tauri-apps/plugin-'));
    expect(npmPlugins).toEqual(['@tauri-apps/plugin-dialog']);
    const cargoPlugins = [...cargoSection('dependencies'), ...cargoSection('dev-dependencies'), ...cargoSection('build-dependencies')]
      .map((l) => l.split('=')[0].trim())
      .filter((n) => n.startsWith('tauri-plugin-'));
    expect(cargoPlugins).toEqual(['tauri-plugin-dialog']);
  });
});
